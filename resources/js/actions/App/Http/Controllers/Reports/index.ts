import SalesReportController from './SalesReportController'
import ProfitLossReportController from './ProfitLossReportController'
import StockValuationReportController from './StockValuationReportController'
import FinanceAgingReportController from './FinanceAgingReportController'
const Reports = {
    SalesReportController: Object.assign(SalesReportController, SalesReportController),
ProfitLossReportController: Object.assign(ProfitLossReportController, ProfitLossReportController),
StockValuationReportController: Object.assign(StockValuationReportController, StockValuationReportController),
FinanceAgingReportController: Object.assign(FinanceAgingReportController, FinanceAgingReportController),
}

export default Reports