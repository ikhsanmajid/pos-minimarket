<?php

use App\Enums\PromotionFunding;
use App\Support\CoFundingSplitCalculator;

test('normalizeShares defaults to 100% store funding and clears supplier id', function (): void {
    expect(CoFundingSplitCalculator::normalizeShares('store', 12, 40))->toBe([
        'funding' => PromotionFunding::Store,
        'supplier_id' => null,
        'store_share_percent' => 100.0,
        'supplier_share_percent' => 0.0,
    ]);
});

test('normalizeShares sets 100% supplier share for supplier funding', function (): void {
    expect(CoFundingSplitCalculator::normalizeShares(PromotionFunding::Supplier, '7', 30))->toBe([
        'funding' => PromotionFunding::Supplier,
        'supplier_id' => 7,
        'store_share_percent' => 0.0,
        'supplier_share_percent' => 100.0,
    ]);
});

test('normalizeShares clamps shared store percent and defaults to 50/50 when empty', function (): void {
    expect(CoFundingSplitCalculator::normalizeShares(PromotionFunding::Shared, 5, null))->toBe([
        'funding' => PromotionFunding::Shared,
        'supplier_id' => 5,
        'store_share_percent' => 50.0,
        'supplier_share_percent' => 50.0,
    ])->and(CoFundingSplitCalculator::normalizeShares(PromotionFunding::Shared, 5, 130))->toBe([
        'funding' => PromotionFunding::Shared,
        'supplier_id' => 5,
        'store_share_percent' => 100.0,
        'supplier_share_percent' => 0.0,
    ])->and(CoFundingSplitCalculator::normalizeShares(PromotionFunding::Shared, 5, 33.33))->toBe([
        'funding' => PromotionFunding::Shared,
        'supplier_id' => 5,
        'store_share_percent' => 33.33,
        'supplier_share_percent' => 66.67,
    ]);
});

test('splitDiscount computes store, supplier, and shared amounts with accurate claim_status', function (): void {
    expect(CoFundingSplitCalculator::splitDiscount(10000, PromotionFunding::Store, 5, 50))->toBe([
        'supplier_id' => null,
        'store_discount_amount' => 10000.0,
        'supplier_discount_amount' => 0.0,
        'claim_status' => 'not_applicable',
    ])->and(CoFundingSplitCalculator::splitDiscount(10000, PromotionFunding::Supplier, 5))->toBe([
        'supplier_id' => 5,
        'store_discount_amount' => 0.0,
        'supplier_discount_amount' => 10000.0,
        'claim_status' => 'pending',
    ])->and(CoFundingSplitCalculator::splitDiscount(10000, PromotionFunding::Shared, 5, 40.0))->toBe([
        'supplier_id' => 5,
        'store_discount_amount' => 4000.0,
        'supplier_discount_amount' => 6000.0,
        'claim_status' => 'pending',
    ])->and(CoFundingSplitCalculator::splitDiscount(0, PromotionFunding::Supplier, 5))->toBe([
        'supplier_id' => 5,
        'store_discount_amount' => 0.0,
        'supplier_discount_amount' => 0.0,
        'claim_status' => 'not_applicable',
    ]);
});
