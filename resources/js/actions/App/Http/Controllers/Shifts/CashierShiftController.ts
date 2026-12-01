import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../../wayfinder'
/**
* @see \App\Http\Controllers\Shifts\CashierShiftController::index
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:32
 * @route '/pos/shifts'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/pos/shifts',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Shifts\CashierShiftController::index
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:32
 * @route '/pos/shifts'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Shifts\CashierShiftController::index
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:32
 * @route '/pos/shifts'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Shifts\CashierShiftController::index
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:32
 * @route '/pos/shifts'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Shifts\CashierShiftController::index
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:32
 * @route '/pos/shifts'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Shifts\CashierShiftController::index
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:32
 * @route '/pos/shifts'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Shifts\CashierShiftController::index
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:32
 * @route '/pos/shifts'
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
* @see \App\Http\Controllers\Shifts\CashierShiftController::history
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:192
 * @route '/pos/shifts/history'
 */
export const history = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: history.url(options),
    method: 'get',
})

history.definition = {
    methods: ["get","head"],
    url: '/pos/shifts/history',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Shifts\CashierShiftController::history
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:192
 * @route '/pos/shifts/history'
 */
history.url = (options?: RouteQueryOptions) => {
    return history.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Shifts\CashierShiftController::history
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:192
 * @route '/pos/shifts/history'
 */
history.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: history.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Shifts\CashierShiftController::history
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:192
 * @route '/pos/shifts/history'
 */
history.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: history.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Shifts\CashierShiftController::history
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:192
 * @route '/pos/shifts/history'
 */
    const historyForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: history.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Shifts\CashierShiftController::history
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:192
 * @route '/pos/shifts/history'
 */
        historyForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: history.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Shifts\CashierShiftController::history
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:192
 * @route '/pos/shifts/history'
 */
        historyForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: history.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    history.form = historyForm
/**
* @see \App\Http\Controllers\Shifts\CashierShiftController::open
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:483
 * @route '/pos/shifts/open'
 */
export const open = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: open.url(options),
    method: 'post',
})

open.definition = {
    methods: ["post"],
    url: '/pos/shifts/open',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Shifts\CashierShiftController::open
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:483
 * @route '/pos/shifts/open'
 */
open.url = (options?: RouteQueryOptions) => {
    return open.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Shifts\CashierShiftController::open
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:483
 * @route '/pos/shifts/open'
 */
open.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: open.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Shifts\CashierShiftController::open
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:483
 * @route '/pos/shifts/open'
 */
    const openForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: open.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Shifts\CashierShiftController::open
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:483
 * @route '/pos/shifts/open'
 */
        openForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: open.url(options),
            method: 'post',
        })
    
    open.form = openForm
/**
* @see \App\Http\Controllers\Shifts\CashierShiftController::show
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:379
 * @route '/pos/shifts/{cashierShift}'
 */
