<?php

namespace App\Services\Procurement;

class PurchaseOrderCalculator
{
    /**
     * Menghitung diskon item dan subtotal baris Purchase Order.
     *
     * @param  array{quantity_ordered?: int|string, free_qty_ordered?: int|string|null, unit_cost?: float|int|string, discount_type?: string|null, discount_value?: float|int|string|null}  $row
     * @return array{discount_type: string, discount_value: float, discount_amount: float, subtotal: float}
     */
    public static function calculateItemAmounts(array $row): array
    {
        $qty = max(0, (int) ($row['quantity_ordered'] ?? 0));
        $unitCost = max(0.0, (float) ($row['unit_cost'] ?? 0));
        $gross = round($qty * $unitCost, 2);

        $discountType = ($row['discount_type'] ?? 'fixed') === 'percent' ? 'percent' : 'fixed';
        $discountValue = max(0.0, (float) ($row['discount_value'] ?? 0));

        if ($discountType === 'percent') {
            $discountValue = min(100.0, $discountValue);
            $discountAmount = round($gross * ($discountValue / 100.0), 2);
        } else {
            $discountAmount = round(min($gross, $discountValue), 2);
        }

        return [
            'discount_type' => $discountType,
            'discount_value' => $discountValue,
            'discount_amount' => $discountAmount,
            'subtotal' => max(0.0, round($gross - $discountAmount, 2)),
        ];
    }

    /**
     * Menghitung diskon global, DPP, pajak fleksibel (persen/nominal), dan grand total PO.
     * Urutan: Subtotal Item -> Diskon Global -> DPP -> Pajak (Persen dari DPP / Nominal Tetap) -> Total.
     *
     * @param  array{discount_type?: string|null, discount_value?: float|int|string|null, tax_type?: string|null, tax_value?: float|int|string|null, tax_percentage?: float|int|string|null}  $data
     * @return array{discount_type: string, discount_value: float, discount_amount: float, tax_type: string, tax_value: float, tax_percentage: float, tax_amount: float, total_amount: float}
     */
    public static function calculateTotals(float $subtotal, array $data): array
    {
        $discountType = ($data['discount_type'] ?? 'fixed') === 'percent' ? 'percent' : 'fixed';
        $discountValue = max(0.0, (float) ($data['discount_value'] ?? 0));

        if ($discountType === 'percent') {
            $discountValue = min(100.0, $discountValue);
            $discountAmount = round($subtotal * ($discountValue / 100.0), 2);
        } else {
            $discountAmount = round(min($subtotal, $discountValue), 2);
        }

        $taxableAmount = max(0.0, round($subtotal - $discountAmount, 2));

        $taxType = ($data['tax_type'] ?? 'percent') === 'fixed' ? 'fixed' : 'percent';
        $rawTaxValue = $data['tax_value'] ?? $data['tax_percentage'] ?? 0;
        $taxValue = max(0.0, (float) $rawTaxValue);

        if ($taxType === 'percent') {
            $taxValue = min(100.0, $taxValue);
            $taxPercentage = $taxValue;
            $taxAmount = round($taxableAmount * ($taxValue / 100.0), 2);
        } else {
            $taxPercentage = 0.0;
            $taxAmount = round($taxValue, 2);
        }

        return [
            'discount_type' => $discountType,
            'discount_value' => $discountValue,
            'discount_amount' => $discountAmount,
            'tax_type' => $taxType,
            'tax_value' => $taxValue,
            'tax_percentage' => $taxPercentage,
            'tax_amount' => $taxAmount,
            'total_amount' => round($taxableAmount + $taxAmount, 2),
        ];
    }
}
