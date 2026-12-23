<?php

declare(strict_types=1);

namespace App\Core;

final class RateLimiter
{
    public static function tooManyAttempts(string $email, string $ip, ?int $max = null, ?int $minutes = null): bool
    {
        $max     = $max     ?? (int) config('security.max_login_tries', 5);
        $minutes = $minutes ?? (int) config('security.lock_minutes', 15);
        $since   = date('Y-m-d H:i:s', time() - $minutes * 60);

        $count = (int) Database::scalar(
            'SELECT COUNT(*) FROM login_attempts
             WHERE created_at > ? AND success = 0 AND (email = ? OR ip = ?)',
            [$since, $email, $ip]
        );
        return $count >= $max;
    }

    public static function hit(string $email, string $ip): void
    {
        Database::run(
            'INSERT INTO login_attempts (email, ip, success, created_at) VALUES (?,?,0,NOW())',
            [$email, $ip]
        );
    }

    public static function clear(string $email, string $ip): void
    {
        Database::run('DELETE FROM login_attempts WHERE email = ? OR ip = ?', [$email, $ip]);
    }
}
