<?php

declare(strict_types=1);

namespace App\Core;

/**
 * Central feature-flag registry (Super Admin → Features).
 *
 * - `enabled('v3d_store')` decides BOTH the UI and backend access; guards are
 *   enforced in Router middlewares + controllers, never in the UI alone.
 * - Flags live in the feature_flags table. If the table does not exist yet
 *   (hosting where migrations were not run), every flag falls back to its
 *   default so the application keeps working.
 * - Values are cached per request; use `flush()` after toggling.
 */
final class Features
{
    /** flag_key => [label, description, default] */
    private const CATALOG = [
        'v3d_store'               => ['3D Virtual Supermarket', 'First-person 3D shopping experience (/shop/3d).', true],
        'v3d_first_person'        => ['3D First-Person Navigation', 'Free walking inside the 3D supermarket (WASD/joystick).', true],
        'v3d_sound'               => ['3D Sound Effects', 'Door, trolley and add-to-cart sounds in the 3D store.', true],
        'v3d_hq_graphics'         => ['3D High-Quality Graphics', 'Real-time shadows and extra lights on capable devices.', true],
        'family_shopping'         => ['Family Shared Shopping', 'Family groups with one live shared cart.', true],
        'family_invites'          => ['Family Invitations', 'Invite members by code/link to a family group.', true],
        'family_activity'         => ['Family Activity History', 'Log and show who changed what in the shared cart.', true],
        'family_shared_checkout'  => ['Shared Cart Checkout', 'Place an order directly from the shared family cart.', true],
    ];

    private static ?array $cache = null;

    /** @return array<string,bool> flag_key => enabled */
    public static function all(): array
    {
        if (self::$cache !== null) {
            return self::$cache;
        }
        $state = [];
        try {
            $rows = Database::fetchAll('SELECT flag_key, enabled FROM feature_flags');
            foreach (self::CATALOG as $key => [$label, , $default]) {
                $state[$key] = $default;
            }
            foreach ($rows as $r) {
                if (array_key_exists($r['flag_key'], self::CATALOG)) {
                    $state[$r['flag_key']] = (int) $r['enabled'] === 1;
                }
            }
        } catch (\Throwable) {
            // table missing / DB hiccup — safe defaults, never break the app
            foreach (self::CATALOG as $key => [, , $default]) {
                $state[$key] = $default;
            }
        }
        return self::$cache = $state;
    }

    public static function enabled(string $key): bool
    {
        $all = self::all();
        return $all[$key] ?? (self::CATALOG[$key][2] ?? false);
    }

    public static function label(string $key): string
    {
        return self::CATALOG[$key][0] ?? $key;
    }

    public static function description(string $key): string
    {
        return self::CATALOG[$key][1] ?? '';
    }

    /** @return array<string,array{0:string,1:string,2:bool}> */
    public static function catalog(): array
    {
        return self::CATALOG;
    }

    /** Toggle a known flag. Returns the new state or null when key is unknown. */
    public static function set(string $key, bool $enabled, ?int $userId = null): ?bool
    {
        if (!isset(self::CATALOG[$key])) {
            return null;
        }
        Database::run(
            'INSERT INTO feature_flags (flag_key, enabled, updated_by, updated_at) VALUES (?,?,?,NOW())
             ON DUPLICATE KEY UPDATE enabled = VALUES(enabled), updated_by = VALUES(updated_by), updated_at = NOW()',
            [$key, $enabled ? 1 : 0, $userId]
        );
        self::flush();
        return $enabled;
    }

    public static function flush(): void
    {
        self::$cache = null;
    }
}
