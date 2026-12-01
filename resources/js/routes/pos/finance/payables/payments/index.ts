import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Finance\AccountPayableController::store
 * @see app/Http/Controllers/Finance/AccountPayableController.php:193
 * @route '/pos/finance/payables/{accountPayable}/payments'
 */
export const store = (args: { accountPayable: number | { id: number } } | [accountPayable: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/pos/finance/payables/{accountPayable}/payments',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Finance\AccountPayableController::store
 * @see app/Http/Controllers/Finance/AccountPayableController.php:193
 * @route '/pos/finance/payables/{accountPayable}/payments'
 */
store.url = (args: { accountPayable: number | { id: number } } | [accountPayable: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { accountPayable: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { accountPayable: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    accountPayable: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        accountPayable: typeof args.accountPayable === 'object'
                ? args.accountPayable.id
                : args.accountPayable,
                }

    return store.definition.url
            .replace('{accountPayable}', parsedArgs.accountPayable.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Finance\AccountPayableController::store
 * @see app/Http/Controllers/Finance/AccountPayableController.php:193
 * @route '/pos/finance/payables/{accountPayable}/payments'
 */
store.post = (args: { accountPayable: number | { id: number } } | [accountPayable: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Finance\AccountPayableController::store
 * @see app/Http/Controllers/Finance/AccountPayableController.php:193
 * @route '/pos/finance/payables/{accountPayable}/payments'
 */
    const storeForm = (args: { accountPayable: number | { id: number } } | [accountPayable: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Finance\AccountPayableController::store
 * @see app/Http/Controllers/Finance/AccountPayableController.php:193
 * @route '/pos/finance/payables/{accountPayable}/payments'
 */
        storeForm.post = (args: { accountPayable: number | { id: number } } | [accountPayable: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(args, options),
            method: 'post',
        })
    
    store.form = storeForm
const payments = {
    store: Object.assign(store, store),
}

export default payments