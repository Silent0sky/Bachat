<?php
/**
 * Bachat migration runner.
 *
 * CLI (XAMPP / local):     php database/migrate.php
 * Shared hosting:          open https://YOUR-DOMAIN/database/migrate.php?key=YOUR-CRON-SECRET
 *                          (secret = config.php → cron_secret).
 *
 * Applies every database/migrations/*.sql in filename order, tracking applied
 * files in the `migrations` table. Statement-level planner:
 *   - CREATE TABLE IF NOT EXISTS / INSERT IGNORE run always (idempotent);
 *   - ALTER TABLE ADD COLUMN / ADD INDEX / ADD CONSTRAINT are SKIPPED when the
 *     column/index/constraint already exists (fresh database.sql installs);
 *   - MODIFY COLUMN runs always (definition is stable, re-running is harmless).
 * This works identically on MariaDB 10.x and MySQL 5.7+.
 */

declare(strict_types=1);

$loaded = false;
foreach ([__DIR__ . '/../app/config/config.php', __DIR__ . '/../app/config/config.example.php'] as $cfgFile) {
    if (is_file($cfgFile)) { $GLOBALS['__bachat_config'] = require $cfgFile; $loaded = true; break; }
}
if (!$loaded) {
    http_response_code(500);
    exit("No config file found. Copy app/config/config.example.php to app/config/config.php first.\n");
}

$isCli = PHP_SAPI === 'cli';
if (!$isCli) {
    $secret = (string) ($GLOBALS['__bachat_config']['app']['cron_secret'] ?? '');
    $given  = (string) ($_GET['key'] ?? '');
    if ($secret === '' || $secret === 'CHANGE-THIS-SECRET' || !hash_equals($secret, $given)) {
        http_response_code(403);
        exit('Forbidden. Append ?key=YOUR-CRON-SECRET (see config.php → cron_secret).');
    }
}

