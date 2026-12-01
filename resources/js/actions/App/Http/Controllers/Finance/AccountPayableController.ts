import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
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
/**
* @see \App\Http\Controllers\Finance\AccountPayableController::recordPayment
 * @see app/Http/Controllers/Finance/AccountPayableController.php:193
 * @route '/pos/finance/payables/{accountPayable}/payments'
 */
export const recordPayment = (args: { accountPayable: number | { id: number } } | [accountPayable: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: recordPayment.url(args, options),
    method: 'post',
})

recordPayment.definition = {
    methods: ["post"],
    url: '/pos/finance/payables/{accountPayable}/payments',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Finance\AccountPayableController::recordPayment
 * @see app/Http/Controllers/Finance/AccountPayableController.php:193
 * @route '/pos/finance/payables/{accountPayable}/payments'
 */
recordPayment.url = (args: { accountPayable: number | { id: number } } | [accountPayable: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return recordPayment.definition.url
            .replace('{accountPayable}', parsedArgs.accountPayable.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Finance\AccountPayableController::recordPayment
 * @see app/Http/Controllers/Finance/AccountPayableController.php:193
 * @route '/pos/finance/payables/{accountPayable}/payments'
 */
recordPayment.post = (args: { accountPayable: number | { id: number } } | [accountPayable: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: recordPayment.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Finance\AccountPayableController::recordPayment
 * @see app/Http/Controllers/Finance/AccountPayableController.php:193
 * @route '/pos/finance/payables/{accountPayable}/payments'
 */
    const recordPaymentForm = (args: { accountPayable: number | { id: number } } | [accountPayable: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: recordPayment.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Finance\AccountPayableController::recordPayment
 * @see app/Http/Controllers/Finance/AccountPayableController.php:193
 * @route '/pos/finance/payables/{accountPayable}/payments'
 */
        recordPaymentForm.post = (args: { accountPayable: number | { id: number } } | [accountPayable: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: recordPayment.url(args, options),
            method: 'post',
        })
    
    recordPayment.form = recordPaymentForm
const AccountPayableController = { index, recordPayment }

export default AccountPayableController