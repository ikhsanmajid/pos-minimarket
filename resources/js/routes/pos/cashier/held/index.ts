import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../../wayfinder'
/**
* @see \App\Http\Controllers\Pos\HeldCartController::index
 * @see app/Http/Controllers/Pos/HeldCartController.php:20
 * @route '/pos/cashier/held'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/pos/cashier/held',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Pos\HeldCartController::index
 * @see app/Http/Controllers/Pos/HeldCartController.php:20
 * @route '/pos/cashier/held'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Pos\HeldCartController::index
 * @see app/Http/Controllers/Pos/HeldCartController.php:20
 * @route '/pos/cashier/held'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Pos\HeldCartController::index
 * @see app/Http/Controllers/Pos/HeldCartController.php:20
 * @route '/pos/cashier/held'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Pos\HeldCartController::index
 * @see app/Http/Controllers/Pos/HeldCartController.php:20
 * @route '/pos/cashier/held'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Pos\HeldCartController::index
 * @see app/Http/Controllers/Pos/HeldCartController.php:20
 * @route '/pos/cashier/held'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Pos\HeldCartController::index
 * @see app/Http/Controllers/Pos/HeldCartController.php:20
 * @route '/pos/cashier/held'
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
* @see \App\Http\Controllers\Pos\HeldCartController::destroy
 * @see app/Http/Controllers/Pos/HeldCartController.php:61
 * @route '/pos/cashier/held/{heldTransaction}'
 */
export const destroy = (args: { heldTransaction: number | { id: number } } | [heldTransaction: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/pos/cashier/held/{heldTransaction}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Pos\HeldCartController::destroy
 * @see app/Http/Controllers/Pos/HeldCartController.php:61
 * @route '/pos/cashier/held/{heldTransaction}'
 */
destroy.url = (args: { heldTransaction: number | { id: number } } | [heldTransaction: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { heldTransaction: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { heldTransaction: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    heldTransaction: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        heldTransaction: typeof args.heldTransaction === 'object'
                ? args.heldTransaction.id
                : args.heldTransaction,
                }

    return destroy.definition.url
            .replace('{heldTransaction}', parsedArgs.heldTransaction.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Pos\HeldCartController::destroy
 * @see app/Http/Controllers/Pos/HeldCartController.php:61
 * @route '/pos/cashier/held/{heldTransaction}'
 */
destroy.delete = (args: { heldTransaction: number | { id: number } } | [heldTransaction: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Pos\HeldCartController::destroy
 * @see app/Http/Controllers/Pos/HeldCartController.php:61
 * @route '/pos/cashier/held/{heldTransaction}'
 */
    const destroyForm = (args: { heldTransaction: number | { id: number } } | [heldTransaction: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Pos\HeldCartController::destroy
 * @see app/Http/Controllers/Pos/HeldCartController.php:61
 * @route '/pos/cashier/held/{heldTransaction}'
 */
        destroyForm.delete = (args: { heldTransaction: number | { id: number } } | [heldTransaction: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const held = {
    index: Object.assign(index, index),
destroy: Object.assign(destroy, destroy),
}

export default held