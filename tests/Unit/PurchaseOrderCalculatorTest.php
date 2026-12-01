<?php

use App\Services\Procurement\PurchaseOrderCalculator;

test('calculateItemAmounts handles percentage and fixed discounts with upper clamps', function (): void {
    $percent = PurchaseOrderCalculator::calculateItemAmounts([
        'quantity_ordered' => 10,
        'unit_cost' => 12000,
        'discount_type' => 'percent',
        'discount_value' => 10,
    ]);

    expect($percent)->toBe([
        'discount_type' => 'percent',
        'discount_value' => 10.0,
        'discount_amount' => 12000.0,
        'subtotal' => 108000.0,
    ]);

    $fixedOverflow = PurchaseOrderCalculator::calculateItemAmounts([
        'quantity_ordered' => 2,
        'unit_cost' => 5000,
        'discount_type' => 'fixed',
        'discount_value' => 25000,
    ]);

    expect($fixedOverflow)->toBe([
        'discount_type' => 'fixed',
        'discount_value' => 25000.0,
        'discount_amount' => 10000.0,
        'subtotal' => 0.0,
    ]);
});

test('calculateTotals computes global discount, DPP, and percent or fixed tax accurately', function (): void {
    $withPercentTax = PurchaseOrderCalculator::calculateTotals(1000000.0, [
        'discount_type' => 'percent',
        'discount_value' => 10,
        'tax_type' => 'percent',
        'tax_value' => 11,
    ]);

    expect($withPercentTax)->toBe([
        'discount_type' => 'percent',
        'discount_value' => 10.0,
        'discount_amount' => 100000.0,
        'tax_type' => 'percent',
        'tax_value' => 11.0,
        'tax_percentage' => 11.0,
        'tax_amount' => 99000.0,
        'total_amount' => 999000.0,
    ]);

    $withFixedTax = PurchaseOrderCalculator::calculateTotals(500000.0, [
        'discount_type' => 'fixed',
        'discount_value' => 50000,
        'tax_type' => 'fixed',
        'tax_value' => 25000,
    ]);

    expect($withFixedTax)->toBe([
        'discount_type' => 'fixed',
        'discount_value' => 50000.0,
        'discount_amount' => 50000.0,
        'tax_type' => 'fixed',
        'tax_value' => 25000.0,
        'tax_percentage' => 0.0,
        'tax_amount' => 25000.0,
        'total_amount' => 475000.0,
    ]);
});
