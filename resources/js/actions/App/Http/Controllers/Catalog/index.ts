import ProductController from './ProductController'
import ProductPriceTierController from './ProductPriceTierController'
import ProductMemberPriceController from './ProductMemberPriceController'
import CategoryController from './CategoryController'
const Catalog = {
    ProductController: Object.assign(ProductController, ProductController),
ProductPriceTierController: Object.assign(ProductPriceTierController, ProductPriceTierController),
ProductMemberPriceController: Object.assign(ProductMemberPriceController, ProductMemberPriceController),
CategoryController: Object.assign(CategoryController, CategoryController),
}

export default Catalog