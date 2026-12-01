<?php

namespace App\Services\Inventory;

use App\Enums\StockMovementType;
use App\Models\Catalog\Product;
use App\Models\Inventory\StockMovement;
use Illuminate\Database\Eloquent\Collection as EloquentCollection;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Validation\ValidationException;

class InventoryLedgerService
{
    /**
     * Mengunci sekumpulan baris produk secara deterministik (urut ID menaik)
     * untuk mencegah deadlock saat transaksi konkuren.
     *
     * @param  array<int, int>  $productIds
     * @return EloquentCollection<int, Product>
     */
    public function lockProductsByIds(array $productIds): EloquentCollection
    {
        $uniqueSortedIds = array_values(array_unique(array_map('intval', $productIds)));
        sort($uniqueSortedIds);

        if (empty($uniqueSortedIds)) {
            return new EloquentCollection;
        }

        return Product::query()
            ->whereIn('id', $uniqueSortedIds)
            ->orderBy('id')
            ->lockForUpdate()
            ->get()
            ->keyBy('id');
    }

    /**
     * Mengunci satu produk untuk mutasi stok atomik.
     */
    public function lockProduct(int $productId): Product
    {
        /** @var Product $product */
        $product = Product::query()
            ->where('id', $productId)
            ->lockForUpdate()
            ->firstOrFail();

        return $product;
    }

    /**
     * Mencatat mutasi stok (penambahan atau pengurangan dalam satuan dasar) sekaligus
     * menyimpan baris buku besar `StockMovement` secara atomik.
     *
     * @return array{stock_before: int, stock_after: int, movement: StockMovement}
     */
    public function recordMovement(
        Product $product,
        int $deltaBaseQty,
        StockMovementType $type,
        ?Model $reference = null,
        ?int $userId = null,
        ?string $notes = null,
        ?float $unitCost = null,
        bool $preventNegativeStock = true,
        string $errorField = 'items',
    ): array {
        $stockBefore = (int) $product->stock;
        $stockAfter = $stockBefore + $deltaBaseQty;

        if ($preventNegativeStock && $stockAfter < 0) {
            $baseUnit = $product->base_unit ?: 'pcs';

            throw ValidationException::withMessages([
                $errorField => sprintf(
                    'Stok %s tidak mencukupi (tersedia: %d %s, dibutuhkan: %d %s).',
                    $product->name,
                    $stockBefore,
                    $baseUnit,
                    abs($deltaBaseQty),
                    $baseUnit
                ),
            ]);
        }

        $product->stock = $stockAfter;
        $product->save();

        $movement = StockMovement::create([
            'product_id' => $product->id,
            'type' => $type,
            'qty_change' => $deltaBaseQty,
            'stock_before' => $stockBefore,
            'stock_after' => $stockAfter,
            'unit_cost' => $unitCost ?? (float) $product->buy_price,
            'reference_type' => $reference?->getMorphClass(),
            'reference_id' => $reference?->getKey(),
            'user_id' => $userId,
            'notes' => $notes,
        ]);

        return [
            'stock_before' => $stockBefore,
            'stock_after' => $stockAfter,
            'movement' => $movement,
        ];
    }
}
