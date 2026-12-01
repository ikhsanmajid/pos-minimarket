<?php

namespace App\Services\Vouchers;

use Illuminate\Support\Facades\RateLimiter;

class VoucherRateLimiter
{
    public const int FAILED_ATTEMPT_LIMIT = 5;

    public const int FAILED_ATTEMPT_DECAY_SECONDS = 60;

    public function key(int $cashierId, ?string $deviceKey = null): string
    {
        $suffix = $deviceKey !== null && trim($deviceKey) !== ''
            ? ':'.substr(sha1(trim($deviceKey)), 0, 12)
            : '';

        return "voucher-attempt:{$cashierId}{$suffix}";
    }

    public function isLimited(int $cashierId, ?string $deviceKey = null): bool
    {
        return RateLimiter::tooManyAttempts(
            $this->key($cashierId, $deviceKey),
            self::FAILED_ATTEMPT_LIMIT
        );
    }

    public function availableIn(int $cashierId, ?string $deviceKey = null): int
    {
        return RateLimiter::availableIn($this->key($cashierId, $deviceKey));
    }

    public function recordFailure(int $cashierId, ?string $deviceKey = null): void
    {
        RateLimiter::hit(
            $this->key($cashierId, $deviceKey),
            self::FAILED_ATTEMPT_DECAY_SECONDS
        );
    }
}
