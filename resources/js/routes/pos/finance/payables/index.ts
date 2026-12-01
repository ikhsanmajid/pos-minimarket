import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
import payments from './payments'
/**
* @see \App\Http\Controllers\Finance\AccountPayableController::index
 * @see app/Http/Controllers/Finance/AccountPayableController.php:21
 * @route '/pos/finance/payables'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/pos/finance/payables',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Finance\AccountPayableController::index
 * @see app/Http/Controllers/Finance/AccountPayableController.php:21
 * @route '/pos/finance/payables'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Finance\AccountPayableController::index
 * @see app/Http/Controllers/Finance/AccountPayableController.php:21
 * @route '/pos/finance/payables'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Finance\AccountPayableController::index
 * @see app/Http/Controllers/Finance/AccountPayableController.php:21
 * @route '/pos/finance/payables'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Finance\AccountPayableController::index
 * @see app/Http/Controllers/Finance/AccountPayableController.php:21
 * @route '/pos/finance/payables'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Finance\AccountPayableController::index
 * @see app/Http/Controllers/Finance/AccountPayableController.php:21
 * @route '/pos/finance/payables'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Finance\AccountPayableController::index
 * @see app/Http/Controllers/Finance/AccountPayableController.php:21
 * @route '/pos/finance/payables'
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
const payables = {
    index: Object.assign(index, index),
payments: Object.assign(payments, payments),
}

export default payables