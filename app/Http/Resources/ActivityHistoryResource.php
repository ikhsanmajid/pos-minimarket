<?php

namespace App\Http\Resources;

use App\Enums\UserRoles;
use App\Models\Users\User;
use App\Services\Audit\ActivitySubjectRegistry;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Spatie\Activitylog\Models\Activity;

/**
 * @mixin Activity
 */
class ActivityHistoryResource extends JsonResource
{
    /**
     * @return array{
     *     id: int,
     *     description: string,
     *     event: string|null,
     *     causer_name: string,
     *     causer_role: string|null,
     *     attribute_changes: array<string, mixed>,
     *     properties: array<string, mixed>,
     *     created_at: string|null,
     *     created_at_human: string|null
     * }
     */
    public function toArray(Request $request): array
    {
        $causer = $this->causer;
        $causerRole = null;
        if ($causer instanceof User) {
            $rawRole = $causer->getAttribute('role');
            $roleEnum = $rawRole instanceof UserRoles ? $rawRole : UserRoles::tryFrom((string) $rawRole);
            $causerRole = $roleEnum?->label();
        }

        return [
            'id' => $this->id,
            'description' => self::resolveDescription($this->resource),
            'event' => $this->event,
            'causer_name' => $causer instanceof User ? $causer->name : 'Sistem',
            'causer_role' => $causerRole,
            'attribute_changes' => $this->attribute_changes?->toArray() ?? [],
            'properties' => $this->properties?->toArray() ?? [],
            'created_at' => $this->created_at?->format('d M Y H:i:s'),
            'created_at_human' => $this->created_at?->diffForHumans(),
        ];
    }

    /**
     * Format paginasi standar tab "Riwayat Perubahan" di halaman detail Inertia.
     *
     * @param  LengthAwarePaginator<int, Activity>  $paginated
     * @return array<string, mixed>
     */
    public static function paginatedPayload(LengthAwarePaginator $paginated, Request $request): array
    {
        return [
            'data' => collect($paginated->items())
                ->map(fn (Activity $act): array => (new self($act))->toArray($request))
                ->all(),
            'current_page' => $paginated->currentPage(),
            'last_page' => $paginated->lastPage(),
            'per_page' => $paginated->perPage(),
            'total' => $paginated->total(),
            'from' => $paginated->firstItem(),
            'to' => $paginated->lastItem(),
        ];
    }

    /**
     * Menormalisasi deskripsi log lama yang hanya menyimpan nama event mentah (created/updated/deleted/restored).
     */
    public static function resolveDescription(Activity $activity): string
    {
        $rawDescription = trim((string) $activity->description);
        $normalized = strtolower($rawDescription);

        if (! in_array($normalized, ['created', 'updated', 'deleted', 'restored'], true)) {
            return $rawDescription;
        }

        $moduleLabel = ActivitySubjectRegistry::subjectLabel($activity->subject_type);
        $changes = $activity->attribute_changes?->toArray() ?? [];
        $props = $activity->properties?->toArray() ?? [];
        $attributes = is_array($changes['attributes'] ?? null) ? $changes['attributes'] : (is_array($props['attributes'] ?? null) ? $props['attributes'] : []);
        $old = is_array($changes['old'] ?? null) ? $changes['old'] : (is_array($props['old'] ?? null) ? $props['old'] : []);

        $identifier = $attributes['name']
            ?? $old['name']
            ?? $attributes['po_number']
            ?? $old['po_number']
            ?? $props['po_number']
            ?? $attributes['code']
            ?? $old['code']
            ?? ($activity->subject_id ? "#{$activity->subject_id}" : '');

        $target = trim("{$moduleLabel} {$identifier}");

        return match ($normalized) {
            'created' => "{$target} berhasil dibuat.",
            'updated' => "{$target} diperbarui.",
            'deleted' => "{$target} dihapus.",
            'restored' => "{$target} dipulihkan.",
        };
    }
}
