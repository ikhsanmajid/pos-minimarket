import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Reports\StockValuationReportController::index
 * @see app/Http/Controllers/Reports/StockValuationReportController.php:25
 * @route '/pos/reports/stock-valuation'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/pos/reports/stock-valuation',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Reports\StockValuationReportController::index
 * @see app/Http/Controllers/Reports/StockValuationReportController.php:25
 * @route '/pos/reports/stock-valuation'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Reports\StockValuationReportController::index
 * @see app/Http/Controllers/Reports/StockValuationReportController.php:25
 * @route '/pos/reports/stock-valuation'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Reports\StockValuationReportController::index
 * @see app/Http/Controllers/Reports/StockValuationReportController.php:25
 * @route '/pos/reports/stock-valuation'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Reports\StockValuationReportController::index
 * @see app/Http/Controllers/Reports/StockValuationReportController.php:25
 * @route '/pos/reports/stock-valuation'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Reports\StockValuationReportController::index
 * @see app/Http/Controllers/Reports/StockValuationReportController.php:25
 * @route '/pos/reports/stock-valuation'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Reports\StockValuationReportController::index
 * @see app/Http/Controllers/Reports/StockValuationReportController.php:25
 * @route '/pos/reports/stock-valuation'
 */
        indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    index.form = indexForm
/**
* @see \App\Http\Controllers\Reports\StockValuationReportController::exportCsv
 * @see app/Http/Controllers/Reports/StockValuationReportController.php:48
 * @route '/pos/reports/stock-valuation/export/csv'
 */
export const exportCsv = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportCsv.url(options),
    method: 'get',
})

exportCsv.definition = {
    methods: ["get","head"],
    url: '/pos/reports/stock-valuation/export/csv',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Reports\StockValuationReportController::exportCsv
 * @see app/Http/Controllers/Reports/StockValuationReportController.php:48
 * @route '/pos/reports/stock-valuation/export/csv'
 */
exportCsv.url = (options?: RouteQueryOptions) => {
    return exportCsv.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Reports\StockValuationReportController::exportCsv
 * @see app/Http/Controllers/Reports/StockValuationReportController.php:48
 * @route '/pos/reports/stock-valuation/export/csv'
 */
exportCsv.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportCsv.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Reports\StockValuationReportController::exportCsv
 * @see app/Http/Controllers/Reports/StockValuationReportController.php:48
 * @route '/pos/reports/stock-valuation/export/csv'
 */
exportCsv.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: exportCsv.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Reports\StockValuationReportController::exportCsv
 * @see app/Http/Controllers/Reports/StockValuationReportController.php:48
 * @route '/pos/reports/stock-valuation/export/csv'
 */
    const exportCsvForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: exportCsv.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Reports\StockValuationReportController::exportCsv
 * @see app/Http/Controllers/Reports/StockValuationReportController.php:48
 * @route '/pos/reports/stock-valuation/export/csv'
 */
        exportCsvForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exportCsv.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Reports\StockValuationReportController::exportCsv
 * @see app/Http/Controllers/Reports/StockValuationReportController.php:48
 * @route '/pos/reports/stock-valuation/export/csv'
 */
        exportCsvForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exportCsv.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    exportCsv.form = exportCsvForm
/**
* @see \App\Http\Controllers\Reports\StockValuationReportController::exportPdf
 * @see app/Http/Controllers/Reports/StockValuationReportController.php:71
 * @route '/pos/reports/stock-valuation/export/pdf'
 */
export const exportPdf = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportPdf.url(options),
    method: 'get',
})

exportPdf.definition = {
    methods: ["get","head"],
    url: '/pos/reports/stock-valuation/export/pdf',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Reports\StockValuationReportController::exportPdf
 * @see app/Http/Controllers/Reports/StockValuationReportController.php:71
 * @route '/pos/reports/stock-valuation/export/pdf'
 */
exportPdf.url = (options?: RouteQueryOptions) => {
    return exportPdf.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Reports\StockValuationReportController::exportPdf
 * @see app/Http/Controllers/Reports/StockValuationReportController.php:71
 * @route '/pos/reports/stock-valuation/export/pdf'
 */
exportPdf.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportPdf.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Reports\StockValuationReportController::exportPdf
 * @see app/Http/Controllers/Reports/StockValuationReportController.php:71
 * @route '/pos/reports/stock-valuation/export/pdf'
 */
exportPdf.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: exportPdf.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Reports\StockValuationReportController::exportPdf
 * @see app/Http/Controllers/Reports/StockValuationReportController.php:71
 * @route '/pos/reports/stock-valuation/export/pdf'
 */
    const exportPdfForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: exportPdf.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Reports\StockValuationReportController::exportPdf
 * @see app/Http/Controllers/Reports/StockValuationReportController.php:71
 * @route '/pos/reports/stock-valuation/export/pdf'
 */
        exportPdfForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exportPdf.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Reports\StockValuationReportController::exportPdf
 * @see app/Http/Controllers/Reports/StockValuationReportController.php:71
 * @route '/pos/reports/stock-valuation/export/pdf'
 */
        exportPdfForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exportPdf.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    exportPdf.form = exportPdfForm
const StockValuationReportController = { index, exportCsv, exportPdf }

export default StockValuationReportController