export const show = (args: { cashierShift: number | { id: number } } | [cashierShift: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/pos/shifts/{cashierShift}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Shifts\CashierShiftController::show
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:379
 * @route '/pos/shifts/{cashierShift}'
 */
show.url = (args: { cashierShift: number | { id: number } } | [cashierShift: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { cashierShift: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { cashierShift: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    cashierShift: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        cashierShift: typeof args.cashierShift === 'object'
                ? args.cashierShift.id
                : args.cashierShift,
                }

    return show.definition.url
            .replace('{cashierShift}', parsedArgs.cashierShift.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Shifts\CashierShiftController::show
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:379
 * @route '/pos/shifts/{cashierShift}'
 */
show.get = (args: { cashierShift: number | { id: number } } | [cashierShift: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Shifts\CashierShiftController::show
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:379
 * @route '/pos/shifts/{cashierShift}'
 */
show.head = (args: { cashierShift: number | { id: number } } | [cashierShift: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Shifts\CashierShiftController::show
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:379
 * @route '/pos/shifts/{cashierShift}'
 */
    const showForm = (args: { cashierShift: number | { id: number } } | [cashierShift: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Shifts\CashierShiftController::show
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:379
 * @route '/pos/shifts/{cashierShift}'
 */
        showForm.get = (args: { cashierShift: number | { id: number } } | [cashierShift: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Shifts\CashierShiftController::show
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:379
 * @route '/pos/shifts/{cashierShift}'
 */
        showForm.head = (args: { cashierShift: number | { id: number } } | [cashierShift: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Shifts\CashierShiftController::storeMovement
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:502
 * @route '/pos/shifts/{cashierShift}/movements'
 */
export const storeMovement = (args: { cashierShift: number | { id: number } } | [cashierShift: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeMovement.url(args, options),
    method: 'post',
})

storeMovement.definition = {
    methods: ["post"],
    url: '/pos/shifts/{cashierShift}/movements',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Shifts\CashierShiftController::storeMovement
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:502
 * @route '/pos/shifts/{cashierShift}/movements'
 */
storeMovement.url = (args: { cashierShift: number | { id: number } } | [cashierShift: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { cashierShift: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { cashierShift: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    cashierShift: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        cashierShift: typeof args.cashierShift === 'object'
                ? args.cashierShift.id
                : args.cashierShift,
                }

    return storeMovement.definition.url
            .replace('{cashierShift}', parsedArgs.cashierShift.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Shifts\CashierShiftController::storeMovement
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:502
 * @route '/pos/shifts/{cashierShift}/movements'
 */
storeMovement.post = (args: { cashierShift: number | { id: number } } | [cashierShift: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: storeMovement.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Shifts\CashierShiftController::storeMovement
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:502
 * @route '/pos/shifts/{cashierShift}/movements'
 */
    const storeMovementForm = (args: { cashierShift: number | { id: number } } | [cashierShift: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: storeMovement.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Shifts\CashierShiftController::storeMovement
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:502
 * @route '/pos/shifts/{cashierShift}/movements'
 */
        storeMovementForm.post = (args: { cashierShift: number | { id: number } } | [cashierShift: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: storeMovement.url(args, options),
            method: 'post',
        })
    
    storeMovement.form = storeMovementForm
/**
* @see \App\Http\Controllers\Shifts\CashierShiftController::close
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:524
 * @route '/pos/shifts/{cashierShift}/close'
 */
export const close = (args: { cashierShift: number | { id: number } } | [cashierShift: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: close.url(args, options),
    method: 'post',
})

close.definition = {
    methods: ["post"],
    url: '/pos/shifts/{cashierShift}/close',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Shifts\CashierShiftController::close
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:524
 * @route '/pos/shifts/{cashierShift}/close'
 */
close.url = (args: { cashierShift: number | { id: number } } | [cashierShift: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { cashierShift: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { cashierShift: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    cashierShift: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        cashierShift: typeof args.cashierShift === 'object'
                ? args.cashierShift.id
                : args.cashierShift,
                }

    return close.definition.url
            .replace('{cashierShift}', parsedArgs.cashierShift.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Shifts\CashierShiftController::close
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:524
 * @route '/pos/shifts/{cashierShift}/close'
 */
close.post = (args: { cashierShift: number | { id: number } } | [cashierShift: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: close.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Shifts\CashierShiftController::close
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:524
 * @route '/pos/shifts/{cashierShift}/close'
 */
    const closeForm = (args: { cashierShift: number | { id: number } } | [cashierShift: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: close.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Shifts\CashierShiftController::close
 * @see app/Http/Controllers/Shifts/CashierShiftController.php:524
 * @route '/pos/shifts/{cashierShift}/close'
 */
        closeForm.post = (args: { cashierShift: number | { id: number } } | [cashierShift: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: close.url(args, options),
            method: 'post',
        })
    
    close.form = closeForm
const CashierShiftController = { index, history, open, show, storeMovement, close }

export default CashierShiftController