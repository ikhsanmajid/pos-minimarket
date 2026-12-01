import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Reports\SalesReportController::search
 * @see app/Http/Controllers/Reports/SalesReportController.php:31
 * @route '/pos/reports/cashiers/search'
 */
export const search = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: search.url(options),
    method: 'get',
})

search.definition = {
    methods: ["get","head"],
    url: '/pos/reports/cashiers/search',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Reports\SalesReportController::search
 * @see app/Http/Controllers/Reports/SalesReportController.php:31
 * @route '/pos/reports/cashiers/search'
 */
search.url = (options?: RouteQueryOptions) => {
    return search.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Reports\SalesReportController::search
 * @see app/Http/Controllers/Reports/SalesReportController.php:31
 * @route '/pos/reports/cashiers/search'
 */
search.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: search.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Reports\SalesReportController::search
 * @see app/Http/Controllers/Reports/SalesReportController.php:31
 * @route '/pos/reports/cashiers/search'
 */
search.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: search.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Reports\SalesReportController::search
 * @see app/Http/Controllers/Reports/SalesReportController.php:31
 * @route '/pos/reports/cashiers/search'
 */
    const searchForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: search.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Reports\SalesReportController::search
 * @see app/Http/Controllers/Reports/SalesReportController.php:31
 * @route '/pos/reports/cashiers/search'
 */
        searchForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: search.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Reports\SalesReportController::search
 * @see app/Http/Controllers/Reports/SalesReportController.php:31
 * @route '/pos/reports/cashiers/search'
 */
        searchForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: search.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    search.form = searchForm
const cashiers = {
    search: Object.assign(search, search),
}

export default cashiers