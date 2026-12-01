<?php

use App\Enums\CustomerTier;
use App\Services\Loyalty\LoyaltyValuationCalculator;

test('calculateRedeem caps redeemable points at 50% of bill and active balance', function (): void {
    // Bill Rp 50,000 -> max 50% = Rp 25,000 = 250 points. Customer has 400 points, requests 300.
    $result = LoyaltyValuationCalculator::calculateRedeem(400, 300, 50000);

    expect($result)->toBe([
        'active_balance' => 400,
        'max_redeemable_points' => 250,
        'max_redeemable_amount' => 25000,
        'points_redeemed' => 250,
        'points_redeem_amount' => 25000,
        'net_payable_after_redeem' => 25000,
    ]);
});

test('calculateEarnedPoints applies 1 pt per Rp10,000 and tier multiplier after deducting redeemed amount', function (): void {
    // Net Rp 55,000 - redeem Rp 5,000 = Rp 50,000 => 5 base points
    expect(LoyaltyValuationCalculator::calculateEarnedPoints(55000, 5000, CustomerTier::Silver))->toBe(5)
        ->and(LoyaltyValuationCalculator::calculateEarnedPoints(55000, 5000, CustomerTier::Gold))->toBe(7)
        ->and(LoyaltyValuationCalculator::calculateEarnedPoints(55000, 5000, CustomerTier::Platinum))->toBe(10)
        ->and(LoyaltyValuationCalculator::calculateEarnedPoints(9999, 0, CustomerTier::Platinum))->toBe(0);
});
