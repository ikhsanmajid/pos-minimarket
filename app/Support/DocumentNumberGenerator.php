<?php

namespace App\Support;

use Carbon\CarbonInterface;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class DocumentNumberGenerator
{
    /**
     * Men-generate nomor dokumen harian berformat `{PREFIX}-{YYYYMMDD}-{0001}`
     * dengan pessimistic row locking (`lockForUpdate()`) agar aman dari race condition.
     *
     * @param  class-string<Model>  $modelClass
     */
    public function generateDailySequence(
        string $modelClass,
        string $column,
        string $prefix,
        int $padLength = 4,
        bool $withTrashed = false,
        ?CarbonInterface $date = null,
    ): string {
        $dateSegment = ($date ?? now())->format('Ymd');
        $fullPrefix = "{$prefix}-{$dateSegment}-";

        /** @var Builder<Model> $query */
        $query = $modelClass::query();

        if ($withTrashed && method_exists($modelClass, 'withTrashed')) {
            /** @var Builder<Model> $query */
            $query = $modelClass::withTrashed();
        }

        /** @var string|null $lastCode */
        $lastCode = $query
            ->where($column, 'like', "{$fullPrefix}%")
            ->orderByDesc($column)
            ->lockForUpdate()
            ->value($column);

        $nextNumber = 1;
        if (is_string($lastCode) && str_starts_with($lastCode, $fullPrefix)) {
            $suffix = substr($lastCode, strlen($fullPrefix));
            if (is_numeric($suffix)) {
                $nextNumber = ((int) $suffix) + 1;
            }
        }

        return $fullPrefix.str_pad((string) $nextNumber, $padLength, '0', STR_PAD_LEFT);
    }

    /**
     * Men-generate kode master berformat `{PREFIX}-{0001}` dengan `lockForUpdate()`.
     *
     * @param  class-string<Model>  $modelClass
     */
    public function generatePrefixedSequence(
        string $modelClass,
        string $column,
        string $prefix,
        int $padLength = 4,
        bool $withTrashed = false,
    ): string {
        $fullPrefix = "{$prefix}-";

        /** @var Builder<Model> $query */
        $query = $modelClass::query();

        if ($withTrashed && method_exists($modelClass, 'withTrashed')) {
            /** @var Builder<Model> $query */
            $query = $modelClass::withTrashed();
        }

        /** @var string|null $lastCode */
        $lastCode = $query
            ->where($column, 'like', "{$fullPrefix}%")
            ->orderByDesc($column)
            ->lockForUpdate()
            ->value($column);

        $nextNumber = 1;
        if (is_string($lastCode) && str_starts_with($lastCode, $fullPrefix)) {
            $suffix = substr($lastCode, strlen($fullPrefix));
            if (is_numeric($suffix)) {
                $nextNumber = ((int) $suffix) + 1;
            }
        }

        return $fullPrefix.str_pad((string) $nextNumber, $padLength, '0', STR_PAD_LEFT);
    }
}
