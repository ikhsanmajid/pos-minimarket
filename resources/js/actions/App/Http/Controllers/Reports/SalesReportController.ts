import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Reports\SalesReportController::searchCashiers
 * @see app/Http/Controllers/Reports/SalesReportController.php:31
 * @route '/pos/reports/cashiers/search'
 */
export const searchCashiers = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: searchCashiers.url(options),
    method: 'get',
})

searchCashiers.definition = {
    methods: ["get","head"],
    url: '/pos/reports/cashiers/search',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Reports\SalesReportController::searchCashiers
 * @see app/Http/Controllers/Reports/SalesReportController.php:31
 * @route '/pos/reports/cashiers/search'
 */
searchCashiers.url = (options?: RouteQueryOptions) => {
    return searchCashiers.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Reports\SalesReportController::searchCashiers
 * @see app/Http/Controllers/Reports/SalesReportController.php:31
 * @route '/pos/reports/cashiers/search'
 */
searchCashiers.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: searchCashiers.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Reports\SalesReportController::searchCashiers
 * @see app/Http/Controllers/Reports/SalesReportController.php:31
 * @route '/pos/reports/cashiers/search'
 */
searchCashiers.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: searchCashiers.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Reports\SalesReportController::searchCashiers
 * @see app/Http/Controllers/Reports/SalesReportController.php:31
 * @route '/pos/reports/cashiers/search'
 */
    const searchCashiersForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: searchCashiers.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Reports\SalesReportController::searchCashiers
 * @see app/Http/Controllers/Reports/SalesReportController.php:31
 * @route '/pos/reports/cashiers/search'
 */
        searchCashiersForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: searchCashiers.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Reports\SalesReportController::searchCashiers
 * @see app/Http/Controllers/Reports/SalesReportController.php:31
 * @route '/pos/reports/cashiers/search'
 */
        searchCashiersForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: searchCashiers.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    searchCashiers.form = searchCashiersForm
/**
* @see \App\Http\Controllers\Reports\SalesReportController::index
 * @see app/Http/Controllers/Reports/SalesReportController.php:58
 * @route '/pos/reports/sales'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/pos/reports/sales',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Reports\SalesReportController::index
 * @see app/Http/Controllers/Reports/SalesReportController.php:58
 * @route '/pos/reports/sales'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Reports\SalesReportController::index
 * @see app/Http/Controllers/Reports/SalesReportController.php:58
 * @route '/pos/reports/sales'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Reports\SalesReportController::index
 * @see app/Http/Controllers/Reports/SalesReportController.php:58
 * @route '/pos/reports/sales'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Reports\SalesReportController::index
 * @see app/Http/Controllers/Reports/SalesReportController.php:58
 * @route '/pos/reports/sales'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Reports\SalesReportController::index
 * @see app/Http/Controllers/Reports/SalesReportController.php:58
 * @route '/pos/reports/sales'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Reports\SalesReportController::index
 * @see app/Http/Controllers/Reports/SalesReportController.php:58
 * @route '/pos/reports/sales'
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
* @see \App\Http\Controllers\Reports\SalesReportController::exportCsv
 * @see app/Http/Controllers/Reports/SalesReportController.php:90
 * @route '/pos/reports/sales/export/csv'
 */
export const exportCsv = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportCsv.url(options),
    method: 'get',
})

exportCsv.definition = {
    methods: ["get","head"],
    url: '/pos/reports/sales/export/csv',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Reports\SalesReportController::exportCsv
 * @see app/Http/Controllers/Reports/SalesReportController.php:90
 * @route '/pos/reports/sales/export/csv'
 */
exportCsv.url = (options?: RouteQueryOptions) => {
    return exportCsv.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Reports\SalesReportController::exportCsv
 * @see app/Http/Controllers/Reports/SalesReportController.php:90
 * @route '/pos/reports/sales/export/csv'
 */
exportCsv.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportCsv.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Reports\SalesReportController::exportCsv
 * @see app/Http/Controllers/Reports/SalesReportController.php:90
 * @route '/pos/reports/sales/export/csv'
 */
exportCsv.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: exportCsv.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Reports\SalesReportController::exportCsv
 * @see app/Http/Controllers/Reports/SalesReportController.php:90
 * @route '/pos/reports/sales/export/csv'
 */
    const exportCsvForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: exportCsv.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Reports\SalesReportController::exportCsv
 * @see app/Http/Controllers/Reports/SalesReportController.php:90
 * @route '/pos/reports/sales/export/csv'
 */
        exportCsvForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exportCsv.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Reports\SalesReportController::exportCsv
 * @see app/Http/Controllers/Reports/SalesReportController.php:90
 * @route '/pos/reports/sales/export/csv'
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
* @see \App\Http\Controllers\Reports\SalesReportController::exportPdf
 * @see app/Http/Controllers/Reports/SalesReportController.php:113
 * @route '/pos/reports/sales/export/pdf'
 */
export const exportPdf = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportPdf.url(options),
    method: 'get',
})

exportPdf.definition = {
    methods: ["get","head"],
    url: '/pos/reports/sales/export/pdf',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Reports\SalesReportController::exportPdf
 * @see app/Http/Controllers/Reports/SalesReportController.php:113
 * @route '/pos/reports/sales/export/pdf'
 */
exportPdf.url = (options?: RouteQueryOptions) => {
    return exportPdf.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Reports\SalesReportController::exportPdf
 * @see app/Http/Controllers/Reports/SalesReportController.php:113
 * @route '/pos/reports/sales/export/pdf'
 */
exportPdf.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportPdf.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Reports\SalesReportController::exportPdf
 * @see app/Http/Controllers/Reports/SalesReportController.php:113
 * @route '/pos/reports/sales/export/pdf'
 */
exportPdf.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: exportPdf.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Reports\SalesReportController::exportPdf
 * @see app/Http/Controllers/Reports/SalesReportController.php:113
 * @route '/pos/reports/sales/export/pdf'
 */
    const exportPdfForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: exportPdf.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Reports\SalesReportController::exportPdf
 * @see app/Http/Controllers/Reports/SalesReportController.php:113
 * @route '/pos/reports/sales/export/pdf'
 */
        exportPdfForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exportPdf.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Reports\SalesReportController::exportPdf
 * @see app/Http/Controllers/Reports/SalesReportController.php:113
 * @route '/pos/reports/sales/export/pdf'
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
const SalesReportController = { searchCashiers, index, exportCsv, exportPdf }

export default SalesReportController