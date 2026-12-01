<?php

namespace App\Services\Catalog;

use App\Models\Catalog\Product;
use App\Models\Catalog\ProductUnit;
use App\Support\Query\TableQueryBuilder;
use Illuminate\Database\Eloquent\Collection as EloquentCollection;

class PosProductLookupService
{
    /**
     * Pencarian cepat produk aktif berdasarkan barcode unit (multi-UOM), barcode produk, atau nama produk.
     *
     * @return array<int, array{
     *     id: int,
     *     barcode: string,
     *     name: string,
     *     base_unit: string,
     *     sell_price: float,
     *     stock: int,
     *     image: string|null,
     *     is_tax_exempt: bool,
     *     is_donation: bool,
     *     matched_unit_id: int|null,
     *     units: array<int, array{id: int, unit_name: string, conversion_factor: int, barcode: string|null, sell_price: float}>
     * }>
     */
    public function lookup(string $query, int $limit = 15): array
    {
        $term = trim($query);
        if ($term === '') {
            return [];
        }

        // 1. Cek kecocokan persis barcode unit (multi-UOM) terlebih dahulu
        /** @var ProductUnit|null $exactUnit */
        $exactUnit = ProductUnit::query()
            ->where('barcode', $term)
            ->where('is_active', true)
            ->whereHas('product', fn ($q) => $q->where('active', true))
            ->with(['product.units' => fn ($q) => $q->where('is_active', true)->orderBy('conversion_factor')])
            ->first();

        if ($exactUnit !== null && $exactUnit->product !== null) {
            return [$this->formatProductRow($exactUnit->product, $exactUnit->id)];
        }

        // 2. Cek kecocokan persis barcode produk
        /** @var Product|null $exactProduct */
        $exactProduct = Product::query()
            ->where('active', true)
            ->where('barcode', $term)
            ->with(['units' => fn ($q) => $q->where('is_active', true)->orderBy('conversion_factor')])
            ->first();

        if ($exactProduct !== null) {
            return [$this->formatProductRow($exactProduct, null)];
        }

        // 3. Pencarian parsial berdasarkan nama / barcode produk / barcode unit
        $likeOperator = TableQueryBuilder::likeOperator();

        /** @var EloquentCollection<int, Product> $products */
        $products = Product::query()
            ->where('active', true)
            ->where(function ($q) use ($term, $likeOperator): void {
                $q->where('name', $likeOperator, "%{$term}%")
                    ->orWhere('barcode', $likeOperator, "%{$term}%")
                    ->orWhereHas('units', function ($uq) use ($term, $likeOperator): void {
                        $uq->where('is_active', true)
                            ->where('barcode', $likeOperator, "%{$term}%");
                    });
            })
            ->with(['units' => fn ($q) => $q->where('is_active', true)->orderBy('conversion_factor')])
            ->orderBy('name')
            ->limit(max(1, min($limit, 50)))
            ->get();

        return $products
            ->map(fn (Product $product): array => $this->formatProductRow($product, null))
            ->values()
            ->all();
    }

    /**
     * @return array{
     *     id: int,
     *     barcode: string,
     *     name: string,
     *     base_unit: string,
     *     sell_price: float,
     *     stock: int,
     *     image: string|null,
     *     is_tax_exempt: bool,
     *     is_donation: bool,
     *     matched_unit_id: int|null,
     *     units: array<int, array{id: int, unit_name: string, conversion_factor: int, barcode: string|null, sell_price: float}>
     * }
     */
    public function formatProductRow(Product $product, ?int $matchedUnitId): array
    {
        return [
            'id' => $product->id,
            'barcode' => $product->barcode,
            'name' => $product->name,
            'base_unit' => $product->base_unit ?: 'pcs',
            'sell_price' => (float) $product->sell_price,
            'stock' => (int) $product->stock,
            'image' => $product->image ? asset('storage/'.$product->image) : null,
            'is_tax_exempt' => (bool) $product->is_tax_exempt,
            'is_donation' => (bool) $product->is_donation,
            'matched_unit_id' => $matchedUnitId,
            'units' => $product->units->map(fn (ProductUnit $unit): array => [
                'id' => $unit->id,
                'unit_name' => $unit->unit_name,
                'conversion_factor' => (int) $unit->conversion_factor,
                'barcode' => $unit->barcode,
                'sell_price' => (float) $unit->sell_price,
            ])->values()->all(),
        ];
    }
}
