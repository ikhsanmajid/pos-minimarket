<?php

namespace App\Services\Inventory;

class WeightedAverageCostCalculator
{
    /**
     * Menghitung HPP rata-rata bergerak (Moving Weighted Average Cost) dalam satuan dasar.
     * Barang bonus (free_qty) bernilai biaya masuk 0 sehingga ikut membagi total nilai persediaan.
     *
     * @return array{
     *     new_stock: int,
     *     new_weighted_cost: float,
     *     effective_base_unit_cost: float
     * }
     */
    public static function calculate(
        int $currentStock,
        float $currentBuyPrice,
        int $incomingBaseQty,
        float $incomingTotalCost,
    ): array {
        $safeCurrentStock = max(0, $currentStock);
        $safeIncomingQty = max(0, $incomingBaseQty);
        $safeIncomingCost = round(max(0.0, $incomingTotalCost), 2);

        $effectiveBaseUnitCost = $safeIncomingQty > 0
            ? round($safeIncomingCost / $safeIncomingQty, 2)
            : 0.0;

        $newStock = $safeCurrentStock + $safeIncomingQty;
        $newWeightedCost = $newStock > 0
            ? round((($safeCurrentStock * $currentBuyPrice) + $safeIncomingCost) / $newStock, 2)
            : round($currentBuyPrice, 2);

        return [
            'new_stock' => $newStock,
            'new_weighted_cost' => $newWeightedCost,
            'effective_base_unit_cost' => $effectiveBaseUnitCost,
        ];
    }
}
