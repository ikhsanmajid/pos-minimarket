<?php

use App\Services\Inventory\WeightedAverageCostCalculator;

test('calculate computes moving weighted average cost accurately', function (): void {
    // 10 pcs @ 5000 = 50,000; incoming 10 pcs total cost 70,000 => 20 pcs @ 6000
    $result = WeightedAverageCostCalculator::calculate(10, 5000.0, 10, 70000.0);

    expect($result)->toBe([
        'new_stock' => 20,
        'new_weighted_cost' => 6000.0,
        'effective_base_unit_cost' => 7000.0,
    ]);
});

test('calculate dilutes weighted cost when bonus free_qty is included at zero cost', function (): void {
    // 0 stock, incoming 12 pcs (10 paid @ 1000 + 2 free @ 0 => total cost 10,000)
    $result = WeightedAverageCostCalculator::calculate(0, 0.0, 12, 10000.0);

    expect($result)->toBe([
        'new_stock' => 12,
        'new_weighted_cost' => 833.33,
        'effective_base_unit_cost' => 833.33,
    ]);
});

test('calculate clamps negative current stock to zero and preserves cost when incoming qty is zero', function (): void {
    $fromNegative = WeightedAverageCostCalculator::calculate(-5, 4000.0, 10, 50000.0);
    $zeroIncoming = WeightedAverageCostCalculator::calculate(0, 4500.0, 0, 0.0);

    expect($fromNegative)->toBe([
        'new_stock' => 10,
        'new_weighted_cost' => 5000.0,
        'effective_base_unit_cost' => 5000.0,
    ])->and($zeroIncoming)->toBe([
        'new_stock' => 0,
        'new_weighted_cost' => 4500.0,
        'effective_base_unit_cost' => 0.0,
    ]);
});
