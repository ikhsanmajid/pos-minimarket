import accounts from './accounts'
import categories from './categories'
import payables from './payables'
import supplierClaims from './supplier-claims'
import transactions from './transactions'
const finance = {
    accounts: Object.assign(accounts, accounts),
categories: Object.assign(categories, categories),
payables: Object.assign(payables, payables),
supplierClaims: Object.assign(supplierClaims, supplierClaims),
transactions: Object.assign(transactions, transactions),
}

export default finance