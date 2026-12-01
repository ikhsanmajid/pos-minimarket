import dashboard from './dashboard'
import cashier from './cashier'
import transactions from './transactions'
import shifts from './shifts'
import cashRegisters from './cash-registers'
import products from './products'
import promotions from './promotions'
import vouchers from './vouchers'
import categories from './categories'
import inventory from './inventory'
import customers from './customers'
import suppliers from './suppliers'
import purchaseOrders from './purchase-orders'
import purchaseReturns from './purchase-returns'
import finance from './finance'
import reports from './reports'
import users from './users'
import profile from './profile'
import activityLogs from './activity-logs'
import settings from './settings'
const pos = {
    dashboard: Object.assign(dashboard, dashboard),
cashier: Object.assign(cashier, cashier),
transactions: Object.assign(transactions, transactions),
shifts: Object.assign(shifts, shifts),
cashRegisters: Object.assign(cashRegisters, cashRegisters),
products: Object.assign(products, products),
promotions: Object.assign(promotions, promotions),
vouchers: Object.assign(vouchers, vouchers),
categories: Object.assign(categories, categories),
inventory: Object.assign(inventory, inventory),
customers: Object.assign(customers, customers),
suppliers: Object.assign(suppliers, suppliers),
purchaseOrders: Object.assign(purchaseOrders, purchaseOrders),
purchaseReturns: Object.assign(purchaseReturns, purchaseReturns),
finance: Object.assign(finance, finance),
reports: Object.assign(reports, reports),
users: Object.assign(users, users),
profile: Object.assign(profile, profile),
activityLogs: Object.assign(activityLogs, activityLogs),
settings: Object.assign(settings, settings),
}

export default pos