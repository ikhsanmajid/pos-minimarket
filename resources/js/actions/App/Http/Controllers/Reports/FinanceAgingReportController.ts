import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Reports\FinanceAgingReportController::index
 * @see app/Http/Controllers/Reports/FinanceAgingReportController.php:26
 * @route '/pos/reports/finance-aging'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/pos/reports/finance-aging',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Reports\FinanceAgingReportController::index
 * @see app/Http/Controllers/Reports/FinanceAgingReportController.php:26
 * @route '/pos/reports/finance-aging'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Reports\FinanceAgingReportController::index
 * @see app/Http/Controllers/Reports/FinanceAgingReportController.php:26
 * @route '/pos/reports/finance-aging'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Reports\FinanceAgingReportController::index
 * @see app/Http/Controllers/Reports/FinanceAgingReportController.php:26
 * @route '/pos/reports/finance-aging'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Reports\FinanceAgingReportController::index
 * @see app/Http/Controllers/Reports/FinanceAgingReportController.php:26
 * @route '/pos/reports/finance-aging'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Reports\FinanceAgingReportController::index
 * @see app/Http/Controllers/Reports/FinanceAgingReportController.php:26
 * @route '/pos/reports/finance-aging'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Reports\FinanceAgingReportController::index
 * @see app/Http/Controllers/Reports/FinanceAgingReportController.php:26
 * @route '/pos/reports/finance-aging'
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
* @see \App\Http\Controllers\Reports\FinanceAgingReportController::exportCsv
 * @see app/Http/Controllers/Reports/FinanceAgingReportController.php:50
 * @route '/pos/reports/finance-aging/export/csv'
 */
export const exportCsv = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportCsv.url(options),
    method: 'get',
})

exportCsv.definition = {
    methods: ["get","head"],
    url: '/pos/reports/finance-aging/export/csv',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Reports\FinanceAgingReportController::exportCsv
 * @see app/Http/Controllers/Reports/FinanceAgingReportController.php:50
 * @route '/pos/reports/finance-aging/export/csv'
 */
exportCsv.url = (options?: RouteQueryOptions) => {
    return exportCsv.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Reports\FinanceAgingReportController::exportCsv
 * @see app/Http/Controllers/Reports/FinanceAgingReportController.php:50
 * @route '/pos/reports/finance-aging/export/csv'
 */
exportCsv.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportCsv.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Reports\FinanceAgingReportController::exportCsv
 * @see app/Http/Controllers/Reports/FinanceAgingReportController.php:50
 * @route '/pos/reports/finance-aging/export/csv'
 */
exportCsv.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: exportCsv.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Reports\FinanceAgingReportController::exportCsv
 * @see app/Http/Controllers/Reports/FinanceAgingReportController.php:50
 * @route '/pos/reports/finance-aging/export/csv'
 */
    const exportCsvForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: exportCsv.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Reports\FinanceAgingReportController::exportCsv
 * @see app/Http/Controllers/Reports/FinanceAgingReportController.php:50
 * @route '/pos/reports/finance-aging/export/csv'
 */
        exportCsvForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exportCsv.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Reports\FinanceAgingReportController::exportCsv
 * @see app/Http/Controllers/Reports/FinanceAgingReportController.php:50
 * @route '/pos/reports/finance-aging/export/csv'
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
* @see \App\Http\Controllers\Reports\FinanceAgingReportController::exportPdf
 * @see app/Http/Controllers/Reports/FinanceAgingReportController.php:75
 * @route '/pos/reports/finance-aging/export/pdf'
 */
export const exportPdf = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportPdf.url(options),
    method: 'get',
})

exportPdf.definition = {
    methods: ["get","head"],
    url: '/pos/reports/finance-aging/export/pdf',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Reports\FinanceAgingReportController::exportPdf
 * @see app/Http/Controllers/Reports/FinanceAgingReportController.php:75
 * @route '/pos/reports/finance-aging/export/pdf'
 */
exportPdf.url = (options?: RouteQueryOptions) => {
    return exportPdf.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Reports\FinanceAgingReportController::exportPdf
 * @see app/Http/Controllers/Reports/FinanceAgingReportController.php:75
 * @route '/pos/reports/finance-aging/export/pdf'
 */
exportPdf.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportPdf.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Reports\FinanceAgingReportController::exportPdf
 * @see app/Http/Controllers/Reports/FinanceAgingReportController.php:75
 * @route '/pos/reports/finance-aging/export/pdf'
 */
exportPdf.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: exportPdf.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Reports\FinanceAgingReportController::exportPdf
 * @see app/Http/Controllers/Reports/FinanceAgingReportController.php:75
 * @route '/pos/reports/finance-aging/export/pdf'
 */
    const exportPdfForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: exportPdf.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Reports\FinanceAgingReportController::exportPdf
 * @see app/Http/Controllers/Reports/FinanceAgingReportController.php:75
 * @route '/pos/reports/finance-aging/export/pdf'
 */
        exportPdfForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exportPdf.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Reports\FinanceAgingReportController::exportPdf
 * @see app/Http/Controllers/Reports/FinanceAgingReportController.php:75
 * @route '/pos/reports/finance-aging/export/pdf'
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
const FinanceAgingReportController = { index, exportCsv, exportPdf }

export default FinanceAgingReportController