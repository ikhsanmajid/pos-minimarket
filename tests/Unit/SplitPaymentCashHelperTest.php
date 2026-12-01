<?php

use App\Enums\PaymentMethod;
use App\Support\SplitPaymentCashHelper;

test('deductCashChange deducts change from cash payment and returns remaining change', function (): void {
    $result = SplitPaymentCashHelper::deductCashChange(PaymentMethod::Cash, 100000.0, 25000.0);

    expect($result)->toBe([
        'net_amount' => 75000.0,
        'remaining_change' => 0.0,
    ]);
});

test('deductCashChange carries over excess change when multiple cash rows exist', function (): void {
    $first = SplitPaymentCashHelper::deductCashChange(PaymentMethod::Cash, 10000.0, 15000.0);
    $second = SplitPaymentCashHelper::deductCashChange(PaymentMethod::Cash, 20000.0, $first['remaining_change']);

    expect($first)->toBe([
        'net_amount' => 0.0,
        'remaining_change' => 5000.0,
    ])->and($second)->toBe([
        'net_amount' => 15000.0,
        'remaining_change' => 0.0,
    ]);
});

test('deductCashChange does not touch non-cash payment methods', function (PaymentMethod $method): void {
    $result = SplitPaymentCashHelper::deductCashChange($method, 50000.0, 10000.0);

    expect($result)->toBe([
        'net_amount' => 50000.0,
        'remaining_change' => 10000.0,
    ]);
})->with([
    'qris' => [PaymentMethod::Qris],
    'debit' => [PaymentMethod::Debit],
    'transfer' => [PaymentMethod::Transfer],
]);
