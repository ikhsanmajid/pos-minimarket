import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Promotions\PromotionController::exclusiveGroups
 * @see app/Http/Controllers/Promotions/PromotionController.php:258
 * @route '/pos/promotions/exclusive-groups'
 */
export const exclusiveGroups = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exclusiveGroups.url(options),
    method: 'get',
})

exclusiveGroups.definition = {
    methods: ["get","head"],
    url: '/pos/promotions/exclusive-groups',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Promotions\PromotionController::exclusiveGroups
 * @see app/Http/Controllers/Promotions/PromotionController.php:258
 * @route '/pos/promotions/exclusive-groups'
 */
exclusiveGroups.url = (options?: RouteQueryOptions) => {
    return exclusiveGroups.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Promotions\PromotionController::exclusiveGroups
 * @see app/Http/Controllers/Promotions/PromotionController.php:258
 * @route '/pos/promotions/exclusive-groups'
 */
exclusiveGroups.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exclusiveGroups.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Promotions\PromotionController::exclusiveGroups
 * @see app/Http/Controllers/Promotions/PromotionController.php:258
 * @route '/pos/promotions/exclusive-groups'
 */
exclusiveGroups.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: exclusiveGroups.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Promotions\PromotionController::exclusiveGroups
 * @see app/Http/Controllers/Promotions/PromotionController.php:258
 * @route '/pos/promotions/exclusive-groups'
 */
    const exclusiveGroupsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: exclusiveGroups.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Promotions\PromotionController::exclusiveGroups
 * @see app/Http/Controllers/Promotions/PromotionController.php:258
 * @route '/pos/promotions/exclusive-groups'
 */
        exclusiveGroupsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exclusiveGroups.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Promotions\PromotionController::exclusiveGroups
 * @see app/Http/Controllers/Promotions/PromotionController.php:258
 * @route '/pos/promotions/exclusive-groups'
 */
        exclusiveGroupsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exclusiveGroups.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    exclusiveGroups.form = exclusiveGroupsForm
/**
* @see \App\Http\Controllers\Promotions\PromotionController::index
 * @see app/Http/Controllers/Promotions/PromotionController.php:31
 * @route '/pos/promotions'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/pos/promotions',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Promotions\PromotionController::index
 * @see app/Http/Controllers/Promotions/PromotionController.php:31
 * @route '/pos/promotions'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Promotions\PromotionController::index
 * @see app/Http/Controllers/Promotions/PromotionController.php:31
 * @route '/pos/promotions'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Promotions\PromotionController::index
 * @see app/Http/Controllers/Promotions/PromotionController.php:31
 * @route '/pos/promotions'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Promotions\PromotionController::index
 * @see app/Http/Controllers/Promotions/PromotionController.php:31
 * @route '/pos/promotions'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Promotions\PromotionController::index
 * @see app/Http/Controllers/Promotions/PromotionController.php:31
 * @route '/pos/promotions'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Promotions\PromotionController::index
 * @see app/Http/Controllers/Promotions/PromotionController.php:31
 * @route '/pos/promotions'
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
* @see \App\Http\Controllers\Promotions\PromotionController::store
 * @see app/Http/Controllers/Promotions/PromotionController.php:283
 * @route '/pos/promotions'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/pos/promotions',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Promotions\PromotionController::store
 * @see app/Http/Controllers/Promotions/PromotionController.php:283
 * @route '/pos/promotions'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Promotions\PromotionController::store
 * @see app/Http/Controllers/Promotions/PromotionController.php:283
 * @route '/pos/promotions'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Promotions\PromotionController::store
 * @see app/Http/Controllers/Promotions/PromotionController.php:283
 * @route '/pos/promotions'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Promotions\PromotionController::store
 * @see app/Http/Controllers/Promotions/PromotionController.php:283
 * @route '/pos/promotions'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Promotions\PromotionController::update
 * @see app/Http/Controllers/Promotions/PromotionController.php:292
 * @route '/pos/promotions/{promotion}'
 */
export const update = (args: { promotion: number | { id: number } } | [promotion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/pos/promotions/{promotion}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\Promotions\PromotionController::update
 * @see app/Http/Controllers/Promotions/PromotionController.php:292
 * @route '/pos/promotions/{promotion}'
 */
update.url = (args: { promotion: number | { id: number } } | [promotion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { promotion: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { promotion: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    promotion: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        promotion: typeof args.promotion === 'object'
                ? args.promotion.id
                : args.promotion,
                }

    return update.definition.url
            .replace('{promotion}', parsedArgs.promotion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Promotions\PromotionController::update
 * @see app/Http/Controllers/Promotions/PromotionController.php:292
 * @route '/pos/promotions/{promotion}'
 */
update.put = (args: { promotion: number | { id: number } } | [promotion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\Promotions\PromotionController::update
 * @see app/Http/Controllers/Promotions/PromotionController.php:292
 * @route '/pos/promotions/{promotion}'
 */
update.patch = (args: { promotion: number | { id: number } } | [promotion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Promotions\PromotionController::update
 * @see app/Http/Controllers/Promotions/PromotionController.php:292
 * @route '/pos/promotions/{promotion}'
 */
    const updateForm = (args: { promotion: number | { id: number } } | [promotion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Promotions\PromotionController::update
 * @see app/Http/Controllers/Promotions/PromotionController.php:292
 * @route '/pos/promotions/{promotion}'
 */
        updateForm.put = (args: { promotion: number | { id: number } } | [promotion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\Promotions\PromotionController::update
 * @see app/Http/Controllers/Promotions/PromotionController.php:292
 * @route '/pos/promotions/{promotion}'
 */
        updateForm.patch = (args: { promotion: number | { id: number } } | [promotion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
/**
* @see \App\Http\Controllers\Promotions\PromotionController::destroy
 * @see app/Http/Controllers/Promotions/PromotionController.php:299
 * @route '/pos/promotions/{promotion}'
 */
export const destroy = (args: { promotion: number | { id: number } } | [promotion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/pos/promotions/{promotion}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Promotions\PromotionController::destroy
 * @see app/Http/Controllers/Promotions/PromotionController.php:299
 * @route '/pos/promotions/{promotion}'
 */
destroy.url = (args: { promotion: number | { id: number } } | [promotion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { promotion: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { promotion: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    promotion: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        promotion: typeof args.promotion === 'object'
                ? args.promotion.id
                : args.promotion,
                }

    return destroy.definition.url
            .replace('{promotion}', parsedArgs.promotion.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Promotions\PromotionController::destroy
 * @see app/Http/Controllers/Promotions/PromotionController.php:299
 * @route '/pos/promotions/{promotion}'
 */
destroy.delete = (args: { promotion: number | { id: number } } | [promotion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Promotions\PromotionController::destroy
 * @see app/Http/Controllers/Promotions/PromotionController.php:299
 * @route '/pos/promotions/{promotion}'
 */
    const destroyForm = (args: { promotion: number | { id: number } } | [promotion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Promotions\PromotionController::destroy
 * @see app/Http/Controllers/Promotions/PromotionController.php:299
 * @route '/pos/promotions/{promotion}'
 */
        destroyForm.delete = (args: { promotion: number | { id: number } } | [promotion: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const promotions = {
    exclusiveGroups: Object.assign(exclusiveGroups, exclusiveGroups),
index: Object.assign(index, index),
store: Object.assign(store, store),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default promotions