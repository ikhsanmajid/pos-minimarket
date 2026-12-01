<?php

namespace App\Http\Controllers\Pos;

use App\Http\Controllers\Controller;
use App\Http\Requests\Pos\HoldTransactionRequest;
use App\Models\Pos\HeldTransaction;
use App\Models\Pos\Transaction;
use App\Models\Users\User;
use App\Services\Pos\HeldCartService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;

class HeldCartController extends Controller
{
    public function __construct(public HeldCartService $heldCartService) {}

    public function index(Request $request): JsonResponse
    {
        Gate::authorize('create', Transaction::class);

        /** @var User $user */
        $user = $request->user();

        return response()->json([
            'heldTransactions' => $this->heldCartService->list($user),
        ]);
    }

    public function store(HoldTransactionRequest $request): JsonResponse|RedirectResponse
    {
        Gate::authorize('create', Transaction::class);

        /** @var User $user */
        $user = $request->user();

        /** @var array{
         *     label?: string|null,
         *     customer_id?: int|null,
         *     discount_amount?: float|int|string|null,
         *     notes?: string|null,
         *     items: array<int, array{product_id: int, product_unit_id?: int|null, qty: int, discount_amount?: float|int|string|null}>
         * } $validated */
        $validated = $request->validated();

        $held = $this->heldCartService->hold($user, $validated);

        if ($request->expectsJson() && ! $request->hasHeader('X-Inertia')) {
            return response()->json([
                'message' => "Transaksi berhasil ditahan ({$held->hold_code}).",
                'held' => $held,
                'heldTransactions' => $this->heldCartService->list($user),
            ], 201);
        }

        return back()->with('success', "Keranjang berhasil ditahan dengan kode {$held->hold_code}.");
    }

    public function destroy(Request $request, HeldTransaction $heldTransaction): JsonResponse|RedirectResponse
    {
        Gate::authorize('create', Transaction::class);

        /** @var User $user */
        $user = $request->user();
        $code = $heldTransaction->hold_code;

        $this->heldCartService->delete($user, $heldTransaction);

        if ($request->expectsJson() && ! $request->hasHeader('X-Inertia')) {
            return response()->json([
                'message' => "Transaksi tertahan {$code} dihapus.",
                'heldTransactions' => $this->heldCartService->list($user),
            ]);
        }

        return back()->with('success', "Transaksi tertahan {$code} berhasil dihapus.");
    }
}
