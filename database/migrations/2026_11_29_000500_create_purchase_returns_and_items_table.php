<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('suppliers', function (Blueprint $table): void {
            $table->decimal('credit_balance', 15, 2)->default(0)->after('payment_term_days');
        });

        Schema::create('purchase_returns', function (Blueprint $table): void {
            $table->id();
            $table->string('return_number', 40)->unique();
            $table->foreignId('purchase_order_id')->constrained('purchase_orders');
            $table->foreignId('purchase_order_receipt_id')->constrained('purchase_order_receipts');
            $table->foreignId('supplier_id')->constrained('suppliers');
            $table->string('status', 30)->default('draft');
            $table->string('settlement_type', 30);
            $table->foreignId('financial_account_id')->nullable()->constrained('financial_accounts')->nullOnDelete();
            $table->decimal('total_return_amount', 15, 2)->default(0);
            $table->decimal('payable_deducted_amount', 15, 2)->default(0);
            $table->decimal('refunded_amount', 15, 2)->default(0);
            $table->decimal('credit_issued_amount', 15, 2)->default(0);
            $table->string('reason', 40);
            $table->text('notes')->nullable();
            $table->foreignId('created_by')->constrained('users');
            $table->foreignId('approved_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('completed_at')->nullable();
            $table->timestamps();

            $table->index(['supplier_id', 'status']);
            $table->index(['purchase_order_id', 'status']);
            $table->index(['created_at']);
        });

        Schema::create('purchase_return_items', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('purchase_return_id')->constrained('purchase_returns')->cascadeOnDelete();
            $table->foreignId('purchase_order_receipt_item_id')->constrained('purchase_order_receipt_items');
            $table->foreignId('product_id')->constrained('products');
            $table->foreignId('product_unit_id')->nullable()->constrained('product_units')->nullOnDelete();
            $table->string('unit_name_snapshot', 50);
            $table->unsignedInteger('conversion_factor')->default(1);
            $table->unsignedInteger('qty');
            $table->unsignedInteger('base_qty');
            $table->decimal('unit_cost_snapshot', 15, 2);
            $table->decimal('subtotal', 15, 2);
            $table->text('item_notes')->nullable();
            $table->timestamps();

            $table->index(['purchase_order_receipt_item_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('purchase_return_items');
        Schema::dropIfExists('purchase_returns');

        Schema::table('suppliers', function (Blueprint $table): void {
            $table->dropColumn('credit_balance');
        });
    }
};
