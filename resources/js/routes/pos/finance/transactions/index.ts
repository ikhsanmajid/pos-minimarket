import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Finance\FinancialTransactionController::index
 * @see app/Http/Controllers/Finance/FinancialTransactionController.php:22
 * @route '/pos/finance/transactions'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/pos/finance/transactions',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Finance\FinancialTransactionController::index
 * @see app/Http/Controllers/Finance/FinancialTransactionController.php:22
 * @route '/pos/finance/transactions'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Finance\FinancialTransactionController::index
 * @see app/Http/Controllers/Finance/FinancialTransactionController.php:22
 * @route '/pos/finance/transactions'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Finance\FinancialTransactionController::index
 * @see app/Http/Controllers/Finance/FinancialTransactionController.php:22
 * @route '/pos/finance/transactions'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Finance\FinancialTransactionController::index
 * @see app/Http/Controllers/Finance/FinancialTransactionController.php:22
 * @route '/pos/finance/transactions'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Finance\FinancialTransactionController::index
 * @see app/Http/Controllers/Finance/FinancialTransactionController.php:22
 * @route '/pos/finance/transactions'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Finance\FinancialTransactionController::index
 * @see app/Http/Controllers/Finance/FinancialTransactionController.php:22
 * @route '/pos/finance/transactions'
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
* @see \App\Http\Controllers\Finance\FinancialTransactionController::store
 * @see app/Http/Controllers/Finance/FinancialTransactionController.php:208
 * @route '/pos/finance/transactions'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/pos/finance/transactions',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Finance\FinancialTransactionController::store
 * @see app/Http/Controllers/Finance/FinancialTransactionController.php:208
 * @route '/pos/finance/transactions'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Finance\FinancialTransactionController::store
 * @see app/Http/Controllers/Finance/FinancialTransactionController.php:208
 * @route '/pos/finance/transactions'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Finance\FinancialTransactionController::store
 * @see app/Http/Controllers/Finance/FinancialTransactionController.php:208
 * @route '/pos/finance/transactions'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Finance\FinancialTransactionController::store
 * @see app/Http/Controllers/Finance/FinancialTransactionController.php:208
 * @route '/pos/finance/transactions'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
const transactions = {
    index: Object.assign(index, index),
store: Object.assign(store, store),
}

export default transactions