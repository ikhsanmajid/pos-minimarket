<?php

namespace App\Services\Finance;

use App\Enums\FinancialCategoryType;
use App\Models\Finance\FinancialCategory;
use App\Support\DocumentNumberGenerator;

class FinancialCategoryService
{
    public function __construct(public DocumentNumberGenerator $numberGenerator) {}

    /**
     * Memastikan kategori sistem tersedia untuk posting otomatis POS/PO/Retur/Shift.
     */
    public function ensureSystemCategory(
        string $code,
        string $name,
        FinancialCategoryType $type,
        ?string $description = null,
    ): FinancialCategory {
        /** @var FinancialCategory $category */
        $category = FinancialCategory::firstOrCreate(
            ['code' => $code],
            [
                'name' => $name,
                'type' => $type,
                'description' => $description,
                'is_system' => true,
                'is_active' => true,
            ]
        );

        return $category;
    }

    /**
     * Men-generate kode unik kategori keuangan (`INC-001` / `EXP-001`).
     */
    public function generateCode(FinancialCategoryType $type): string
    {
        $prefix = $type === FinancialCategoryType::Income ? 'INC' : 'EXP';

        return $this->numberGenerator->generatePrefixedSequence(
            modelClass: FinancialCategory::class,
            column: 'code',
            prefix: $prefix,
            padLength: 3,
            withTrashed: true,
        );
    }
}
