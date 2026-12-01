# Implementation Plan: Refactoring & Penerapan Single Responsibility Principle (SRP) pada `app/`

Dokumen ini merupakan cetak biru teknis (*implementation plan*) untuk merombak arsitektur backend di dalam direktori [`app/`](file:///d:/Project/php/pos-minimarket/app) agar mematuhi **Single Responsibility Principle (SRP)** secara konsisten: *setiap class dan modul hanya memiliki satu alasan bisnis/teknis untuk berubah*.

Seluruh rencana disusun agar **100% kompatibel** dengan stack dan aturan proyek saat ini (PHP 8.5, Laravel 13, Inertia v3, Laravel Wayfinder, Spatie Activitylog v5, Larastan Level 7, Laravel Pint, dan Pest v5) tanpa merusak kontrak prop frontend React atau skema database yang sedang berjalan.

---

## 1. Ringkasan Eksekutif & Kondisi Saat Ini (*Baseline Audit*)

Berdasarkan audit menyeluruh terhadap **177 file PHP** di dalam [`app/`](file:///d:/Project/php/pos-minimarket/app), logika bisnis transaksi atomik dan *pessimistic locking* sebenarnya sudah cukup kuat, namun mengalami akumulasi tanggung jawab (*God Services*, *Mega-Methods*, dan *Fat Controllers*):

| Sub-Direktori | Jumlah File | Temuan Utama Pelanggaran SRP | Tingkat Urgensi |
| --- | ---: | --- | --- |
| `app/Services/` (+ `Reports/`) | 25 file (15.336 baris) | 6 service teratas memakan **7.986 baris (52,1%)** dari total layer service. Metode tunggal mencapai 1.310 baris (`evaluateCart`) dan 988 baris (`checkout`). | **Kritis** |
| `app/Http/Controllers/` | 28 file | Query Eloquent kompleks, raw SQL `COUNT(*) FILTER`, dual-sorting berulang di ~20 controller, kalkulasi bisnis inline, upload file, DomPDF langsung, dan pemetaan array Inertia ratusan baris. | **Tinggi** |
| `app/Http/Requests/` & `Rules/` | 53 file | 13 pasang `Store*`/`Update*` menduplikasi 85-97% aturan & normalisasi; query N+1 di `after()`; nama rule `BarcodeExists` terbalik dari perilakunya. | **Sedang-Tinggi** |
| `app/Models/` | 39 file | Query SELECT & kalkulasi co-funding tersembunyi di `AppliedPromotion::booted()`; penomoran dokumen non-atomik di 8 `booted()`; duplikasi jadwal bitmask promo/voucher; boilerplate mati `LogsActivity`. | **Tinggi** |
| `app/Enums/` | 32 file | `ActivityLogCategory` mengimpor 26 Model Eloquent sebagai *polymorphic registry*; token warna Tailwind UI (`badgeVariant`) bercampur di domain enum; duplikasi `options()` di 13 enum. | **Sedang** |
| `app/Policies/` & `Middleware/` | 23 file | Campuran otorisasi RBAC dengan *state machine* bisnis (memicu query DB saat cek gate); query Eloquent shift aktif berulang di middleware. | **Sedang** |

### Prinsip Guardrail Refactoring (Kepatuhan `AGENTS.md` & `rules.md`)
1. **Tidak Membuat Base Folder Baru Tanpa Persetujuan:** Ekstraksi kelas ditempatkan pada sub-namespace dari direktori yang sudah ada (`app/Services/<Domain>/`, `app/Support/`, `app/Http/Controllers/<Domain>/`, `app/Http/Requests/Concerns/`, `app/Models/Concerns/`, `app/Enums/Concerns/`). Opsi pembuatan `app/Http/Resources/` atau `app/DTOs/` dicantumkan sebagai keputusan opsional yang memerlukan persetujuan terlebih dahulu.
2. **Kontrak Frontend & Wayfinder Tetap Stabil:** Bentuk JSON/props `Inertia::render()`, nama route, dan struktur tabel/log aktivitas (`rules.md` & `ACTIVITY_LOG_GUIDELINES.md`) dipertahankan identik selama refactoring internal berlangsung.
3. **Pendekatan *Facade / Strangler Fig*:** Service besar seperti `PosPricingService`, `PosTransactionService`, dan `FinanceService` dipertahankan sebagai *orchestrator tipis* pada tahap transisi sambil mendelegasikan tiap tanggung jawab ke kelas spesialis yang dapat diuji secara terisolasi di `tests/Unit/`.

---

## 2. Temuan Spesifik Pelanggaran SRP per Layer

### 2.1 Tanggung Jawab Lintas Modul (*Cross-Cutting Concerns*) yang Tersebar

1. **Tidak Ada Buku Besar Stok Terpusat (*Missing Inventory Ledger Service*):**
   Mutasi langsung `$product->stock` dan `StockMovement::create()` ditulis berulang di **7 service (8 lokasi)**:
   - [PosTransactionService.php](file:///d:/Project/php/pos-minimarket/app/Services/PosTransactionService.php#L756-L772) (`checkout`) & [PosTransactionService.php](file:///d:/Project/php/pos-minimarket/app/Services/PosTransactionService.php#L1224-L1263) (`void`)
   - [SalesReturnService.php](file:///d:/Project/php/pos-minimarket/app/Services/SalesReturnService.php#L255-L274)
   - [PurchaseReturnService.php](file:///d:/Project/php/pos-minimarket/app/Services/PurchaseReturnService.php#L423-L486)
   - [GoodsReceiptService.php](file:///d:/Project/php/pos-minimarket/app/Services/GoodsReceiptService.php#L149-L219)
   - [StockOpnameService.php](file:///d:/Project/php/pos-minimarket/app/Services/StockOpnameService.php#L358-L421)
   - [StockAdjustmentService.php](file:///d:/Project/php/pos-minimarket/app/Services/StockAdjustmentService.php#L357-L382)
   - [SupplierPromoClaimService.php](file:///d:/Project/php/pos-minimarket/app/Services/SupplierPromoClaimService.php#L161-L186)

2. **Penomoran Dokumen Sekuensial Terbelah Antara Service vs `Model::booted()`:**
   - **7 Service** men-generate kode di dalam transaksi (`INV-`, `HOLD-`, `RET-`, `NRB-`, `OPN-`, `ADJ-`, `MBR-`, `INC-/EXP-`). Khusus [CustomerService.php](file:///d:/Project/php/pos-minimarket/app/Services/CustomerService.php#L43-L64) menggunakan `do..while` tanpa `lockForUpdate()`.
   - **8 Model** men-generate nomor di dalam `static::creating()` tanpa *row locking* (rawan duplikasi saat request konkuren): [PurchaseOrder.php](file:///d:/Project/php/pos-minimarket/app/Models/PurchaseOrder.php#L84-L98), [PurchaseOrderReceipt.php](file:///d:/Project/php/pos-minimarket/app/Models/PurchaseOrderReceipt.php#L42-L55), [AccountPayable.php](file:///d:/Project/php/pos-minimarket/app/Models/AccountPayable.php#L51-L65), [PayablePayment.php](file:///d:/Project/php/pos-minimarket/app/Models/PayablePayment.php#L47-L60), [FinancialTransaction.php](file:///d:/Project/php/pos-minimarket/app/Models/FinancialTransaction.php#L60-L73), [FinancialAccount.php](file:///d:/Project/php/pos-minimarket/app/Models/FinancialAccount.php#L43-L56), [CashierShift.php](file:///d:/Project/php/pos-minimarket/app/Models/CashierShift.php#L104-L117), dan [Supplier.php](file:///d:/Project/php/pos-minimarket/app/Models/Supplier.php#L45-L53).

3. **Boilerplate & Inkonsistensi Pencatatan Audit Trail (`spatie/laravel-activitylog`):**
   - Lebih dari **550 baris** di 12 service dipakai merakit `activity(...)->performedOn(...)->withProperties(...)->log(...)` secara inline di tengah transaksi bisnis.
   - [CustomerService.php](file:///d:/Project/php/pos-minimarket/app/Services/CustomerService.php#L116-L121) menambal `causer` secara manual lewat query `activities()->latest()->first()?->update(...)`.
   - 8 model mematikan auto-event (`protected static array $recordEvents = []`, misalnya di [Transaction.php](file:///d:/Project/php/pos-minimarket/app/Models/Transaction.php#L81) dan [PurchaseReturn.php](file:///d:/Project/php/pos-minimarket/app/Models/PurchaseReturn.php#L68)), sehingga konfigurasi `getActivitylogOptions()` di model tersebut menjadi kode mati.
   - [ActivityLogCategory.php](file:///d:/Project/php/pos-minimarket/app/Enums/ActivityLogCategory.php#L5-L31) mengimpor 26 Model Eloquent langsung di dalam Enum (melanggar SRP & *Open/Closed Principle*).

4. **Duplikasi Dual-Sort, Operator `ilike` Non-Portabel, & Raw SQL Ringkasan:**
   - Sekitar **20 controller** menyalin ulang blok logika `table_sort`/`table_direction` + `sort`/`direction`.
   - Beberapa controller ([PurchaseOrderController.php](file:///d:/Project/php/pos-minimarket/app/Http/Controllers/PurchaseOrderController.php#L79), [ProductController.php](file:///d:/Project/php/pos-minimarket/app/Http/Controllers/ProductController.php#L76), [ActivityLogController.php](file:///d:/Project/php/pos-minimarket/app/Http/Controllers/ActivityLogController.php#L53)) dan [CustomerService.php](file:///d:/Project/php/pos-minimarket/app/Services/CustomerService.php#L256-L264) meng-hardcode sintaks PostgreSQL (`ilike` atau `COUNT(*) FILTER (WHERE ...)`), sementara file lain mengecek driver `pgsql` vs `sqlite`.

5. **Duplikasi Rumus Keuangan & Multi-UOM:**
   - Pengurangan `change_amount` pada pembayaran tunai split-payment diulang di **4 service**: [PosTransactionService.php](file:///d:/Project/php/pos-minimarket/app/Services/PosTransactionService.php#L1049-L1055), [CashierShiftService.php](file:///d:/Project/php/pos-minimarket/app/Services/CashierShiftService.php#L312-L323), [DashboardService.php](file:///d:/Project/php/pos-minimarket/app/Services/DashboardService.php#L284-L295), dan [SalesReportService.php](file:///d:/Project/php/pos-minimarket/app/Services/Reports/SalesReportService.php#L216-L227).
   - Ekspresi SQL HPP (*COGS fallback*) diulang di [DashboardService.php](file:///d:/Project/php/pos-minimarket/app/Services/DashboardService.php#L230) dan [ProfitLossReportService.php](file:///d:/Project/php/pos-minimarket/app/Services/Reports/ProfitLossReportService.php#L437-L445).
   - Resolusi konversi satuan `(Product, ?product_unit_id)` dan pencarian barcode bertingkat (`ProductUnit` lalu `Product`) diulang di 5 service.

---

### 2.2 Audit Layer `app/Services/` (Dekomposisi *God Services*)

#### 1. [PosPricingService.php](file:///d:/Project/php/pos-minimarket/app/Services/PosPricingService.php#L22-L2224) (2.224 baris - **10 Alasan Berubah**)
Metode `evaluateCart()` ([L54-L1364](file:///d:/Project/php/pos-minimarket/app/Services/PosPricingService.php#L54-L1364)) memiliki **14 parameter posisi** dan menggabungkan 10 tanggung jawab berbeda dalam satu metode 1.310 baris:
1. Query database langsung untuk hidrasi `Customer`, `Product`, `ProductUnit`, `PurchaseOrderReceiptItem` (*near-expiry*), `Promotion`, dan `PromotionDailyUsage` ([L119-L317](file:///d:/Project/php/pos-minimarket/app/Services/PosPricingService.php#L119-L317)).
2. Resolusi harga dasar, satuan konversi, dan harga khusus member ([L318-L392](file:///d:/Project/php/pos-minimarket/app/Services/PosPricingService.php#L318-L392)).
3. Evaluasi harga grosir bertingkat / *wholesale tier* ([L1400-L1435](file:///d:/Project/php/pos-minimarket/app/Services/PosPricingService.php#L1400-L1435)).
4. Mesin promo level item 6 rumus + *exclusive group* ([L1446-L1651](file:///d:/Project/php/pos-minimarket/app/Services/PosPricingService.php#L1446-L1651), [L2020-L2203](file:///d:/Project/php/pos-minimarket/app/Services/PosPricingService.php#L2020-L2203)).
5. Mesin promo multi-baris `Bundle` & `MixMatch` ([L1662-L1999](file:///d:/Project/php/pos-minimarket/app/Services/PosPricingService.php#L1662-L1999)).
6. Mesin promo level transaksi (`MinSpend`, `Birthday`, `FirstPurchase`, penawaran & seleksi `TebusMurah`, `GiftWithPurchase`, `Cashback`) ([L577-L975](file:///d:/Project/php/pos-minimarket/app/Services/PosPricingService.php#L577-L975)).
7. Orkestrasi multi-voucher & alokasi proporsional ke baris barang ([L977-L1085](file:///d:/Project/php/pos-minimarket/app/Services/PosPricingService.php#L977-L1085)).
8. Mesin promo metode pembayaran & pencocokan regex BIN kartu pada *split payment* ([L1104-L1229](file:///d:/Project/php/pos-minimarket/app/Services/PosPricingService.php#L1104-L1229)).
9. Kalkulator PPN per item (*Exclusive / Inclusive / Exempt*) + pembulatan tunai ([L1231-L1286](file:///d:/Project/php/pos-minimarket/app/Services/PosPricingService.php#L1231-L1286)).
10. Perencanaan konsumsi kuota harian & perakitan payload array UI ([L95-L187](file:///d:/Project/php/pos-minimarket/app/Services/PosPricingService.php#L95-L187), [L1303-L1393](file:///d:/Project/php/pos-minimarket/app/Services/PosPricingService.php#L1303-L1393)).

#### 2. [PosTransactionService.php](file:///d:/Project/php/pos-minimarket/app/Services/PosTransactionService.php#L31-L1596) (1.596 baris - **7 Dependensi, 9 Alasan Berubah**)
- Menyuntikkan 7 service sekaligus (termasuk `$storeSettingService` di [L41](file:///d:/Project/php/pos-minimarket/app/Services/PosTransactionService.php#L41) yang **tidak pernah dipanggil**).
- Menyimpan metode mati/duplikat `applyRounding()` ([L127-L146](file:///d:/Project/php/pos-minimarket/app/Services/PosTransactionService.php#L127-L146)) yang menduplikasi `PricingMath::applyCashRounding()`.
- Mencampur pencarian katalog kasir (`lookupProducts` [L65-L120](file:///d:/Project/php/pos-minimarket/app/Services/PosTransactionService.php#L65-L120)), orkestrasi `checkout()` 988 baris ([L162-L1149](file:///d:/Project/php/pos-minimarket/app/Services/PosTransactionService.php#L162-L1149)), konsumsi atomik kuota harian promo (`consumeDailyUsage` [L1514-L1565](file:///d:/Project/php/pos-minimarket/app/Services/PosTransactionService.php#L1514-L1565)), perakitan snapshot JSON `AppliedPromotion` sepanjang 265 baris ([L718-L1035](file:///d:/Project/php/pos-minimarket/app/Services/PosTransactionService.php#L718-L1035)), alur `void()` ([L1156-L1318](file:///d:/Project/php/pos-minimarket/app/Services/PosTransactionService.php#L1156-L1318)), dan siklus keranjang tunda `HeldTransaction` (`hold`, `listHeld`, `deleteHeld` [L1331-L1471](file:///d:/Project/php/pos-minimarket/app/Services/PosTransactionService.php#L1331-L1471)).

#### 3. [FinanceService.php](file:///d:/Project/php/pos-minimarket/app/Services/FinanceService.php#L29-L1415) (1.415 baris - **6 Alasan Berubah**)
Menggabungkan seluruh domain keuangan dalam satu kelas:
1. Siklus Hutang Dagang / *Accounts Payable* (`syncPayableForPurchaseOrder`, `voidPayableForPurchaseOrder`, `recordPayablePayment`, `deductPayableForPurchaseReturn`).
2. Master CRUD Akun Keuangan (`createAccount`, `updateAccount`, `deleteAccount`).
3. Master CRUD Kategori Keuangan & ringkasan KPI (`createCategory`, `updateCategory`, `deleteCategory`, `getCategorySummary`) + pemanggilan `FinancialCategory::firstOrCreate` yang tersebar 9 kali.
4. Pencatatan kas masuk/keluar manual (`recordManualTransaction` [L594-L716](file:///d:/Project/php/pos-minimarket/app/Services/FinanceService.php#L594-L716)) yang menulis ulang logika mutasi saldo alih-alih memakai `postFinancialMutation()`.
5. Jembatan jurnal otomatis lintas modul (`syncShiftCashMovement`, `syncShiftClosing`, `recordPosSalePayment`, `recordPosVoidReversal`, `recordSalesReturnRefund`, `recordPurchaseReturnRefund`) dengan kode akun hardcoded `'KAS-001'` / `'KAS-002'` ([L822](file:///d:/Project/php/pos-minimarket/app/Services/FinanceService.php#L822), [L1305](file:///d:/Project/php/pos-minimarket/app/Services/FinanceService.php#L1305)).
6. Mesin mutasi saldo atomik inti (`postFinancialMutation` [L1358-L1401](file:///d:/Project/php/pos-minimarket/app/Services/FinanceService.php#L1358-L1401)).

#### 4. Service Lain yang Melanggar SRP
- **[VoucherService.php](file:///d:/Project/php/pos-minimarket/app/Services/VoucherService.php#L27-L1036) (1.036 baris):** Mencampur algoritma kode & checksum ([L46-L147](file:///d:/Project/php/pos-minimarket/app/Services/VoucherService.php#L46-L147)), *rate-limiter* anti brute-force ([L152-L180](file:///d:/Project/php/pos-minimarket/app/Services/VoucherService.php#L152-L180)), CRUD admin & bulk generator ([L192-L303](file:///d:/Project/php/pos-minimarket/app/Services/VoucherService.php#L192-L303)), evaluator kelayakan keranjang 349 baris ([L330-L678](file:///d:/Project/php/pos-minimarket/app/Services/VoucherService.php#L330-L678)), dan state machine reservasi/redemption ([L683-L848](file:///d:/Project/php/pos-minimarket/app/Services/VoucherService.php#L683-L848)).
- **[PurchaseOrderService.php](file:///d:/Project/php/pos-minimarket/app/Services/PurchaseOrderService.php#L18-L866) (866 baris):** Mencampur kalkulator pajak/diskon PO, CRUD + diffing item penerimaan parsial ([L185-L416](file:///d:/Project/php/pos-minimarket/app/Services/PurchaseOrderService.php#L185-L416)), workflow persetujuan berjenjang, dan penutupan paksa sisa PO (`closeRemaining` [L626-L708](file:///d:/Project/php/pos-minimarket/app/Services/PurchaseOrderService.php#L626-L708)).
- **[DashboardService.php](file:///d:/Project/php/pos-minimarket/app/Services/DashboardService.php#L29-L849) (849 baris):** Menerima `Illuminate\Http\Request` langsung di `resolvePeriod()` ([L45-L99](file:///d:/Project/php/pos-minimarket/app/Services/DashboardService.php#L45-L99)) dan menggabungkan kueri dashboard untuk **4 role berbeda** (Admin, Supervisor, Gudang, Kasir) dalam satu kelas.
- **[SalesReturnService.php](file:///d:/Project/php/pos-minimarket/app/Services/SalesReturnService.php#L25-L660) (660 baris):** Menyimpan mesin *clawback* voucher ([L348-L451](file:///d:/Project/php/pos-minimarket/app/Services/SalesReturnService.php#L348-L451)) dan mesin *clawback* promosi ([L460-L643](file:///d:/Project/php/pos-minimarket/app/Services/SalesReturnService.php#L460-L643)) langsung di dalam service transaksi retur.
- **[PurchaseReturnService.php](file:///d:/Project/php/pos-minimarket/app/Services/PurchaseReturnService.php#L25-L630) (630 baris) & [SupplierPromoClaimService.php](file:///d:/Project/php/pos-minimarket/app/Services/SupplierPromoClaimService.php#L26-L282) (282 baris):** Memutasi langsung `Supplier::$credit_balance` ([PurchaseReturnService.php#L511-L541](file:///d:/Project/php/pos-minimarket/app/Services/PurchaseReturnService.php#L511-L541)) dan `AccountPayable` ([SupplierPromoClaimService.php#L107-L150](file:///d:/Project/php/pos-minimarket/app/Services/SupplierPromoClaimService.php#L107-L150)) melewati batas domain `FinanceService`.
- **[LoyaltyService.php](file:///d:/Project/php/pos-minimarket/app/Services/LoyaltyService.php#L22-L660) (660 baris):** Mencampur aturan harga member katalog (`resolveMemberPrice` [L76-L117](file:///d:/Project/php/pos-minimarket/app/Services/LoyaltyService.php#L76-L117)) & kualifikasi hari ulang tahun/pembelian pertama dengan buku besar poin FIFO (`CustomerPointLedger`).
- **[GoodsReceiptService.php](file:///d:/Project/php/pos-minimarket/app/Services/GoodsReceiptService.php#L19-L288) (288 baris):** Menggabungkan validasi penerimaan LPB, rumus HPP rata-rata tertimbang bergerak (*Moving Weighted Average* [L152-L170](file:///d:/Project/php/pos-minimarket/app/Services/GoodsReceiptService.php#L152-L170)), mutasi stok, dan sinkronisasi hutang PO dalam satu metode 247 baris.
- **Layer `Services/Reports/`:** [ReportPeriodResolver.php](file:///d:/Project/php/pos-minimarket/app/Services/Reports/ReportPeriodResolver.php#L84-L105) menampung fungsi sanitasi CSV (`sanitizeCsvCell`); [ReportExportService.php](file:///d:/Project/php/pos-minimarket/app/Services/Reports/ReportExportService.php#L103-L209) meng-hardcode kolom CSV dari 4 laporan berbeda; [FinanceReportService.php](file:///d:/Project/php/pos-minimarket/app/Services/Reports/FinanceReportService.php#L359-L495) membundel laporan klaim promo supplier sepanjang 137 baris; dan 3 report service memanggil helper global `request()` saat membuat `LengthAwarePaginator`.

---

### 2.3 Audit Layer HTTP (`Controllers`, `Requests`, `Middleware`)

1. **Multi-Resource & *Fat Controllers*:**
   - **[PurchaseOrderController.php](file:///d:/Project/php/pos-minimarket/app/Http/Controllers/PurchaseOrderController.php#L35-L720) (720 baris, 17 aksi):** Mengurus CRUD PO, 6 aksi workflow persetujuan, penerimaan barang (`receive`), pencatatan pembayaran hutang (`recordPayment` yang menduplikasi `AccountPayableController`), 2 generator PDF (`downloadPdf`, `downloadReceiptPdf`), serialisasi detail 175 baris ([L306-L481](file:///d:/Project/php/pos-minimarket/app/Http/Controllers/PurchaseOrderController.php#L306-L481)), serta `getProductOptions()` ([L688-L719](file:///d:/Project/php/pos-minimarket/app/Http/Controllers/PurchaseOrderController.php#L688-L719)) yang memuat seluruh tabel produk tanpa `limit()`.
   - **[PosController.php](file:///d:/Project/php/pos-minimarket/app/Http/Controllers/PosController.php#L35-L701) (701 baris, 10 aksi + 1 static presenter):**
     - `checkProductPromo()` ([L150-L258](file:///d:/Project/php/pos-minimarket/app/Http/Controllers/PosController.php#L150-L258)) menjalankan logika pencocokan promo langsung di controller (bahkan memiliki bug laten di [L232-L233](file:///d:/Project/php/pos-minimarket/app/Http/Controllers/PosController.php#L232-L233) yang membaca `$promo->start_date`/`end_date` padahal nama kolomnya `starts_at`/`ends_at`).
     - `validateVoucher()` & `reserveVoucher()` ([L321-L468](file:///d:/Project/php/pos-minimarket/app/Http/Controllers/PosController.php#L321-L468)) menduplikasi pengecekan rate-limit dan orkestrasi reservasi voucher di controller.
     - `formatReceiptPayload()` ([L581-L700](file:///d:/Project/php/pos-minimarket/app/Http/Controllers/PosController.php#L581-L700)) didefinisikan sebagai metode `public static` di `PosController` dan dipanggil silang oleh [TransactionController.php](file:///d:/Project/php/pos-minimarket/app/Http/Controllers/TransactionController.php#L322).
   - **[ProductController.php](file:///d:/Project/php/pos-minimarket/app/Http/Controllers/ProductController.php#L26-L617) (617 baris):** Menangani upload file gambar langsung di `store()`/`update()` ([L209](file:///d:/Project/php/pos-minimarket/app/Http/Controllers/ProductController.php#L209), [L517](file:///d:/Project/php/pos-minimarket/app/Http/Controllers/ProductController.php#L517)) tanpa menghapus gambar lama saat diganti, serta menanam 190+ baris query `StockMovement` dan raw JSON SQL `Activity` di dalam `show()` ([L281-L471](file:///d:/Project/php/pos-minimarket/app/Http/Controllers/ProductController.php#L281-L471)).
   - **[CashierShiftController.php](file:///d:/Project/php/pos-minimarket/app/Http/Controllers/CashierShiftController.php#L24-L538) (538 baris) & [StockOpnameController.php](file:///d:/Project/php/pos-minimarket/app/Http/Controllers/StockOpnameController.php#L25-L335) (335 baris):** Menjalankan aturan penyembunyian data bisnis (*blind closing* kas kasir & *blind count* stok sistem) secara manual di tengah pemetaan array controller.
   - **[ActivityLogController.php](file:///d:/Project/php/pos-minimarket/app/Http/Controllers/ActivityLogController.php#L143-L167) (273 baris):** Menjalankan query `Activity::query()->count()` di dalam loop `ActivityLogCategory::cases()` (N+1 query setiap buka halaman) dan menyimpan parser deskripsi log 53 baris di controller.
   - **[VoucherController.php](file:///d:/Project/php/pos-minimarket/app/Http/Controllers/VoucherController.php#L126-L140) & [PromotionController.php](file:///d:/Project/php/pos-minimarket/app/Http/Controllers/PromotionController.php#L193-L205):** Memuat seluruh produk di database tanpa batas (`Product::query()->get()`) ke memori PHP saat membuka halaman daftar.
   - **[SupplierPromoClaimController.php](file:///d:/Project/php/pos-minimarket/app/Http/Controllers/SupplierPromoClaimController.php#L253-L265):** Menggunakan `$request->validate(...)` inline dengan 11 aturan kondisional alih-alih `FormRequest`.

2. **Duplikasi & Bug di `app/Http/Requests/` dan `app/Rules/`:**
   - [StorePromotionRequest.php](file:///d:/Project/php/pos-minimarket/app/Http/Requests/StorePromotionRequest.php#L23-L209) dan [UpdatePromotionRequest.php](file:///d:/Project/php/pos-minimarket/app/Http/Requests/UpdatePromotionRequest.php#L29-L215) **97% identik**.
   - [StoreProductRequest.php](file:///d:/Project/php/pos-minimarket/app/Http/Requests/StoreProductRequest.php#L137) dan [UpdateProductRequest.php](file:///d:/Project/php/pos-minimarket/app/Http/Requests/UpdateProductRequest.php#L161-L168) mengeksekusi **2 query SQL per baris satuan di dalam loop `foreach`** pada `after()` tanpa pengecekan error awal.
   - [CheckoutPosRequest.php](file:///d:/Project/php/pos-minimarket/app/Http/Requests/CheckoutPosRequest.php#L43) memakai `'min:0'` pada `payments.*.amount`, tidak sinkron dengan pesan `'payments.*.amount.gt'` di [L65](file:///d:/Project/php/pos-minimarket/app/Http/Requests/CheckoutPosRequest.php#L65).
   - [BarcodeExists.php](file:///d:/Project/php/pos-minimarket/app/Rules/BarcodeExists.php#L10-L25) memiliki nama terbalik (gagal jika barcode *sudah ada*) dan tidak memeriksa `product_units.barcode`; [CategoryExists.php](file:///d:/Project/php/pos-minimarket/app/Rules/CategoryExists.php#L10-L25) menduplikasi `Rule::exists('categories', 'id')`.

3. **Middleware (`app/Http/Middleware/`):**
   - [EnsureHasOpenShift.php](file:///d:/Project/php/pos-minimarket/app/Http/Middleware/EnsureHasOpenShift.php#L26-L28) dan [HandleInertiaRequests.php](file:///d:/Project/php/pos-minimarket/app/Http/Middleware/HandleInertiaRequests.php#L56-L60) menulis ulang query `CashierShift` bukannya memakai `CashierShiftService::getActiveShiftForUser()`.
   - [HandleInertiaRequests.php](file:///d:/Project/php/pos-minimarket/app/Http/Middleware/HandleInertiaRequests.php#L42-L49) memanggil `app(StoreSettingService::class)`, menyisakan komentar `// dd(...)`, dan men-serialisasi objek penuh `User` tanpa seleksi atribut eksplisit.

---

### 2.4 Audit Layer Domain (`Models`, `Enums`, `Policies`, `Routes`)

- **Efek Samping & Query di `AppliedPromotion::booted()`:** [AppliedPromotion.php](file:///d:/Project/php/pos-minimarket/app/Models/AppliedPromotion.php#L54-L112) menjalankan query `Promotion::find()` dan `Voucher::find()` di dalam event `creating` serta menghitung pembagian diskon toko vs supplier (memicu N+1 query saat checkout banyak baris promo).
- **Duplikasi Evaluator Jadwal di Model:** [Promotion.php](file:///d:/Project/php/pos-minimarket/app/Models/Promotion.php#L221-L260) (`isWithinSchedule`) dan [Voucher.php](file:///d:/Project/php/pos-minimarket/app/Models/Voucher.php#L220-L255) (`isWithinAllowedDayAndHours`) menyalin logika bitmask 7 hari dan jam lintas tengah malam (`22:00-02:00`), serta menduplikasi `computedStatus()` dan `remainingQuota()`. Juga kedua model melewatkan `supplier_id`, `store_share_percent`, dan `supplier_share_percent` pada `logOnly()`.
- **Campuran RBAC & State Machine di Policy:** [PurchaseOrderPolicy.php](file:///d:/Project/php/pos-minimarket/app/Policies/PurchaseOrderPolicy.php#L52-L163) memanggil `$po->hasAnyReceipts()` / `$po->hasAnyPayments()` di dalam policy (menjalankan query SQL saat otorisasi dan menghasilkan pesan 403 generik alih-alih alasan bisnis spesifik), sementara [StockOpnamePolicy.php](file:///d:/Project/php/pos-minimarket/app/Policies/StockOpnamePolicy.php#L41-L64) hanya memeriksa role. [ProductPolicy.php](file:///d:/Project/php/pos-minimarket/app/Policies/ProductPolicy.php#L38-L46) menduplikasi `create` dan `insertProduk`.
- **Closure Route Storage:** [routes/web.php](file:///d:/Project/php/pos-minimarket/routes/web.php#L260-L266) menaruh closure langsung di file route tanpa validasi `realpath()` terhadap batas direktori `storage/app/public`.

---

## 3. Arsitektur Target & Struktur Direktori

### 3.1 Alur Dependensi Satu Arah (*Unidirectional Dependency Flow*)

```mermaid
flowchart LR
    Req["HTTP Request"] --> FR["FormRequest (Input Shape & Authz)"]
    FR --> Ctrl["Thin Controller (HTTP Coordination)"]
    Ctrl --> Orch["Application / Workflow Service"]
    Ctrl --> ReadQ["Read Query & Presenter (Inertia Payload)"]
    Orch --> Calc["Pure Domain Calculators & Support"]
    Orch --> Ledger["Atomic Ledger Services (Stock / Finance / Points)"]
    Ledger --> Model["Clean Eloquent Models (Persistence & Scopes)"]
    ReadQ --> Model
```

### 3.2 Struktur Direktori Target di Dalam `app/`

Sesuai pedoman `AGENTS.md` (*tidak membuat folder dasar baru di luar struktur yang sudah ada*), modularisasi dilakukan dengan mengelompokkan sub-namespace berdasarkan *Bounded Context* di bawah `app/Services/`, `app/Support/`, `app/Http/`, `app/Models/Concerns/`, dan `app/Enums/Concerns/`:

```text
app/
├── Enums/
│   ├── Concerns/
│   │   └── HasEnumOptions.php              # Menggantikan 13 duplikasi static options()
│   └── ... (32 Enum murni domain, tanpa import Eloquent Model)
├── Http/
│   ├── Controllers/
│   │   ├── Pos/                            # PosTerminalController, PosVoucherController, HeldCartController
│   │   ├── Procurement/                    # PurchaseOrderController, GoodsReceiptController
│   │   ├── Reports/                        # SalesReportController, ProfitLossReportController, StockValuationReportController, FinanceAgingReportController
│   │   └── StorageFileController.php       # Menggantikan closure /storage/{path} dengan proteksi realpath
│   ├── Middleware/
│   ├── Resources/                          # Standar Laravel (php artisan make:resource) untuk Inertia & Struk
│   │   ├── TransactionReceiptResource.php
│   │   ├── ActivityHistoryResource.php
│   │   └── ...
│   └── Requests/
│       ├── Concerns/                       # Shared rules & normalizer untuk Store*/Update* pairs
│       └── SettleSupplierPromoClaimRequest.php
├── Models/
│   ├── Concerns/
│   │   └── ConfiguresStandardActivityLog.php
│   └── ... (39 Model bersih tanpa SELECT/kalkulasi di booted())
├── Policies/
│   └── SupplierPromoClaimPolicy.php
├── Rules/
│   └── UniqueProductBarcodeRule.php        # Menggantikan BarcodeExists (cek products + product_units)
├── Services/
│   ├── Audit/
│   │   ├── ActivityLogger.php              # Pencatat audit trail domain terstandar
│   │   └── ActivitySubjectRegistry.php     # Pemetaan subject_type keluar dari ActivityLogCategory Enum
│   ├── Catalog/
│   │   ├── ProductCatalogService.php       # CRUD produk, penyimpanan/hapus gambar, & sync satuan (evolusi ProductUnitService)
│   │   ├── ProductUnitResolver.php         # Resolusi satuan konversi & lookup barcode terpusat
│   │   └── PosProductLookupService.php     # Pencarian cepat kasir & pengecekan promo produk aktif
│   ├── Dashboard/
│   │   ├── AdminDashboardService.php
│   │   ├── SupervisorDashboardService.php
│   │   ├── WarehouseDashboardService.php
│   │   └── CashierDashboardService.php
│   ├── Documents/
│   │   └── DocumentPdfService.php          # Render DomPDF terpusat (PO, LPB, NRB, Stock Opname, Laporan)
│   ├── Finance/
│   │   ├── FinancialLedgerService.php      # Satu-satunya pintu mutasi saldo FinancialAccount & FinancialTransaction
│   │   ├── AccountPayableService.php       # Siklus AP PO, cicilan, potong NRB, potong klaim promo
│   │   ├── SupplierCreditService.php       # Mutasi saldo kredit supplier terpusat
│   │   ├── FinancialAccountService.php     # CRUD & resolusi akun kas/bank default tanpa hardcode KAS-001
│   │   ├── FinancialCategoryService.php    # CRUD kategori & resolusi kategori sistem
│   │   └── AutomatedJournalBridgeService.php # Posting otomatis POS, Void, Shift, & Retur
│   ├── Inventory/
│   │   ├── InventoryLedgerService.php      # Satu-satunya pintu mutasi Product::$stock & StockMovement
│   │   ├── WeightedAverageCostCalculator.php # Rumus HPP rata-rata bergerak murni
│   │   ├── StockAdjustmentService.php
│   │   └── StockOpnameService.php
│   ├── Loyalty/
│   │   ├── MemberPriceResolver.php         # Resolusi harga tier member & kualifikasi ultah/pembelian pertama
│   │   ├── LoyaltyValuationCalculator.php  # Rumus konversi earn/redeem poin murni
│   │   └── PointLedgerService.php          # Buku besar poin FIFO, kadaluarsa, & pembalikan void/retur
│   ├── Pos/
│   │   ├── CheckoutService.php             # Orkestrasi transaksi penjualan
│   │   ├── VoidTransactionService.php      # Pembatalan transaksi & pembalikan lintas domain
│   │   ├── HeldCartService.php             # Parkir/ambil/hapus keranjang tunda
│   │   ├── PromotionQuotaService.php       # Konsumsi & pengembalian atomik kuota promo harian/total
│   │   ├── AppliedPromotionRecorder.php    # Perakitan baris & co-funding AppliedPromotion
│   │   ├── SalesReturnService.php          # Orkestrasi retur penjualan
│   │   └── ReturnClawbackCalculator.php    # Kalkulasi clawback promo & voucher pada retur parsial
│   ├── Pricing/
│   │   ├── CartPricingContext.php          # Objek konteks pengganti 14 parameter posisi evaluateCart()
│   │   ├── CartContextHydrator.php         # Batch query produk, member, promo aktif, & kuota harian
│   │   ├── PosPricingPipeline.php          # Orkestrator 12 tahap kalkulasi keranjang
│   │   └── Stages/                         # BaseLineStage, WholesaleAndItemPromoStage, BundleMixMatchStage,
│   │                                       # TransactionPromoStage, VoucherStage, PaymentPromoStage, TaxAndRoundingStage
│   ├── Procurement/
│   │   ├── PurchaseOrderCalculator.php     # Kalkulasi diskon/DPP/pajak PO murni
│   │   ├── PurchaseOrderCrudService.php    # Create/Update/Delete & diffing item parsial
│   │   ├── PurchaseOrderWorkflowService.php # Submit/Approve/Reject/Revise/CloseRemaining/Cancel
│   │   ├── GoodsReceiptService.php         # Penerimaan barang LPB
│   │   └── PurchaseReturnService.php       # Retur pembelian NRB
│   ├── Shifts/
│   │   ├── CashierShiftService.php         # Buka/tutup shift & mutasi kas laci
│   │   └── ShiftReconciliationCalculator.php # Kalkulasi kas diharapkan, denominasi, & selisih
│   ├── Vouchers/
│   │   ├── VoucherCodeGenerator.php        # Generator kode & verifikasi checksum
│   │   ├── VoucherRateLimiter.php          # Proteksi brute-force kode voucher
│   │   ├── VoucherCatalogService.php       # CRUD master voucher & bulk provisioning
│   │   ├── VoucherCartEvaluator.php        # Validasi 11 langkah & hitung diskon
│   │   └── VoucherRedemptionService.php    # Reserve, release, redeem, & refund
│   └── Reports/
│       ├── CsvStreamExporter.php           # Transport streaming CSV + sanitasi formula injection
│       ├── SupplierPromoClaimReportService.php # Dipisah dari FinanceReportService
│       └── ... (Sales, ProfitLoss, Stock, Finance Aging)
└── Support/
    ├── PricingMath.php                     # (Sudah bersih - dipertahankan)
    ├── DocumentNumberGenerator.php         # Generator nomor dokumen atomik lintas modul
    ├── ScheduleWindowEvaluator.php         # Evaluasi bitmask hari & jam operasional (termasuk lintas malam)
    ├── CoFundingSplitCalculator.php        # Hitung porsi beban diskon toko vs supplier
    ├── SplitPaymentCashHelper.php          # Hitung kas bersih setelah kembalian pada split payment
    └── Query/
        └── TableQueryBuilder.php           # Helper dual-sort (table_sort + sort) & pencarian LIKE/ILIKE lintas DB
```

> [!IMPORTANT]
> Untuk menjaga kompatibilitas ke belakang selama migrasi bertahap, kelas lama seperti `App\Services\PosPricingService`, `App\Services\PosTransactionService`, dan `App\Services\FinanceService` dapat dipertahankan sementara sebagai *thin facade* yang mendelegasikan panggilan ke sub-service baru hingga seluruh controller dan test diperbarui.

---

## 4. Rencana Eksekusi Bertahap (*Phased Implementation Roadmap*)

Urutan fase dirancang dari komponen murni tanpa dependensi (*leaf nodes*) menuju *God Services* dan *Controllers* sehingga test suite selalu lulus di setiap langkah.

### Fase 0: Jaring Pengaman (*Safety Net*) & Unit Test Dasar
**Tujuan:** Menutup celah test sebelum mengubah struktur kelas.
1. Tambahkan unit test cepat di `tests/Unit/` (saat ini masih kosong) untuk kelas murni yang sudah ada seperti [PricingMath.php](file:///d:/Project/php/pos-minimarket/app/Support/PricingMath.php#L7-L158).
2. Tambahkan feature test baseline untuk alur yang belum teruji: penyelesaian klaim promo supplier ([SupplierPromoClaimController.php](file:///d:/Project/php/pos-minimarket/app/Http/Controllers/SupplierPromoClaimController.php#L246-L274)), CRUD Supplier, CRUD Kategori, dan CRUD Pengguna.
3. Pastikan baseline `composer test` (Pint + PHPStan Level 7 + 117 Pest tests) berstatus hijau 100%.

---

### Fase 1: Ekstraksi Infrastruktur Lintas Modul di `app/Support/` & Shared Services
**Tujuan:** Menghilangkan duplikasi mekanisme dasar sebelum memecah domain besar.
1. **`App\Support\ScheduleWindowEvaluator`:** Satukan logika evaluasi bitmask 7 hari dan rentang jam normal/lintas tengah malam dari [Promotion.php](file:///d:/Project/php/pos-minimarket/app/Models/Promotion.php#L221-L260) dan [Voucher.php](file:///d:/Project/php/pos-minimarket/app/Models/Voucher.php#L220-L255), lengkap dengan unit test zona waktu `Asia/Jakarta`.
2. **`App\Support\CoFundingSplitCalculator`:** Satukan rumus pembagian porsi diskon toko vs supplier dari [PromotionService.php](file:///d:/Project/php/pos-minimarket/app/Services/PromotionService.php#L143-L162), [VoucherService.php](file:///d:/Project/php/pos-minimarket/app/Services/VoucherService.php#L984-L998), dan [AppliedPromotion.php](file:///d:/Project/php/pos-minimarket/app/Models/AppliedPromotion.php#L65-L108) dengan pembulatan `PricingMath`.
3. **`App\Support\SplitPaymentCashHelper`:** Satukan perhitungan kas bersih setelah dikurangi `change_amount` yang saat ini terduplikasi di 4 service (POS, Shift, Dashboard, Sales Report).
4. **`App\Support\DocumentNumberGenerator`:** Buat layanan penomoran sekuensial atomik (`lockForUpdate()` di dalam transaksi) untuk menggantikan 7 generator di service dan 8 generator di `Model::booted()`.
5. **`App\Support\Query\TableQueryBuilder`:** Buat pembungkus query standar yang menangani:
   - Prioritas dual-sort (`table_sort` ke-1, `sort` toolbar ke-2, tie-breaker `id desc` sesuai `rules.md`).
   - Pencarian *case-insensitive* yang otomatis menyesuaikan driver database (`ilike` di PostgreSQL, `like` di SQLite/MySQL) sehingga menghapus semua hardcode `'ilike'` yang rawan gagal di SQLite test.
   - Helper agregasi kondisional `CASE WHEN ...` portabel pengganti `COUNT(*) FILTER (WHERE ...)`.
6. **`App\Services\Inventory\InventoryLedgerService` & `WeightedAverageCostCalculator`:** Pusatkan seluruh pembacaan lock stok produk, validasi stok cukup, perubahan `Product::$stock`, kalkulasi HPP rata-rata bergerak, dan pencatatan `StockMovement` ke satu pintu.
7. **`App\Services\Audit\ActivitySubjectRegistry` & `ActivityLogger`:** Keluarkan pemetaan 26 model dari [ActivityLogCategory.php](file:///d:/Project/php/pos-minimarket/app/Enums/ActivityLogCategory.php#L5-L31) (daftarkan juga `PurchaseReturn` dan `AppliedPromotion` yang sebelumnya terlewat) dan standarkan helper pencatatan log domain.
8. **`App\Services\Documents\DocumentPdfService`:** Pusatkan pembuatan PDF (`Barryvdh\DomPDF`) dan encoding logo toko untuk PO, LPB, NRB, Stock Opname, dan Laporan.

---

### Fase 2: Pembersihan Layer `Models`, `Enums`, `Rules`, & `Policies`
**Tujuan:** Mengembalikan Model ke tanggung jawab persistensi/relasi dan merapikan aturan validasi/otorisasi dasar.
1. **Cabut Query & Kalkulasi dari `Model::booted()`:**
   - Hapus SELECT query & perhitungan co-funding dari [AppliedPromotion.php](file:///d:/Project/php/pos-minimarket/app/Models/AppliedPromotion.php#L54-L112); pindahkan ke `AppliedPromotionRecorder` menggunakan data promo/voucher yang sudah dimuat di memori.
   - Pindahkan pembuatan kode otomatis pada 8 model (`PurchaseOrder`, `PurchaseOrderReceipt`, `AccountPayable`, `PayablePayment`, `FinancialTransaction`, `FinancialAccount`, `CashierShift`, `Supplier`) ke service pembuatnya via `DocumentNumberGenerator`.
2. **Standarisasi `LogsActivity` pada 21 Model:**
   - Bersihkan `getActivitylogOptions()` mati pada model yang memakai `$recordEvents = []`.
   - Tambahkan `supplier_id`, `store_share_percent`, dan `supplier_share_percent` ke `logOnly()` pada [Promotion.php](file:///d:/Project/php/pos-minimarket/app/Models/Promotion.php#L159-L191) dan [Voucher.php](file:///d:/Project/php/pos-minimarket/app/Models/Voucher.php#L161-L190).
   - Hilangkan akses relasi pemicu N+1 di `setDescriptionForEvent` pada [ProductMemberPrice.php](file:///d:/Project/php/pos-minimarket/app/Models/ProductMemberPrice.php#L50-L69), [ProductPriceTier.php](file:///d:/Project/php/pos-minimarket/app/Models/ProductPriceTier.php#L45-L63), dan [Product.php](file:///d:/Project/php/pos-minimarket/app/Models/Product.php#L78-L85).
   - Selaraskan [StoreSetting.php](file:///d:/Project/php/pos-minimarket/app/Models/StoreSetting.php#L30-L92) ke atribut PHP 8 (`#[Table]`, `#[Fillable]`, `Attribute::make`) dan lengkapi `FinancialTransaction::resolveSource()` ([L83-L93](file:///d:/Project/php/pos-minimarket/app/Models/FinancialTransaction.php#L83-L93)).
3. **Pembersihan `Enums` & `Rules`:**
   - Ekstrak trait `App\Enums\Concerns\HasEnumOptions` untuk menghapus 13 duplikasi `options()`.
   - Tambahkan metode klasifikasi aturan input pada `PromotionType` (`isPercentOnly()`, `requiresDiscountValue()`, `requiresMinPurchase()`, `requiresRewardProduct()`, `usesItemScope()`) agar tidak ditulis berulang di `FormRequest`.
   - Ganti [BarcodeExists.php](file:///d:/Project/php/pos-minimarket/app/Rules/BarcodeExists.php) dengan `UniqueProductBarcodeRule` yang memeriksa keunikan lintas tabel `products` (termasuk soft-deleted) dan `product_units`, serta ganti [CategoryExists.php](file:///d:/Project/php/pos-minimarket/app/Rules/CategoryExists.php) dengan `Rule::exists('categories', 'id')->whereNull('deleted_at')`.
4. **Penyelarasan `Policies`:**
   - Pisahkan otorisasi berbasis peran (*RBAC*) di Policy dari validasi *state machine* yang membutuhkan query DB (`hasAnyReceipts()`, `hasAnyPayments()` di [PurchaseOrderPolicy.php](file:///d:/Project/php/pos-minimarket/app/Policies/PurchaseOrderPolicy.php#L58)) sehingga pelanggaran status bisnis mengembalikan pesan `ValidationException` yang jelas dari Service, bukan pesan generik HTTP 403.
   - Hapus metode duplikat `insertProduk` di [ProductPolicy.php](file:///d:/Project/php/pos-minimarket/app/Policies/ProductPolicy.php#L43-L46) dan buat `SupplierPromoClaimPolicy`.

---

### Fase 3: Dekomposisi Domain Keuangan (`Finance`), Inventori, & Pengadaan (`Procurement`)
**Tujuan:** Memecah [FinanceService.php](file:///d:/Project/php/pos-minimarket/app/Services/FinanceService.php) (1.415 baris) dan merapikan alur stok/hutang PO.
1. **Pecah `FinanceService` menjadi 6 Layanan Fokus:**
   - `FinancialLedgerService`: satu-satunya eksekutor mutasi saldo `FinancialAccount` + pembuatan `FinancialTransaction` (dipakai oleh pembayaran hutang, transaksi manual, dan jurnal otomatis).
   - `FinancialAccountService` & `FinancialCategoryService`: master CRUD, ringkasan KPI, serta resolusi akun kas laci vs brankas berbasis kolom/konfigurasi (menggantikan hardcode `'KAS-001'` / `'KAS-002'`).
   - `AccountPayableService`: pembuatan/sinkronisasi hutang PO, pembatalan hutang, pencatatan cicilan, pemotongan akibat NRB, dan pemotongan kredit klaim promo supplier.
   - `SupplierCreditService`: pengelolaan mutasi `Supplier::$credit_balance` (dipanggil oleh `PurchaseReturnService`).
   - `AutomatedJournalBridgeService`: pencatatan jurnal otomatis dari POS Sale, POS Void, Sales Return, Purchase Return, dan Cashier Shift.
2. **Refactor Pengadaan & Gudang:**
   - Pecah [PurchaseOrderService.php](file:///d:/Project/php/pos-minimarket/app/Services/PurchaseOrderService.php) menjadi `PurchaseOrderCalculator`, `PurchaseOrderCrudService`, dan `PurchaseOrderWorkflowService` (satukan cabang auto-approve Admin yang sebelumnya terduplikasi 3 kali).
   - Ubah [GoodsReceiptService.php](file:///d:/Project/php/pos-minimarket/app/Services/GoodsReceiptService.php), [PurchaseReturnService.php](file:///d:/Project/php/pos-minimarket/app/Services/PurchaseReturnService.php), [StockOpnameService.php](file:///d:/Project/php/pos-minimarket/app/Services/StockOpnameService.php), [StockAdjustmentService.php](file:///d:/Project/php/pos-minimarket/app/Services/StockAdjustmentService.php), dan [SupplierPromoClaimService.php](file:///d:/Project/php/pos-minimarket/app/Services/SupplierPromoClaimService.php) agar memakai `InventoryLedgerService`, `WeightedAverageCostCalculator`, `AccountPayableService`, dan `SupplierCreditService`.
   - Ganti nama/perluas [ProductUnitService.php](file:///d:/Project/php/pos-minimarket/app/Services/ProductUnitService.php) menjadi `ProductCatalogService` yang juga menangani simpan/hapus file gambar produk di `Storage::disk('public')` dan penghapusan produk.

---

### Fase 4: Dekomposisi Mesin Harga (`PosPricingService`), `VoucherService`, & `LoyaltyService`
**Tujuan:** Membongkar metode terbesar di aplikasi (`evaluateCart` 1.310 baris) menjadi *Pipeline* deterministik yang mudah diuji per tahap.

```mermaid
flowchart TD
    In["CartEvaluationInput DTO"] --> Hyd["1. CartContextHydrator (DB Queries)"]
    Hyd --> S1["2. BaseAndMemberPriceStage"]
    S1 --> S2["3. WholesaleAndItemPromoStage"]
    S2 --> S3["4. BundleAndMixMatchStage"]
    S3 --> S4["5. ManualItemDiscountStage"]
    S4 --> S5["6. TransactionPromoStage (MinSpend / TebusMurah / GWP / Cashback)"]
    S5 --> S6["7. VoucherAllocationStage"]
    S6 --> S7["8. PaymentMethodAndBinPromoStage"]
    S7 --> S8["9. LoyaltyRedeemAndEarnStage"]
    S8 --> S9["10. TaxAndCashRoundingStage"]
    S9 --> Out["CartPricingResult DTO -> toArray()"]
```

1. **Refactor `LoyaltyService` ([660 baris](file:///d:/Project/php/pos-minimarket/app/Services/LoyaltyService.php)):**
   - Ekstrak `MemberPriceResolver` (harga tier produk & status ulang tahun/pembelian pertama), `LoyaltyValuationCalculator` (rumus konversi poin), dan `PointLedgerService` (mutasi FIFO lot poin & pembalikan retur/void).
2. **Refactor `VoucherService` ([1.036 baris](file:///d:/Project/php/pos-minimarket/app/Services/VoucherService.php)):**
   - Ekstrak `VoucherCodeGenerator`, `VoucherRateLimiter`, `VoucherCatalogService`, `VoucherCartEvaluator`, dan `VoucherRedemptionService`.
3. **Refactor `PosPricingService` ([2.224 baris](file:///d:/Project/php/pos-minimarket/app/Services/PosPricingService.php)):**
   - Ganti 14 parameter `evaluateCart(...)` dengan objek `CartEvaluationInput` (mempertahankan wrapper kompatibilitas pada `PosPricingService::evaluateCart` selama transisi).
   - Pisahkan seluruh query Eloquent awal ke `CartContextHydrator` sehingga seluruh *Stage Calculators* bekerja murni di memori (tanpa query database) dan dapat diuji dengan unit test dalam hitungan milidetik!

---

### Fase 5: Dekomposisi `PosTransactionService`, `SalesReturnService`, & `CashierShiftService`
**Tujuan:** Memisahkan siklus hidup transaksi kasir agar tiap operasi memiliki dependensi minimal.
1. **Pecah [PosTransactionService.php](file:///d:/Project/php/pos-minimarket/app/Services/PosTransactionService.php) (1.596 baris, 7 dependensi):**
   - `PosProductLookupService`: pencarian barcode unit/produk kasir & pengecekan promo produk aktif (pindahan dari `PosController::checkProductPromo`, sekaligus memperbaiki bug kolom `starts_at`/`ends_at`).
   - `CheckoutService`: validasi shift & pembayaran, otorisasi PIN diskon manual, donasi kembalian, penyimpanan `Transaction`, serta koordinasi ke `InventoryLedgerService`, `PromotionQuotaService`, `AppliedPromotionRecorder`, `VoucherRedemptionService`, `PointLedgerService`, dan `AutomatedJournalBridgeService`.
   - `VoidTransactionService`: alur void transaksi lengkap dengan pembalikan stok, kuota promo, voucher, poin, dan jurnal kas.
   - `HeldCartService`: parkir, daftar, pengayaan data, dan hapus keranjang tunda (`HeldTransaction`).
   - Hapus metode duplikat `applyRounding()` dan properti tak terpakai `$storeSettingService`.
2. **Pecah [SalesReturnService.php](file:///d:/Project/php/pos-minimarket/app/Services/SalesReturnService.php) (660 baris):**
   - Ekstrak `ReturnClawbackCalculator` (atau pasangan `VoucherClawbackCalculator` + `PromotionClawbackCalculator`) yang menggunakan ulang aturan kelayakan dari `VoucherCartEvaluator` dan `BundleMixMatchStage` tanpa menduplikasi rumus.
3. **Pecah [CashierShiftService.php](file:///d:/Project/php/pos-minimarket/app/Services/CashierShiftService.php) (644 baris):**
   - Ekstrak `ShiftReconciliationCalculator` untuk perhitungan kas diharapkan, rincian metode bayar, dan pecahan uang (*denomination*), serta hapus konstanta mati `VARIANCE_PIN_THRESHOLD` dan wrapper `verifySupervisorPin()`.

---

### Fase 6: Refactoring Layer Pelaporan (`Reports`) & `Dashboard`
**Tujuan:** Menghapus duplikasi query analitik dan ketergantungan HTTP dari layer layanan laporan.
1. **Pecah [DashboardService.php](file:///d:/Project/php/pos-minimarket/app/Services/DashboardService.php) (849 baris):**
   - Hapus parameter `Illuminate\Http\Request` dari `resolvePeriod()` dan gunakan `ReportPeriodResolver` yang sudah ada.
   - Pisahkan menjadi 4 kelas pembaca per persona: `AdminDashboardService`, `SupervisorDashboardService`, `WarehouseDashboardService`, dan `CashierDashboardService`.
2. **Rapikan `app/Services/Reports/`:**
   - Pindahkan `sanitizeCsvCell()` dari [ReportPeriodResolver.php](file:///d:/Project/php/pos-minimarket/app/Services/Reports/ReportPeriodResolver.php#L84-L105) ke `CsvStreamExporter`.
   - Pisahkan logika laporan klaim promo supplier ([L359-L495](file:///d:/Project/php/pos-minimarket/app/Services/Reports/FinanceReportService.php#L359-L495)) keluar dari `FinanceReportService` ke `SupplierPromoClaimReportService`.
   - Pindahkan definisi kolom CSV masing-masing laporan dari [ReportExportService.php](file:///d:/Project/php/pos-minimarket/app/Services/Reports/ReportExportService.php#L103-L209) ke kelas laporan/exporter masing-masing agar mematuhi *Open/Closed Principle*.
   - Ganti pemanggilan helper global `request()` pada pembuatan `LengthAwarePaginator` di `ProfitLossReportService`, `FinanceReportService`, dan `StockReportService` dengan parameter eksplisit `page`, `perPage`, dan `path`.
   - Satukan ekspresi SQL HPP (*COGS snapshot fallback*) ke satu helper query yang dipakai bersama oleh Dashboard dan Laporan Laba Kotor.

---

### Fase 7: Penipisan Layer HTTP (`Controllers`, `Resources`, `Requests`, `Middleware`)
**Tujuan:** Menjadikan Controller murni sebagai koordinator HTTP (rata-rata < 150 baris per controller).
1. **Ekstrak Laravel API Resources (`app/Http/Resources/`) & Read Queries:**
   - Pindahkan `PosController::formatReceiptPayload()` ke `App\Http\Resources\TransactionReceiptResource` agar `PosController` dan `TransactionController` tidak lagi saling memanggil secara statis.
   - Buat Resource & query bersama untuk data dropdown & riwayat yang berulang di banyak tempat: `FinancialAccountOptionResource` (menggantikan 7 duplikasi), `ActivityHistoryResource` (menggantikan 7 closure `Activity::forSubject`), dan `CustomerPosResource`.
   - Pindahkan logika *blind-closing* dari [CashierShiftController.php](file:///d:/Project/php/pos-minimarket/app/Http/Controllers/CashierShiftController.php) ke `CashierShiftResource`, dan logika *blind-count* dari [StockOpnameController.php](file:///d:/Project/php/pos-minimarket/app/Http/Controllers/StockOpnameController.php) ke `StockOpnameResource`.
2. **Perbaiki Bottleneck Performa & Query di Controller:**
   - Ganti loop `COUNT` N+1 di [ActivityLogController.php](file:///d:/Project/php/pos-minimarket/app/Http/Controllers/ActivityLogController.php#L143-L167) menjadi satu query agregasi `GROUP BY log_name, subject_type`, dan pindahkan `resolveDescription()` ke `ActivityHistoryResource`.
   - Ganti pemuatan `Product::query()->get()` tanpa batas di `PurchaseOrderController`, `PromotionController`, dan `VoucherController` dengan query terbatas/pencarian async sesuai `rules.md` bagian 3.4.
   - Pindahkan 10 blok raw SQL `COUNT(*) FILTER (...)` yang tersisa di controller ke metode `getSummary()` pada service domain masing-masing, serta ganti `$po->items->sum(...)` di `PurchaseOrderController::index` dengan `withSum` / `withCount`.
3. **Pecah Multi-Resource Controllers & Rapikan Routes:**
   - Pisahkan `GoodsReceiptController` (`receive`, `downloadReceiptPdf`) dari `PurchaseOrderController`, dan arahkan pembayaran PO ke `AccountPayableController::recordPayment`.
   - Pisahkan `HeldCartController` dan `PosVoucherController` dari `PosController`.
   - Pisahkan `Reports/ReportController` menjadi 4 controller fokus (`SalesReportController`, `ProfitLossReportController`, `StockValuationReportController`, `FinanceAgingReportController`).
   - Pindahkan closure `/storage/{path}` di [routes/web.php](file:///d:/Project/php/pos-minimarket/routes/web.php#L260-L266) ke `StorageFileController` dengan validasi keamanan jalur direktori (`realpath`), lalu jalankan `php artisan wayfinder:generate` agar fungsi route TypeScript tersinkronisasi otomatis.
4. **Konsolidasi `FormRequests` & `Middleware`:**
   - Ekstrak trait/base request di `app/Http/Requests/Concerns/` untuk pasangan `Store*`/`Update*` (`Promotion`, `Product`, `Voucher`, `PurchaseOrder`, `Customer`, `ProductMemberPrice`, `ProductPriceTier`, `User`).
   - Ubah validasi barcode unit di `StoreProductRequest`/`UpdateProductRequest::after()` menjadi satu batch query `whereIn` (menghapus N+1 query) dengan *early return* jika validasi dasar gagal.
   - Perbaiki aturan `payments.*.amount` di [CheckoutPosRequest.php](file:///d:/Project/php/pos-minimarket/app/Http/Requests/CheckoutPosRequest.php#L43) menjadi `gt:0`, dan ekstrak `SettleSupplierPromoClaimRequest` untuk `SupplierPromoClaimController::settle()`.
   - Suntikkan `CashierShiftService` dan `StoreSettingService` via constructor pada `EnsureHasOpenShift` dan `HandleInertiaRequests`, hapus komentar `// dd(...)`, dan batasi field `auth.user` secara eksplisit.

---

## 5. Matriks Verifikasi & Mitigasi Risiko

Setiap fase **wajib** diselesaikan dalam PR/commit terpisah dan melewati gerbang verifikasi berikut sebelum lanjut ke fase berikutnya:

| Pemeriksaan | Perintah Eksekusi | Kriteria Lulus |
| --- | --- | --- |
| Format Kode PHP | `vendor/bin/pint --dirty --format agent` | 0 perubahan gaya kode tersisa |
| Analisis Statis PHP | `composer types:check` (`phpstan analyse` Level 7) | 0 error tipe data / PHPDoc array shape |
| Unit & Feature Test | `php artisan test --compact` | Seluruh 117+ feature test & unit test baru lulus |
| Sinkronisasi Route TS | `php artisan wayfinder:generate` & `npm run types:check` | 0 error TypeScript pada `@/actions` dan `@/routes` |

### Risiko Utama & Mitigasi
1. **Perubahan Kontrak `@/actions/*` Wayfinder Akibat Pemecahan Controller (Fase 7):**
   - *Mitigasi:* Frontend yang mengimpor `@/routes/*` (named routes) tidak terdampak selama nama route di `routes/web.php` tetap sama. Untuk halaman React yang mengimpor `@/actions/App/Http/Controllers/...` secara langsung, pemecahan controller dilakukan bersamaan dengan update import TS dan diverifikasi menggunakan `npm run types:check`.
2. **Perbedaan Perilaku Pembulatan Harga atau Urutan Promo (Fase 4):**
   - *Mitigasi:* Seluruh 8 test di `PricingAndPromotionTest`, 7 test di `TransactionAndPaymentPromotionTest`, 10 test di `VoucherTest`, dan 13 test di `PosCheckoutTest` dijalankan setiap kali satu *Stage* diekstrak dari `PosPricingService`.
3. **Deadlock Database saat Konsolidasi Ledger Stok & Keuangan (Fase 1 & 3):**
   - *Mitigasi:* Pertahankan urutan *pessimistic locking* deterministik (`orderBy('id')` sebelum `lockForUpdate()`) di dalam `InventoryLedgerService` dan `FinancialLedgerService`.

---

## 6. Keputusan Arsitektur yang Disetujui (*Approved Decisions*)

Keputusan berikut telah dikonfirmasi dan menjadi acuan resmi eksekusi:

1. **Layer Transformasi Data Inertia (Standar Laravel):**
   - Menggunakan **`app/Http/Resources/`** standar Laravel (`JsonResource` via `php artisan make:resource`) tanpa membuat base folder kustom baru di akar `app/`.
2. **Pemecahan Multi-Resource Controller:**
   - **Disetujui:** Memecah controller besar (`PosController`, `PurchaseOrderController`, `ReportController`) menjadi controller fokus per sub-domain, diikuti sinkronisasi `php artisan wayfinder:generate`, penyesuaian import `@/actions/` di `resources/js/` bila diperlukan, dan verifikasi `npm run types:check`.
3. **Urutan Eksekusi:**
   - **Berurutan** mulai dari **Fase 0 -> Fase 1 -> Fase 2 -> Fase 3 -> Fase 4 -> Fase 5 -> Fase 6 -> Fase 7**, dengan verifikasi penuh (`pint`, `phpstan`, `pest`) di setiap fase.
