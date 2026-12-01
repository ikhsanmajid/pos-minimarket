<?php

use App\Services\Shifts\ShiftReconciliationCalculator;

test('normalizeDenominations computes subtotals and clamps negative quantities to zero', function (): void {
    expect(ShiftReconciliationCalculator::normalizeDenominations(null))->toBeNull()
        ->and(ShiftReconciliationCalculator::normalizeDenominations([]))->toBeNull()
        ->and(ShiftReconciliationCalculator::normalizeDenominations([
            ['denomination' => 100000, 'qty' => 2],
            ['denomination' => 50000, 'qty' => -3],
        ]))->toBe([
            ['denomination' => 100000, 'qty' => 2, 'subtotal' => 200000],
            ['denomination' => 50000, 'qty' => 0, 'subtotal' => 0],
        ]);
});

test('calculateClosingSummary computes expected cash, variance, and tolerance breach', function (): void {
    // 200k start + 500k sales + 50k in - 20k out - 100k drop - 30k refund = 600k expected
    $withinTolerance = ShiftReconciliationCalculator::calculateClosingSummary(
        startingCash: 200000,
        totalCashSales: 500000,
        totalCashIn: 50000,
        totalCashOut: 20000,
        totalCashDrop: 100000,
        totalCashRefunds: 30000,
        actualCash: 595000,
        varianceTolerance: 10000,
    );

    expect($withinTolerance)->toBe([
        'expected_cash' => 600000.0,
        'variance' => -5000.0,
        'exceeds_tolerance' => false,
    ]);

    $breached = ShiftReconciliationCalculator::calculateClosingSummary(
        startingCash: 200000,
        totalCashSales: 500000,
        totalCashIn: 0,
        totalCashOut: 0,
        totalCashDrop: 0,
        totalCashRefunds: 0,
        actualCash: 680000,
        varianceTolerance: 10000,
    );

    expect($breached)->toBe([
        'expected_cash' => 700000.0,
        'variance' => -20000.0,
        'exceeds_tolerance' => true,
    ]);
});
