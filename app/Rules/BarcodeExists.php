<?php

namespace App\Rules;

use App\Models\Catalog\Product;
use Closure;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Translation\PotentiallyTranslatedString;

class BarcodeExists implements ValidationRule
{
    /**
     * Run the validation rule.
     *
     * @param  Closure(string, ?string=): PotentiallyTranslatedString  $fail
     */
    public function validate(string $attribute, mixed $value, Closure $fail): void
    {
        //
        $exists = Product::withTrashed()->where('barcode', $value)->first();

        if ($exists) {
            $fail('Barcode sudah terdaftar');
        }
    }
}
