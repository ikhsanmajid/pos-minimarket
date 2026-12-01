<?php

namespace App\Support\Query;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class TableQueryBuilder
{
    /**
     * Mengembalikan operator LIKE case-insensitive sesuai driver database aktif.
     */
    public static function likeOperator(?string $connection = null): string
    {
        $driver = $connection !== null
            ? DB::connection($connection)->getDriverName()
            : DB::getDriverName();

        return $driver === 'pgsql' ? 'ilike' : 'like';
    }

    /**
     * Menerapkan pola dual-sort standar aplikasi:
     * 1. Header tabel (`table_sort` / `table_direction`) menjadi urutan prioritas pertama.
     * 2. Dropdown toolbar (`sort` / `direction`) menjadi urutan prioritas kedua jika berbeda kolom.
     * 3. Tie-breaker deterministik (`$tieBreakerColumn DESC`) saat kolom sort bukan tie-breaker.
     *
     * @template TModel of Model
     *
     * @param  Builder<TModel>  $query
     * @param  array<int, string>  $allowedTableSorts
     * @param  array<int, string>|null  $allowedToolbarSorts
     * @param  'asc'|'desc'  $defaultDirection
     * @return Builder<TModel>
     */
    public static function applyDualSort(
        Builder $query,
        Request $request,
        array $allowedTableSorts,
        ?array $allowedToolbarSorts = null,
        string $defaultSortColumn = 'created_at',
        string $defaultDirection = 'desc',
        string $tieBreakerColumn = 'id',
    ): Builder {
        $toolbarWhitelist = $allowedToolbarSorts ?? $allowedTableSorts;

        $tableSort = $request->input('table_sort');
        $tableDirection = strtolower((string) $request->input('table_direction')) === 'desc' ? 'desc' : 'asc';
        $hasTableSort = is_string($tableSort) && $tableSort !== '' && in_array($tableSort, $allowedTableSorts, true);

        $toolbarSort = $request->input('sort');
        $toolbarDirection = strtolower((string) $request->input('direction')) === 'asc' ? 'asc' : 'desc';
        $hasToolbarSort = is_string($toolbarSort) && $toolbarSort !== '' && in_array($toolbarSort, $toolbarWhitelist, true);

        if ($hasTableSort) {
            $query->orderBy($tableSort, $tableDirection);
        }

        if ($hasToolbarSort && (! $hasTableSort || $toolbarSort !== $tableSort)) {
            $query->orderBy($toolbarSort, $toolbarDirection);
        }

        if (! $hasTableSort && ! $hasToolbarSort) {
            $query->orderBy($defaultSortColumn, $defaultDirection);
            if ($defaultSortColumn !== $tieBreakerColumn) {
                $query->orderByDesc($tieBreakerColumn);
            }
        } elseif (($hasTableSort && $tableSort !== $tieBreakerColumn) && (! $hasToolbarSort || $toolbarSort !== $tieBreakerColumn)) {
            $query->orderByDesc($tieBreakerColumn);
        }

        return $query;
    }
}
