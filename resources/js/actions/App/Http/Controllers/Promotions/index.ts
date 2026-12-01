import PromotionController from './PromotionController'
import VoucherController from './VoucherController'
import SupplierPromoClaimController from './SupplierPromoClaimController'
const Promotions = {
    PromotionController: Object.assign(PromotionController, PromotionController),
VoucherController: Object.assign(VoucherController, VoucherController),
SupplierPromoClaimController: Object.assign(SupplierPromoClaimController, SupplierPromoClaimController),
}

export default Promotions