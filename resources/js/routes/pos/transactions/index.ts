import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
import returns from './returns'
/**
* @see \App\Http\Controllers\Pos\TransactionController::index
 * @see app/Http/Controllers/Pos/TransactionController.php:31
 * @route '/pos/transactions'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/pos/transactions',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Pos\TransactionController::index
 * @see app/Http/Controllers/Pos/TransactionController.php:31
 * @route '/pos/transactions'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Pos\TransactionController::index
 * @see app/Http/Controllers/Pos/TransactionController.php:31
 * @route '/pos/transactions'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Pos\TransactionController::index
 * @see app/Http/Controllers/Pos/TransactionController.php:31
 * @route '/pos/transactions'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Pos\TransactionController::index
 * @see app/Http/Controllers/Pos/TransactionController.php:31
 * @route '/pos/transactions'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Pos\TransactionController::index
 * @see app/Http/Controllers/Pos/TransactionController.php:31
 * @route '/pos/transactions'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Pos\TransactionController::index
 * @see app/Http/Controllers/Pos/TransactionController.php:31
 * @route '/pos/transactions'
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
* @see \App\Http\Controllers\Pos\TransactionController::show
 * @see app/Http/Controllers/Pos/TransactionController.php:203
 * @route '/pos/transactions/{transaction}'
 */
export const show = (args: { transaction: number | { id: number } } | [transaction: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/pos/transactions/{transaction}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Pos\TransactionController::show
 * @see app/Http/Controllers/Pos/TransactionController.php:203
 * @route '/pos/transactions/{transaction}'
 */
show.url = (args: { transaction: number | { id: number } } | [transaction: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return show.definition.url
            .replace('{transaction}', parsedArgs.transaction.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Pos\TransactionController::show
 * @see app/Http/Controllers/Pos/TransactionController.php:203
 * @route '/pos/transactions/{transaction}'
 */
show.get = (args: { transaction: number | { id: number } } | [transaction: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Pos\TransactionController::show
 * @see app/Http/Controllers/Pos/TransactionController.php:203
 * @route '/pos/transactions/{transaction}'
 */
show.head = (args: { transaction: number | { id: number } } | [transaction: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Pos\TransactionController::show
 * @see app/Http/Controllers/Pos/TransactionController.php:203
 * @route '/pos/transactions/{transaction}'
 */
    const showForm = (args: { transaction: number | { id: number } } | [transaction: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Pos\TransactionController::show
 * @see app/Http/Controllers/Pos/TransactionController.php:203
 * @route '/pos/transactions/{transaction}'
 */
        showForm.get = (args: { transaction: number | { id: number } } | [transaction: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Pos\TransactionController::show
 * @see app/Http/Controllers/Pos/TransactionController.php:203
 * @route '/pos/transactions/{transaction}'
 */
        showForm.head = (args: { transaction: number | { id: number } } | [transaction: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    show.form = showForm
/**
* @see \App\Http\Controllers\Pos\TransactionController::receipt
 * @see app/Http/Controllers/Pos/TransactionController.php:378
 * @route '/pos/transactions/{transaction}/receipt'
 */
export const receipt = (args: { transaction: number | { id: number } } | [transaction: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: receipt.url(args, options),
    method: 'get',
})

receipt.definition = {
    methods: ["get","head"],
    url: '/pos/transactions/{transaction}/receipt',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Pos\TransactionController::receipt
 * @see app/Http/Controllers/Pos/TransactionController.php:378
 * @route '/pos/transactions/{transaction}/receipt'
 */
receipt.url = (args: { transaction: number | { id: number } } | [transaction: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return receipt.definition.url
            .replace('{transaction}', parsedArgs.transaction.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Pos\TransactionController::receipt
 * @see app/Http/Controllers/Pos/TransactionController.php:378
 * @route '/pos/transactions/{transaction}/receipt'
 */
receipt.get = (args: { transaction: number | { id: number } } | [transaction: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: receipt.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Pos\TransactionController::receipt
 * @see app/Http/Controllers/Pos/TransactionController.php:378
 * @route '/pos/transactions/{transaction}/receipt'
 */
receipt.head = (args: { transaction: number | { id: number } } | [transaction: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: receipt.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Pos\TransactionController::receipt
 * @see app/Http/Controllers/Pos/TransactionController.php:378
 * @route '/pos/transactions/{transaction}/receipt'
 */
    const receiptForm = (args: { transaction: number | { id: number } } | [transaction: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: receipt.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Pos\TransactionController::receipt
 * @see app/Http/Controllers/Pos/TransactionController.php:378
 * @route '/pos/transactions/{transaction}/receipt'
 */
        receiptForm.get = (args: { transaction: number | { id: number } } | [transaction: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: receipt.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Pos\TransactionController::receipt
 * @see app/Http/Controllers/Pos/TransactionController.php:378
 * @route '/pos/transactions/{transaction}/receipt'
 */
        receiptForm.head = (args: { transaction: number | { id: number } } | [transaction: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: receipt.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    receipt.form = receiptForm
/**
* @see \App\Http\Controllers\Pos\TransactionController::voidMethod
 * @see app/Http/Controllers/Pos/TransactionController.php:363
 * @route '/pos/transactions/{transaction}/void'
 */
export const voidMethod = (args: { transaction: number | { id: number } } | [transaction: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: voidMethod.url(args, options),
    method: 'post',
})

voidMethod.definition = {
    methods: ["post"],
    url: '/pos/transactions/{transaction}/void',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Pos\TransactionController::voidMethod
 * @see app/Http/Controllers/Pos/TransactionController.php:363
 * @route '/pos/transactions/{transaction}/void'
 */
voidMethod.url = (args: { transaction: number | { id: number } } | [transaction: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return voidMethod.definition.url
            .replace('{transaction}', parsedArgs.transaction.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Pos\TransactionController::voidMethod
 * @see app/Http/Controllers/Pos/TransactionController.php:363
 * @route '/pos/transactions/{transaction}/void'
 */
voidMethod.post = (args: { transaction: number | { id: number } } | [transaction: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: voidMethod.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Pos\TransactionController::voidMethod
 * @see app/Http/Controllers/Pos/TransactionController.php:363
 * @route '/pos/transactions/{transaction}/void'
 */
    const voidMethodForm = (args: { transaction: number | { id: number } } | [transaction: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: voidMethod.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Pos\TransactionController::voidMethod
 * @see app/Http/Controllers/Pos/TransactionController.php:363
 * @route '/pos/transactions/{transaction}/void'
 */
        voidMethodForm.post = (args: { transaction: number | { id: number } } | [transaction: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: voidMethod.url(args, options),
            method: 'post',
        })
    
    voidMethod.form = voidMethodForm
const transactions = {
    index: Object.assign(index, index),
show: Object.assign(show, show),
receipt: Object.assign(receipt, receipt),
void: Object.assign(voidMethod, voidMethod),
returns: Object.assign(returns, returns),
}

export default transactions