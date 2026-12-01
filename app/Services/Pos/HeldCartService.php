<?php

namespace App\Services\Pos;

use App\Enums\UserRoles;
use App\Models\Catalog\Product;
use App\Models\Catalog\ProductUnit;
use App\Models\Pos\HeldTransaction;
use App\Models\Shifts\CashierShift;
use App\Models\Users\User;
use App\Services\Catalog\PosProductLookupService;
use App\Services\Shifts\CashierShiftService;
use App\Support\DocumentNumberGenerator;
use Illuminate\Database\Eloquent\Collection as EloquentCollection;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class HeldCartService
{
    public function __construct(
        public CashierShiftService $cashierShiftService,
        public PosProductLookupService $productLookupService,
        public DocumentNumberGenerator $numberGenerator,
    ) {}

    /**
     * Menahan keranjang belanja (Hold Bill) pada sesi shift aktif kasir.
     *
     * @param  array{
     *     label?: string|null,
     *     customer_id?: int|null,
     *     discount_amount?: float|int|string|null,
     *     notes?: string|null,
     *     items: array<int, array{product_id: int, product_unit_id?: int|null, qty: int, discount_amount?: float|int|string|null}>
     * }  $data
     */
    public function hold(User $actor, array $data): HeldTransaction
    {
        $activeShift = $this->cashierShiftService->getActiveShiftForUser($actor);

        if (! $activeShift instanceof CashierShift) {
            throw ValidationException::withMessages([
                'shift' => 'Anda harus memiliki sesi shift aktif untuk menahan transaksi.',
            ]);
        }

        return DB::transaction(function () use ($actor, $activeShift, $data): HeldTransaction {
            $holdCode = $this->numberGenerator->generatePrefixedSequence(
                modelClass: HeldTransaction::class,
                column: 'hold_code',
                prefix: 'HOLD',
                padLength: 4,
            );

            $payload = [
                'items' => array_values(array_map(fn (array $item): array => [
                    'product_id' => (int) $item['product_id'],
                    'product_unit_id' => isset($item['product_unit_id']) ? (int) $item['product_unit_id'] : null,
                    'qty' => (int) $item['qty'],
                    'discount_amount' => round(max(0.0, (float) ($item['discount_amount'] ?? 0)), 2),
                ], $data['items'])),
                'discount_amount' => round(max(0.0, (float) ($data['discount_amount'] ?? 0)), 2),
                'notes' => isset($data['notes']) ? trim((string) $data['notes']) : null,
            ];

            return HeldTransaction::create([
                'hold_code' => $holdCode,
                'label' => isset($data['label']) && trim((string) $data['label']) !== ''
                    ? trim((string) $data['label'])
                    : null,
                'user_id' => $actor->id,
                'cashier_shift_id' => $activeShift->id,
                'customer_id' => $data['customer_id'] ?? null,
                'payload' => $payload,
            ]);
        });
    }

    /**
     * Daftar Hold Bill pada shift aktif pengguna, diperkaya data produk terkini agar siap di-resume.
     *
     * @return array<int, array<string, mixed>>
     */
    public function list(User $actor): array
    {
        $activeShift = $this->cashierShiftService->getActiveShiftForUser($actor);
        if (! $activeShift instanceof CashierShift) {
            return [];
        }

        /** @var EloquentCollection<int, HeldTransaction> $heldRows */
        $heldRows = HeldTransaction::query()
            ->where('cashier_shift_id', $activeShift->id)
            ->with(['customer:id,name,phone'])
            ->latest('id')
            ->get();

        $allProductIds = [];
        foreach ($heldRows as $row) {
            $items = is_array($row->payload['items'] ?? null) ? $row->payload['items'] : [];
            foreach ($items as $item) {
                if (isset($item['product_id'])) {
                    $allProductIds[] = (int) $item['product_id'];
                }
            }
        }
        $allProductIds = array_values(array_unique($allProductIds));

        /** @var EloquentCollection<int, Product> $productsMap */
        $productsMap = ! empty($allProductIds)
            ? Product::query()
                ->whereIn('id', $allProductIds)
                ->with(['units' => fn ($q) => $q->where('is_active', true)->orderBy('conversion_factor')])
                ->get()
                ->keyBy('id')
            : new EloquentCollection;

        return $heldRows->map(function (HeldTransaction $held) use ($productsMap): array {
            $rawItems = is_array($held->payload['items'] ?? null) ? $held->payload['items'] : [];
            $enrichedItems = [];
            $estimatedTotal = 0.0;

            foreach ($rawItems as $item) {
                $pid = (int) ($item['product_id'] ?? 0);
                /** @var Product|null $product */
                $product = $productsMap->get($pid);
                if (! $product instanceof Product) {
                    continue;
                }

                $unitId = isset($item['product_unit_id']) ? (int) $item['product_unit_id'] : null;
                $qty = max(1, (int) ($item['qty'] ?? 1));
                $discount = round(max(0.0, (float) ($item['discount_amount'] ?? 0)), 2);

                /** @var ProductUnit|null $matchedUnit */
                $matchedUnit = $unitId !== null ? $product->units->firstWhere('id', $unitId) : null;
                $unitPrice = $matchedUnit instanceof ProductUnit
                    ? round((float) $matchedUnit->sell_price, 2)
                    : round((float) $product->sell_price, 2);

                $estimatedTotal += max(0.0, ($unitPrice * $qty) - $discount);

                $enrichedItems[] = [
                    'product' => $this->productLookupService->formatProductRow($product, $unitId),
                    'product_unit_id' => $matchedUnit instanceof ProductUnit ? $matchedUnit->id : null,
                    'qty' => $qty,
                    'discount_amount' => $discount,
                ];
            }

            return [
                'id' => $held->id,
                'hold_code' => $held->hold_code,
                'label' => $held->label,
                'customer_id' => $held->customer_id,
                'customer_name' => $held->customer?->name,
                'discount_amount' => round((float) ($held->payload['discount_amount'] ?? 0), 2),
                'notes' => $held->payload['notes'] ?? null,
                'items_count' => count($enrichedItems),
                'estimated_total' => round(max(0.0, $estimatedTotal - (float) ($held->payload['discount_amount'] ?? 0)), 2),
                'items' => $enrichedItems,
                'created_at' => $held->created_at?->format('d M Y H:i') ?? '-',
                'created_at_human' => $held->created_at?->diffForHumans() ?? '-',
            ];
        })->values()->all();
    }

    public function delete(User $actor, HeldTransaction $heldTransaction): void
    {
        $activeShift = $this->cashierShiftService->getActiveShiftForUser($actor);

        if (
            ! $actor->hasRoles([UserRoles::Admin, UserRoles::Supervisor])
            && ($activeShift === null || $heldTransaction->cashier_shift_id !== $activeShift->id)
        ) {
            throw ValidationException::withMessages([
                'held' => 'Anda tidak memiliki izin untuk menghapus transaksi tertahan ini.',
            ]);
        }

        $heldTransaction->delete();
    }
}
