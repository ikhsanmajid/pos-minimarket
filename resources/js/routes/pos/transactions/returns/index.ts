import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Pos\SalesReturnController::store
 * @see app/Http/Controllers/Pos/SalesReturnController.php:18
 * @route '/pos/transactions/{transaction}/returns'
 */
export const store = (args: { transaction: number | { id: number } } | [transaction: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/pos/transactions/{transaction}/returns',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Pos\SalesReturnController::store
 * @see app/Http/Controllers/Pos/SalesReturnController.php:18
 * @route '/pos/transactions/{transaction}/returns'
 */
store.url = (args: { transaction: number | { id: number } } | [transaction: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { transaction: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { transaction: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    transaction: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        transaction: typeof args.transaction === 'object'
                ? args.transaction.id
                : args.transaction,
                }

    return store.definition.url
            .replace('{transaction}', parsedArgs.transaction.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Pos\SalesReturnController::store
 * @see app/Http/Controllers/Pos/SalesReturnController.php:18
 * @route '/pos/transactions/{transaction}/returns'
 */
store.post = (args: { transaction: number | { id: number } } | [transaction: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Pos\SalesReturnController::store
 * @see app/Http/Controllers/Pos/SalesReturnController.php:18
 * @route '/pos/transactions/{transaction}/returns'
 */
    const storeForm = (args: { transaction: number | { id: number } } | [transaction: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Pos\SalesReturnController::store
 * @see app/Http/Controllers/Pos/SalesReturnController.php:18
 * @route '/pos/transactions/{transaction}/returns'
 */
        storeForm.post = (args: { transaction: number | { id: number } } | [transaction: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(args, options),
            method: 'post',
        })
    
    store.form = storeForm
const returns = {
    store: Object.assign(store, store),
}

export default returns