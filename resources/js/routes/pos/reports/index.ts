import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../wayfinder'
import cashiers from './cashiers'
import salesF8b092 from './sales'
import profitLossF3bc4a from './profit-loss'
import stockValuation5b6454 from './stock-valuation'
import financeAging3d3213 from './finance-aging'
/**
* @see \App\Http\Controllers\Reports\SalesReportController::sales
 * @see app/Http/Controllers/Reports/SalesReportController.php:58
 * @route '/pos/reports/sales'
 */
export const sales = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: sales.url(options),
    method: 'get',
})

sales.definition = {
    methods: ["get","head"],
    url: '/pos/reports/sales',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Reports\SalesReportController::sales
 * @see app/Http/Controllers/Reports/SalesReportController.php:58
 * @route '/pos/reports/sales'
 */
sales.url = (options?: RouteQueryOptions) => {
    return sales.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Reports\SalesReportController::sales
 * @see app/Http/Controllers/Reports/SalesReportController.php:58
 * @route '/pos/reports/sales'
 */
sales.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: sales.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Reports\SalesReportController::sales
 * @see app/Http/Controllers/Reports/SalesReportController.php:58
 * @route '/pos/reports/sales'
 */
sales.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: sales.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Reports\SalesReportController::sales
 * @see app/Http/Controllers/Reports/SalesReportController.php:58
 * @route '/pos/reports/sales'
 */
    const salesForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: sales.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Reports\SalesReportController::sales
 * @see app/Http/Controllers/Reports/SalesReportController.php:58
 * @route '/pos/reports/sales'
 */
        salesForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: sales.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Reports\SalesReportController::sales
 * @see app/Http/Controllers/Reports/SalesReportController.php:58
 * @route '/pos/reports/sales'
 */
        salesForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: sales.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    sales.form = salesForm
/**
* @see \App\Http\Controllers\Reports\ProfitLossReportController::profitLoss
 * @see app/Http/Controllers/Reports/ProfitLossReportController.php:26
 * @route '/pos/reports/profit-loss'
 */
export const profitLoss = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: profitLoss.url(options),
    method: 'get',
})

profitLoss.definition = {
    methods: ["get","head"],
    url: '/pos/reports/profit-loss',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Reports\ProfitLossReportController::profitLoss
 * @see app/Http/Controllers/Reports/ProfitLossReportController.php:26
 * @route '/pos/reports/profit-loss'
 */
profitLoss.url = (options?: RouteQueryOptions) => {
    return profitLoss.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Reports\ProfitLossReportController::profitLoss
 * @see app/Http/Controllers/Reports/ProfitLossReportController.php:26
 * @route '/pos/reports/profit-loss'
 */
profitLoss.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: profitLoss.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Reports\ProfitLossReportController::profitLoss
 * @see app/Http/Controllers/Reports/ProfitLossReportController.php:26
 * @route '/pos/reports/profit-loss'
 */
profitLoss.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: profitLoss.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Reports\ProfitLossReportController::profitLoss
 * @see app/Http/Controllers/Reports/ProfitLossReportController.php:26
 * @route '/pos/reports/profit-loss'
 */
    const profitLossForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: profitLoss.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Reports\ProfitLossReportController::profitLoss
 * @see app/Http/Controllers/Reports/ProfitLossReportController.php:26
 * @route '/pos/reports/profit-loss'
 */
        profitLossForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: profitLoss.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Reports\ProfitLossReportController::profitLoss
 * @see app/Http/Controllers/Reports/ProfitLossReportController.php:26
 * @route '/pos/reports/profit-loss'
 */
        profitLossForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: profitLoss.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    profitLoss.form = profitLossForm
/**
* @see \App\Http\Controllers\Reports\StockValuationReportController::stockValuation
 * @see app/Http/Controllers/Reports/StockValuationReportController.php:25
 * @route '/pos/reports/stock-valuation'
 */
export const stockValuation = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: stockValuation.url(options),
    method: 'get',
})

stockValuation.definition = {
    methods: ["get","head"],
    url: '/pos/reports/stock-valuation',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Reports\StockValuationReportController::stockValuation
 * @see app/Http/Controllers/Reports/StockValuationReportController.php:25
 * @route '/pos/reports/stock-valuation'
 */
stockValuation.url = (options?: RouteQueryOptions) => {
    return stockValuation.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Reports\StockValuationReportController::stockValuation
 * @see app/Http/Controllers/Reports/StockValuationReportController.php:25
 * @route '/pos/reports/stock-valuation'
 */
stockValuation.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: stockValuation.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Reports\StockValuationReportController::stockValuation
 * @see app/Http/Controllers/Reports/StockValuationReportController.php:25
 * @route '/pos/reports/stock-valuation'
 */
stockValuation.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: stockValuation.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Reports\StockValuationReportController::stockValuation
 * @see app/Http/Controllers/Reports/StockValuationReportController.php:25
 * @route '/pos/reports/stock-valuation'
 */
    const stockValuationForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: stockValuation.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Reports\StockValuationReportController::stockValuation
 * @see app/Http/Controllers/Reports/StockValuationReportController.php:25
 * @route '/pos/reports/stock-valuation'
 */
        stockValuationForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: stockValuation.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Reports\StockValuationReportController::stockValuation
 * @see app/Http/Controllers/Reports/StockValuationReportController.php:25
 * @route '/pos/reports/stock-valuation'
 */
        stockValuationForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: stockValuation.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    stockValuation.form = stockValuationForm
/**
* @see \App\Http\Controllers\Reports\FinanceAgingReportController::financeAging
 * @see app/Http/Controllers/Reports/FinanceAgingReportController.php:26
 * @route '/pos/reports/finance-aging'
 */
export const financeAging = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: financeAging.url(options),
    method: 'get',
})

financeAging.definition = {
    methods: ["get","head"],
    url: '/pos/reports/finance-aging',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Reports\FinanceAgingReportController::financeAging
 * @see app/Http/Controllers/Reports/FinanceAgingReportController.php:26
 * @route '/pos/reports/finance-aging'
 */
financeAging.url = (options?: RouteQueryOptions) => {
    return financeAging.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Reports\FinanceAgingReportController::financeAging
 * @see app/Http/Controllers/Reports/FinanceAgingReportController.php:26
 * @route '/pos/reports/finance-aging'
 */
financeAging.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: financeAging.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Reports\FinanceAgingReportController::financeAging
 * @see app/Http/Controllers/Reports/FinanceAgingReportController.php:26
 * @route '/pos/reports/finance-aging'
 */
financeAging.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: financeAging.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Reports\FinanceAgingReportController::financeAging
 * @see app/Http/Controllers/Reports/FinanceAgingReportController.php:26
 * @route '/pos/reports/finance-aging'
 */
    const financeAgingForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: financeAging.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Reports\FinanceAgingReportController::financeAging
 * @see app/Http/Controllers/Reports/FinanceAgingReportController.php:26
 * @route '/pos/reports/finance-aging'
 */
        financeAgingForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: financeAging.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Reports\FinanceAgingReportController::financeAging
 * @see app/Http/Controllers/Reports/FinanceAgingReportController.php:26
 * @route '/pos/reports/finance-aging'
 */
        financeAgingForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: financeAging.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    financeAging.form = financeAgingForm
const reports = {
    cashiers: Object.assign(cashiers, cashiers),
sales: Object.assign(sales, salesF8b092),
profitLoss: Object.assign(profitLoss, profitLossF3bc4a),
stockValuation: Object.assign(stockValuation, stockValuation5b6454),
financeAging: Object.assign(financeAging, financeAging3d3213),
}

export default reports