$c   = $GLOBALS['__bachat_config']['db'];
$dsn = sprintf('mysql:host=%s;port=%d;dbname=%s;charset=%s', $c['host'], (int) ($c['port'] ?? 3306), $c['name'], $c['charset'] ?? 'utf8mb4');
try {
    $pdo = new PDO($dsn, $c['user'], $c['pass'], [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
} catch (Throwable $e) {
    http_response_code(500);
    exit('DB connection failed: ' . $e->getMessage() . "\n");
}

$pdo->exec("CREATE TABLE IF NOT EXISTS migrations (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,
    migration VARCHAR(160) NOT NULL,
    applied_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_migration (migration)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci");

/* ---------- schema inspection helpers ---------- */
function columns(PDO $pdo, string $table): array {
    return $pdo->query("SELECT COLUMN_NAME FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = " . $pdo->quote($table))
               ->fetchAll(PDO::FETCH_COLUMN);
}
function indexes(PDO $pdo, string $table): array {
    return $pdo->query("SELECT DISTINCT INDEX_NAME FROM information_schema.STATISTICS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = " . $pdo->quote($table))
               ->fetchAll(PDO::FETCH_COLUMN);
}
function constraints(PDO $pdo, string $table): array {
    return $pdo->query("SELECT CONSTRAINT_NAME FROM information_schema.TABLE_CONSTRAINTS WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = " . $pdo->quote($table))
               ->fetchAll(PDO::FETCH_COLUMN);
}

/** Split SQL into statements on ';' (strips comments; no routines in these files). */
function statements(string $sql): array {
    $sql = preg_replace('!/\*.*?\*/!s', '', (string) $sql);  // block comments FIRST (they contain ---- runs)
    $sql = preg_replace('/--[^\n]*/', '', (string) $sql);    // then inline + full-line -- comments
    $out = [];
    foreach (explode(';', (string) $sql) as $st) {
        $st = trim($st);
        if ($st !== '') { $out[] = $st; }
    }
    return $out;
}

/** Split on top-level commas (commas inside parentheses are preserved). */
function splitClauses(string $rest): array {
    $out = []; $buf = ''; $depth = 0;
    for ($i = 0, $n = strlen($rest); $i < $n; $i++) {
        $ch = $rest[$i];
        if ($ch === '(') { $depth++; }
        if ($ch === ')') { $depth--; }
        if ($ch === ',' && $depth === 0) { $out[] = trim($buf); $buf = ''; continue; }
        $buf .= $ch;
    }
    if (trim($buf) !== '') { $out[] = trim($buf); }
    return $out;
}

/** Is a single ALTER clause already satisfied by the current schema? */
function clauseSkipped(PDO $pdo, string $table, string $clause, array &$cols, array &$idx, array &$cons): ?string {
    if (preg_match('/^ADD\s+COLUMN\s+(IF\s+NOT\s+EXISTS\s+)?`?([a-zA-Z0-9_]+)`?/is', $clause, $m)) {
        if (in_array($m[2], $cols, true)) return "column {$table}.{$m[2]} exists";
        $cols[] = $m[2];
    } elseif (preg_match('/^ADD\s+(UNIQUE\s+)?(KEY|INDEX)\s+(IF\s+NOT\s+EXISTS\s+)?`?([a-zA-Z0-9_]+)`?/is', $clause, $m)) {
        if (in_array($m[4], $idx, true)) return "index {$table}.{$m[4]} exists";
        $idx[] = $m[4];
    } elseif (preg_match('/^ADD\s+CONSTRAINT\s+(IF\s+NOT\s+EXISTS\s+)?`?([a-zA-Z0-9_]+)`?/is', $clause, $m)) {
        if (in_array($m[2], $cons, true)) return "constraint {$table}.{$m[2]} exists";
        $cons[] = $m[2];
    }
    return null; // MODIFY / other clauses always run (stable, idempotent)
}

/** Rewrite an ALTER statement keeping only clauses that still apply. */
function planAlter(PDO $pdo, string $stmt): ?string {
    if (!preg_match('/^ALTER\s+TABLE\s+(IGNORE\s+)?`?([a-zA-Z0-9_]+)`?\s+(.+)$/is', $stmt, $m)) {
        return $stmt; // not an ALTER — run as-is
    }
    $table = $m[2];
    $cols  = columns($pdo, $table);
    $idx   = indexes($pdo, $table);
    $cons  = constraints($pdo, $table);
    $keep  = [];
    foreach (splitClauses($m[3]) as $clause) {
        if (clauseSkipped($pdo, $table, $clause, $cols, $idx, $cons) === null) {
            $keep[] = $clause;
        }
    }
    if (!$keep) { return null; }        // everything already in place
    return 'ALTER TABLE ' . $table . ' ' . implode(', ', $keep);
}

$applied = $pdo->query('SELECT migration FROM migrations')->fetchAll(PDO::FETCH_COLUMN);
$files   = glob(__DIR__ . '/migrations/*.sql');
sort($files);
$out = [];
foreach ($files as $file) {
    $name = basename($file);
    if (in_array($name, $applied, true)) { $out[] = "SKIP  $name (already applied)"; continue; }
    try {
        $ran = 0; $skippedClauses = 0;
        foreach (statements((string) file_get_contents($file)) as $stmt) {
            $planned = planAlter($pdo, $stmt);
            if ($planned === null) { $skippedClauses++; continue; }
            if ($planned !== $stmt) { $skippedClauses++; }
            $pdo->exec($planned);
            $ran++;
        }
        $pdo->prepare('INSERT IGNORE INTO migrations (migration) VALUES (?)')->execute([$name]);
        $out[] = "APPLY $name ({$ran} statements" . ($skippedClauses ? ", {$skippedClauses} clauses already in schema" : '') . ')';
    } catch (Throwable $e) {
        $out[] = "ERROR $name: " . $e->getMessage();
        $out[] = 'STOPPED — fix the issue and re-run (files are idempotent).';
        break;
    }
}
$body = implode("\n", $out) . "\n";
if ($isCli) { echo $body; }
else { header('Content-Type: text/plain; charset=utf-8'); echo $body; }
