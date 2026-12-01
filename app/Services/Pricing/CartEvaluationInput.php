<?php

namespace App\Services\Pricing;

use Carbon\CarbonInterface;

readonly class CartEvaluationInput
{
    /**
     * @param  array<int, array{
     *     product_id: int,
     *     product_unit_id?: int|null,
     *     qty: int|float,
     *     discount_amount?: float|int|string|null,
     *     expired_date?: string|null
     * }>  $items
     * @param  array<int, array{
     *     payment_method: string,
     *     amount?: float|int|string|null,
     *     card_bin?: string|null,
     *     reference_number?: string|null
     * }>  $payments
     * @param  array<int, array{code?: string|null, reservation_token?: string|null}>  $vouchers
     */
    public function __construct(
        public array $items,
        public ?int $customerId = null,
        public ?CarbonInterface $at = null,
        public int|float $transactionDiscount = 0,
        public bool $hasCashPayment = true,
        public ?string $voucherCode = null,
        public ?string $reservationToken = null,
        public ?int $storeId = null,
        public string $channel = 'pos',
        public array $payments = [],
        public ?int $selectedTebusMurahPromotionId = null,
        public array $vouchers = [],
        public int $redeemPoints = 0,
    ) {}
}
