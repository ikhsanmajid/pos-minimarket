<?php

namespace App\Models\Procurement;

use App\Enums\ActivityLogCategory;
use App\Enums\PurchaseReturnReason;
use App\Enums\PurchaseReturnSettlementType;
use App\Enums\PurchaseReturnStatus;
use App\Models\Finance\FinancialAccount;
use App\Models\Finance\FinancialTransaction;
use App\Models\Inventory\StockMovement;
use App\Models\Users\User;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Table;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\MorphMany;
use Illuminate\Support\Carbon;
use Spatie\Activitylog\Models\Concerns\LogsActivity;
use Spatie\Activitylog\Support\LogOptions;

/**
 * @property int $id
 * @property string $return_number
 * @property int $purchase_order_id
 * @property int $purchase_order_receipt_id
 * @property int $supplier_id
 * @property PurchaseReturnStatus $status
 * @property PurchaseReturnSettlementType $settlement_type
 * @property int|null $financial_account_id
 * @property string $total_return_amount
 * @property string $payable_deducted_amount
 * @property string $refunded_amount
 * @property string $credit_issued_amount
 * @property PurchaseReturnReason $reason
 * @property string|null $notes
 * @property int $created_by
 * @property int|null $approved_by
 * @property Carbon|null $completed_at
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Table('purchase_returns')]
#[Fillable([
    'return_number',
    'purchase_order_id',
    'purchase_order_receipt_id',
    'supplier_id',
    'status',
    'settlement_type',
    'financial_account_id',
    'total_return_amount',
    'payable_deducted_amount',
    'refunded_amount',
    'credit_issued_amount',
    'reason',
    'notes',
    'created_by',
    'approved_by',
    'completed_at',
])]
class PurchaseReturn extends Model
{
    use LogsActivity;

    /**
     * Logging dikelola secara kontekstual oleh PurchaseReturnService agar tidak ganda.
     *
     * @var array<int, string>
     */
    protected static array $recordEvents = [];

    protected $attributes = [
        'status' => 'draft',
        'total_return_amount' => 0,
        'payable_deducted_amount' => 0,
        'refunded_amount' => 0,
        'credit_issued_amount' => 0,
    ];

    protected function casts(): array
    {
        return [
            'status' => PurchaseReturnStatus::class,
            'settlement_type' => PurchaseReturnSettlementType::class,
            'reason' => PurchaseReturnReason::class,
            'total_return_amount' => 'decimal:2',
            'payable_deducted_amount' => 'decimal:2',
            'refunded_amount' => 'decimal:2',
            'credit_issued_amount' => 'decimal:2',
            'completed_at' => 'datetime',
        ];
    }

    public function getActivitylogOptions(): LogOptions
    {
        return LogOptions::defaults()
            ->useLogName(ActivityLogCategory::PurchaseOrder->value)
            ->setDescriptionForEvent(fn (string $eventName): string => match ($eventName) {
                'created' => "Nota Retur Barang {$this->return_number} berhasil dibuat.",
                'updated' => "Nota Retur Barang {$this->return_number} diperbarui.",
                'deleted' => "Nota Retur Barang {$this->return_number} dihapus.",
                default => "Nota Retur Barang {$this->return_number} ({$eventName}).",
            })
            ->logOnly([
                'return_number',
                'status',
                'settlement_type',
                'total_return_amount',
                'payable_deducted_amount',
                'refunded_amount',
                'credit_issued_amount',
                'reason',
                'notes',
                'approved_by',
                'completed_at',
            ])
            ->logOnlyDirty()
            ->dontLogEmptyChanges();
    }

    /** @return BelongsTo<PurchaseOrder, $this> */
    public function purchaseOrder(): BelongsTo
    {
        return $this->belongsTo(PurchaseOrder::class)->withTrashed();
    }

    /** @return BelongsTo<PurchaseOrderReceipt, $this> */
    public function receipt(): BelongsTo
    {
        return $this->belongsTo(PurchaseOrderReceipt::class, 'purchase_order_receipt_id');
    }

    /** @return BelongsTo<Supplier, $this> */
    public function supplier(): BelongsTo
    {
        return $this->belongsTo(Supplier::class)->withTrashed();
    }

    /** @return BelongsTo<FinancialAccount, $this> */
    public function financialAccount(): BelongsTo
    {
        return $this->belongsTo(FinancialAccount::class)->withTrashed();
    }

    /** @return BelongsTo<User, $this> */
    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by')->withTrashed();
    }

    /** @return BelongsTo<User, $this> */
    public function approver(): BelongsTo
    {
        return $this->belongsTo(User::class, 'approved_by')->withTrashed();
    }

    /** @return HasMany<PurchaseReturnItem, $this> */
    public function items(): HasMany
    {
        return $this->hasMany(PurchaseReturnItem::class);
    }

    /** @return MorphMany<StockMovement, $this> */
    public function stockMovements(): MorphMany
    {
        return $this->morphMany(StockMovement::class, 'reference');
    }

    /** @return MorphMany<FinancialTransaction, $this> */
    public function financialTransactions(): MorphMany
    {
        return $this->morphMany(FinancialTransaction::class, 'reference');
    }
}
