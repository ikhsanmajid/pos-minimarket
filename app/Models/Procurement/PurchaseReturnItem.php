<?php

namespace App\Models\Procurement;

use App\Models\Catalog\Product;
use App\Models\Catalog\ProductUnit;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Table;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Support\Carbon;

/**
 * @property int $id
 * @property int $purchase_return_id
 * @property int $purchase_order_receipt_item_id
 * @property int $product_id
 * @property int|null $product_unit_id
 * @property string $unit_name_snapshot
 * @property int $conversion_factor
 * @property int $qty
 * @property int $base_qty
 * @property string $unit_cost_snapshot
 * @property string $subtotal
 * @property string|null $item_notes
 * @property Carbon|null $created_at
 * @property Carbon|null $updated_at
 */
#[Table('purchase_return_items')]
#[Fillable([
    'purchase_return_id',
    'purchase_order_receipt_item_id',
    'product_id',
    'product_unit_id',
    'unit_name_snapshot',
    'conversion_factor',
    'qty',
    'base_qty',
    'unit_cost_snapshot',
    'subtotal',
    'item_notes',
])]
class PurchaseReturnItem extends Model
{
    protected $attributes = [
        'conversion_factor' => 1,
    ];

    protected function casts(): array
    {
        return [
            'conversion_factor' => 'integer',
            'qty' => 'integer',
            'base_qty' => 'integer',
            'unit_cost_snapshot' => 'decimal:2',
            'subtotal' => 'decimal:2',
        ];
    }

    /** @return BelongsTo<PurchaseReturn, $this> */
    public function purchaseReturn(): BelongsTo
    {
        return $this->belongsTo(PurchaseReturn::class);
    }

    /** @return BelongsTo<PurchaseOrderReceiptItem, $this> */
    public function receiptItem(): BelongsTo
    {
        return $this->belongsTo(PurchaseOrderReceiptItem::class, 'purchase_order_receipt_item_id');
    }

    /** @return BelongsTo<Product, $this> */
    public function product(): BelongsTo
    {
        return $this->belongsTo(Product::class)->withTrashed();
    }

    /** @return BelongsTo<ProductUnit, $this> */
    public function productUnit(): BelongsTo
    {
        return $this->belongsTo(ProductUnit::class);
    }
}
