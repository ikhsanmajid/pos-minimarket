<?php

namespace App\Support;

use App\Enums\PromotionFunding;

class CoFundingSplitCalculator
{
    /**
     * Normalisasi persentase porsi beban toko vs supplier berdasarkan mode pendanaan.
     *
     * @return array{
     *     funding: PromotionFunding,
     *     supplier_id: int|null,
     *     store_share_percent: float,
     *     supplier_share_percent: float
     * }
     */
    public static function normalizeShares(
        PromotionFunding|string|null $funding,
        int|string|null $supplierId = null,
        float|int|string|null $storeSharePercent = null,
    ): array {
        $resolvedFunding = $funding instanceof PromotionFunding
            ? $funding
            : (PromotionFunding::tryFrom((string) ($funding ?? '')) ?? PromotionFunding::Store);

        $normalizedSupplierId = ($supplierId !== null && $supplierId !== '')
            ? (int) $supplierId
            : null;

        if ($resolvedFunding === PromotionFunding::Supplier) {
            return [
                'funding' => $resolvedFunding,
                'supplier_id' => $normalizedSupplierId,
                'store_share_percent' => 0.0,
                'supplier_share_percent' => 100.0,
            ];
        }

        if ($resolvedFunding === PromotionFunding::Shared) {
            $storeShare = ($storeSharePercent !== null && $storeSharePercent !== '')
                ? round(min(100.0, max(0.0, (float) $storeSharePercent)), 2)
                : 50.0;

            return [
                'funding' => $resolvedFunding,
                'supplier_id' => $normalizedSupplierId,
                'store_share_percent' => $storeShare,
                'supplier_share_percent' => round(100.0 - $storeShare, 2),
            ];
        }

        return [
            'funding' => PromotionFunding::Store,
            'supplier_id' => null,
            'store_share_percent' => 100.0,
            'supplier_share_percent' => 0.0,
        ];
    }

    /**
     * Menghitung pembagian nominal diskon antara toko dan supplier beserta status klaim awalnya.
     *
     * @return array{
     *     supplier_id: int|null,
     *     store_discount_amount: float,
     *     supplier_discount_amount: float,
     *     claim_status: string
     * }
     */
    public static function splitDiscount(
        float $discountAmount,
        PromotionFunding|string|null $funding,
        ?int $supplierId = null,
        ?float $storeSharePercent = null,
    ): array {
        $discount = round(max(0.0, $discountAmount), 2);
        $normalized = self::normalizeShares($funding, $supplierId, $storeSharePercent);

        if ($normalized['funding'] === PromotionFunding::Store) {
            return [
                'supplier_id' => null,
                'store_discount_amount' => $discount,
                'supplier_discount_amount' => 0.0,
                'claim_status' => 'not_applicable',
            ];
        }

        if ($normalized['funding'] === PromotionFunding::Supplier) {
            return [
                'supplier_id' => $normalized['supplier_id'],
                'store_discount_amount' => 0.0,
                'supplier_discount_amount' => $discount,
                'claim_status' => $discount > 0 ? 'pending' : 'not_applicable',
            ];
        }

        $storeAmt = round($discount * ($normalized['store_share_percent'] / 100.0), 2);
        $supplierAmt = round($discount - $storeAmt, 2);

        return [
            'supplier_id' => $normalized['supplier_id'],
            'store_discount_amount' => $storeAmt,
            'supplier_discount_amount' => $supplierAmt,
            'claim_status' => $supplierAmt > 0 ? 'pending' : 'not_applicable',
        ];
    }
}
