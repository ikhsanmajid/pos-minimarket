import SupplierController from './SupplierController'
import PurchaseOrderController from './PurchaseOrderController'
import GoodsReceiptController from './GoodsReceiptController'
import PurchaseReturnController from './PurchaseReturnController'
const Procurement = {
    SupplierController: Object.assign(SupplierController, SupplierController),
PurchaseOrderController: Object.assign(PurchaseOrderController, PurchaseOrderController),
GoodsReceiptController: Object.assign(GoodsReceiptController, GoodsReceiptController),
PurchaseReturnController: Object.assign(PurchaseReturnController, PurchaseReturnController),
}

export default Procurement