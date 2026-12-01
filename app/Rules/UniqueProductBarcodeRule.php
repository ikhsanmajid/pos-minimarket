<?php

namespace App\Rules;

use App\Models\Catalog\Product;
use App\Models\Catalog\ProductUnit;
use Closure;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Translation\PotentiallyTranslatedString;

class UniqueProductBarcodeRule implements ValidationRule
{
    public function __construct(public ?int $ignoreProductId = null) {}

    /**
     * Memastikan barcode belum terdaftar pada produk (termasuk soft-deleted) maupun satuan konversi (multi-UOM).
     *
     * @param  Closure(string, ?string=): PotentiallyTranslatedString  $fail
     */
    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        $barcode = trim((string) $value);
        if ($barcode === '') {
            return;
        }

        $productExists = Product::withTrashed()
            ->where('barcode', $barcode)
            ->when($this->ignoreProductId !== null, fn ($q) => $q->where('id', '!=', $this->ignoreProductId))
            ->exists();

        if ($productExists) {
            $fail('Barcode sudah terdaftar pada produk lain.');

            return;
        }

        $unitExists = ProductUnit::query()
            ->where('barcode', $barcode)
            ->when($this->ignoreProductId !== null, fn ($q) => $q->where('product_id', '!=', $this->ignoreProductId))
            ->exists();

        if ($unitExists) {
            $fail('Barcode sudah digunakan pada satuan konversi produk lain.');
        }
    }
}
