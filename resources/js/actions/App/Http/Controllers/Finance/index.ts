import FinancialAccountController from './FinancialAccountController'
import FinancialCategoryController from './FinancialCategoryController'
import AccountPayableController from './AccountPayableController'
import FinancialTransactionController from './FinancialTransactionController'
const Finance = {
    FinancialAccountController: Object.assign(FinancialAccountController, FinancialAccountController),
FinancialCategoryController: Object.assign(FinancialCategoryController, FinancialCategoryController),
AccountPayableController: Object.assign(AccountPayableController, AccountPayableController),
FinancialTransactionController: Object.assign(FinancialTransactionController, FinancialTransactionController),
}

export default Finance