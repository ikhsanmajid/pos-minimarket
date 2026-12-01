<?php

namespace App\Services\Shifts;

class ShiftReconciliationCalculator
{
    /**
     * Normalisasi rincian pecahan uang fisik saat tutup shift.
     *
     * @param  array<int, array{denomination: int, qty: int, subtotal?: float|int}>|null  $breakdown
     * @return array<int, array{denomination: int, qty: int, subtotal: int}>|null
     */
    public static function normalizeDenominations(?array $breakdown): ?array
    {
        if (empty($breakdown)) {
            return null;
        }

        $normalized = [];
        foreach ($breakdown as $row) {
            $denom = max(0, (int) $row['denomination']);
            $qty = max(0, (int) $row['qty']);
            $normalized[] = [
                'denomination' => $denom,
                'qty' => $qty,
                'subtotal' => $denom * $qty,
            ];
        }

        return $normalized;
    }

    /**
     * Menghitung kas yang seharusnya ada di laci (expected_cash) dan selisihnya (variance).
     *
     * @return array{expected_cash: float, variance: float, exceeds_tolerance: bool}
     */
    public static function calculateClosingSummary(
        float $startingCash,
        float $totalCashSales,
        float $totalCashIn,
        float $totalCashOut,
        float $totalCashDrop,
        float $totalCashRefunds,
        float $actualCash,
        float $varianceTolerance,
    ): array {
        $expectedCash = round(
            $startingCash + $totalCashSales + $totalCashIn - $totalCashOut - $totalCashDrop - $totalCashRefunds,
            2
        );
        $variance = round($actualCash - $expectedCash, 2);

        return [
            'expected_cash' => $expectedCash,
            'variance' => $variance,
            'exceeds_tolerance' => abs($variance) > round(max(0.0, $varianceTolerance), 2),
        ];
    }
}
