<?php

namespace App\Services\Loyalty;

use App\Enums\CustomerTier;
use App\Support\PricingMath;

class LoyaltyValuationCalculator
{
    public const int EARN_RUPIAH_PER_POINT = 10000;

    public const int REDEEM_RUPIAH_PER_POINT = 100;

    public const float MAX_REDEEM_PERCENT = 50.0;

    /**
     * Menghitung preview redeem poin murni (tanpa query DB).
     *
     * @return array{
     *     active_balance: int,
     *     max_redeemable_points: int,
     *     max_redeemable_amount: int,
     *     points_redeemed: int,
     *     points_redeem_amount: int,
     *     net_payable_after_redeem: int
     * }
     */
    public static function calculateRedeem(
        int $activeBalance,
        int $requestedPoints,
        int $billTotalBeforeRedeem,
    ): array {
        $safeBalance = max(0, $activeBalance);
        $safeBill = max(0, $billTotalBeforeRedeem);

        if ($safeBalance <= 0 || $safeBill <= 0) {
            return [
                'active_balance' => $safeBalance,
                'max_redeemable_points' => 0,
                'max_redeemable_amount' => 0,
                'points_redeemed' => 0,
                'points_redeem_amount' => 0,
                'net_payable_after_redeem' => $safeBill,
            ];
        }

        $maxAmountByPercent = PricingMath::floorRupiah($safeBill * (self::MAX_REDEEM_PERCENT / 100.0));
        $maxPointsByBill = intdiv($maxAmountByPercent, self::REDEEM_RUPIAH_PER_POINT);
        $maxRedeemablePoints = min($safeBalance, $maxPointsByBill);
        $maxRedeemableAmount = $maxRedeemablePoints * self::REDEEM_RUPIAH_PER_POINT;

        $pointsRedeemed = max(0, min($requestedPoints, $maxRedeemablePoints));
        $pointsRedeemAmount = $pointsRedeemed * self::REDEEM_RUPIAH_PER_POINT;

        return [
            'active_balance' => $safeBalance,
            'max_redeemable_points' => $maxRedeemablePoints,
            'max_redeemable_amount' => $maxRedeemableAmount,
            'points_redeemed' => $pointsRedeemed,
            'points_redeem_amount' => $pointsRedeemAmount,
            'net_payable_after_redeem' => max(0, $safeBill - $pointsRedeemAmount),
        ];
    }

    /**
     * Menghitung poin yang diperoleh dari total nilai belanja bersih eligible dan tier pelanggan.
     */
    public static function calculateEarnedPoints(
        int $eligibleNetTotal,
        int $pointsRedeemAmount,
        CustomerTier $tier,
    ): int {
        $earnBaseAmount = max(0, max(0, $eligibleNetTotal) - max(0, $pointsRedeemAmount));
        if ($earnBaseAmount < self::EARN_RUPIAH_PER_POINT) {
            return 0;
        }

        $basePoints = intdiv($earnBaseAmount, self::EARN_RUPIAH_PER_POINT);

        return (int) floor(($basePoints * $tier->multiplier()) + 1e-9);
    }
}
