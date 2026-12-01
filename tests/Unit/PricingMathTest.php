<?php

use App\Enums\RoundingMode;
use App\Support\PricingMath;

test('toRupiah converts numeric values to non-negative rounded integers', function (int|float|string|null $input, int $expected): void {
    expect(PricingMath::toRupiah($input))->toBe($expected);
})->with([
    'null' => [null, 0],
    'empty string' => ['', 0],
    'negative value clamped to zero' => [-500, 0],
    'integer' => [12500, 12500],
    'float rounds half up' => [12500.5, 12501],
    'float rounds down' => [12500.4, 12500],
    'numeric string' => ['9999.6', 10000],
]);

test('floorRupiah floors positive values with floating-point epsilon safety', function (int|float|string|null $input, int $expected): void {
    expect(PricingMath::floorRupiah($input))->toBe($expected);
})->with([
    'null' => [null, 0],
    'empty string' => ['', 0],
    'zero' => [0, 0],
    'negative' => [-100.5, 0],
    'standard float' => [1999.9, 1999],
    'epsilon boundary' => [999.9999999995, 1000],
]);

test('percentageDiscount calculates floored discount with optional cap and base clamp', function (): void {
    expect(PricingMath::percentageDiscount(10000, 15.0))->toBe(1500)
        ->and(PricingMath::percentageDiscount(10001, 10.0))->toBe(1000)
        ->and(PricingMath::percentageDiscount(50000, 20.0, 5000))->toBe(5000)
        ->and(PricingMath::percentageDiscount(10000, 150.0))->toBe(10000)
        ->and(PricingMath::percentageDiscount(0, 20.0))->toBe(0)
        ->and(PricingMath::percentageDiscount(10000, 0.0))->toBe(0);
});

test('allocateProportionally distributes header discount deterministically with exact sum', function (): void {
    $allocations = PricingMath::allocateProportionally(1000, [
        'line_a' => 10000,
        'line_b' => 10000,
        'line_c' => 10000,
    ]);

    expect($allocations)->toBe([
        'line_a' => 334,
        'line_b' => 333,
        'line_c' => 333,
    ])->and(array_sum($allocations))->toBe(1000);
});

test('allocateProportionally gives remainder to highest value line first and caps at total eligible', function (): void {
    $allocations = PricingMath::allocateProportionally(100, [
        'small' => 1000,
        'large' => 2000,
    ]);

    expect($allocations)->toBe([
        'small' => 33,
        'large' => 67,
    ])->and(array_sum($allocations))->toBe(100);

    $capped = PricingMath::allocateProportionally(5000, [
        'a' => 1000,
        'b' => 2000,
    ]);

    expect($capped)->toBe([
        'a' => 1000,
        'b' => 2000,
    ]);
});

test('allocateProportionally returns zeros for empty or zero inputs', function (): void {
    expect(PricingMath::allocateProportionally(0, ['a' => 1000]))->toBe(['a' => 0])
        ->and(PricingMath::allocateProportionally(500, []))->toBe([])
        ->and(PricingMath::allocateProportionally(500, ['a' => 0, 'b' => 0]))->toBe(['a' => 0, 'b' => 0]);
});

test('applyCashRounding applies rounding mode only when cash payment is present', function (int $amount, RoundingMode $mode, bool $hasCash, int $expectedRounded, int $expectedDiff): void {
    $result = PricingMath::applyCashRounding($amount, $mode, $hasCash);

    expect($result)->toBe([
        'rounded' => $expectedRounded,
        'rounding_amount' => $expectedDiff,
    ]);
})->with([
    'non-cash skips rounding' => [12345, RoundingMode::Nearest100, false, 12345, 0],
    'mode none skips rounding' => [12345, RoundingMode::None, true, 12345, 0],
    'nearest 100 down' => [12340, RoundingMode::Nearest100, true, 12300, -40],
    'nearest 100 up' => [12350, RoundingMode::Nearest100, true, 12400, 50],
    'down 100' => [12399, RoundingMode::Down100, true, 12300, -99],
    'up 100' => [12301, RoundingMode::Up100, true, 12400, 99],
    'nearest 500 up' => [12300, RoundingMode::Nearest500, true, 12500, 200],
    'nearest 500 down' => [12200, RoundingMode::Nearest500, true, 12000, -200],
]);
