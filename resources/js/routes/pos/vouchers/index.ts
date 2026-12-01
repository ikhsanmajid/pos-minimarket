import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Promotions\VoucherController::generateCode
 * @see app/Http/Controllers/Promotions/VoucherController.php:284
 * @route '/pos/vouchers/generate-code'
 */
export const generateCode = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: generateCode.url(options),
    method: 'get',
})

generateCode.definition = {
    methods: ["get","head"],
    url: '/pos/vouchers/generate-code',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Promotions\VoucherController::generateCode
 * @see app/Http/Controllers/Promotions/VoucherController.php:284
 * @route '/pos/vouchers/generate-code'
 */
generateCode.url = (options?: RouteQueryOptions) => {
    return generateCode.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Promotions\VoucherController::generateCode
 * @see app/Http/Controllers/Promotions/VoucherController.php:284
 * @route '/pos/vouchers/generate-code'
 */
generateCode.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: generateCode.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Promotions\VoucherController::generateCode
 * @see app/Http/Controllers/Promotions/VoucherController.php:284
 * @route '/pos/vouchers/generate-code'
 */
generateCode.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: generateCode.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Promotions\VoucherController::generateCode
 * @see app/Http/Controllers/Promotions/VoucherController.php:284
 * @route '/pos/vouchers/generate-code'
 */
    const generateCodeForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: generateCode.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Promotions\VoucherController::generateCode
 * @see app/Http/Controllers/Promotions/VoucherController.php:284
 * @route '/pos/vouchers/generate-code'
 */
        generateCodeForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: generateCode.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Promotions\VoucherController::generateCode
 * @see app/Http/Controllers/Promotions/VoucherController.php:284
 * @route '/pos/vouchers/generate-code'
 */
        generateCodeForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: generateCode.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    generateCode.form = generateCodeForm
/**
* @see \App\Http\Controllers\Promotions\VoucherController::bulk
 * @see app/Http/Controllers/Promotions/VoucherController.php:266
 * @route '/pos/vouchers/bulk'
 */
export const bulk = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: bulk.url(options),
    method: 'post',
})

bulk.definition = {
    methods: ["post"],
    url: '/pos/vouchers/bulk',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Promotions\VoucherController::bulk
 * @see app/Http/Controllers/Promotions/VoucherController.php:266
 * @route '/pos/vouchers/bulk'
 */
bulk.url = (options?: RouteQueryOptions) => {
    return bulk.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Promotions\VoucherController::bulk
 * @see app/Http/Controllers/Promotions/VoucherController.php:266
 * @route '/pos/vouchers/bulk'
 */
bulk.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: bulk.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Promotions\VoucherController::bulk
 * @see app/Http/Controllers/Promotions/VoucherController.php:266
 * @route '/pos/vouchers/bulk'
 */
    const bulkForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: bulk.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Promotions\VoucherController::bulk
 * @see app/Http/Controllers/Promotions/VoucherController.php:266
 * @route '/pos/vouchers/bulk'
 */
        bulkForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: bulk.url(options),
            method: 'post',
        })
    
    bulk.form = bulkForm
/**
* @see \App\Http\Controllers\Promotions\VoucherController::index
 * @see app/Http/Controllers/Promotions/VoucherController.php:30
 * @route '/pos/vouchers'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/pos/vouchers',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Promotions\VoucherController::index
 * @see app/Http/Controllers/Promotions/VoucherController.php:30
 * @route '/pos/vouchers'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Promotions\VoucherController::index
 * @see app/Http/Controllers/Promotions/VoucherController.php:30
 * @route '/pos/vouchers'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Promotions\VoucherController::index
 * @see app/Http/Controllers/Promotions/VoucherController.php:30
 * @route '/pos/vouchers'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Promotions\VoucherController::index
 * @see app/Http/Controllers/Promotions/VoucherController.php:30
 * @route '/pos/vouchers'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Promotions\VoucherController::index
 * @see app/Http/Controllers/Promotions/VoucherController.php:30
 * @route '/pos/vouchers'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Promotions\VoucherController::index
 * @see app/Http/Controllers/Promotions/VoucherController.php:30
 * @route '/pos/vouchers'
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
* @see \App\Http\Controllers\Promotions\VoucherController::store
 * @see app/Http/Controllers/Promotions/VoucherController.php:240
 * @route '/pos/vouchers'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/pos/vouchers',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Promotions\VoucherController::store
 * @see app/Http/Controllers/Promotions/VoucherController.php:240
 * @route '/pos/vouchers'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Promotions\VoucherController::store
 * @see app/Http/Controllers/Promotions/VoucherController.php:240
 * @route '/pos/vouchers'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Promotions\VoucherController::store
 * @see app/Http/Controllers/Promotions/VoucherController.php:240
 * @route '/pos/vouchers'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Promotions\VoucherController::store
 * @see app/Http/Controllers/Promotions/VoucherController.php:240
 * @route '/pos/vouchers'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Promotions\VoucherController::update
 * @see app/Http/Controllers/Promotions/VoucherController.php:249
 * @route '/pos/vouchers/{voucher}'
 */
export const update = (args: { voucher: number | { id: number } } | [voucher: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/pos/vouchers/{voucher}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\Promotions\VoucherController::update
 * @see app/Http/Controllers/Promotions/VoucherController.php:249
 * @route '/pos/vouchers/{voucher}'
 */
update.url = (args: { voucher: number | { id: number } } | [voucher: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { voucher: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { voucher: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    voucher: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        voucher: typeof args.voucher === 'object'
                ? args.voucher.id
                : args.voucher,
                }

    return update.definition.url
            .replace('{voucher}', parsedArgs.voucher.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Promotions\VoucherController::update
 * @see app/Http/Controllers/Promotions/VoucherController.php:249
 * @route '/pos/vouchers/{voucher}'
 */
update.put = (args: { voucher: number | { id: number } } | [voucher: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\Promotions\VoucherController::update
 * @see app/Http/Controllers/Promotions/VoucherController.php:249
 * @route '/pos/vouchers/{voucher}'
 */
update.patch = (args: { voucher: number | { id: number } } | [voucher: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Promotions\VoucherController::update
 * @see app/Http/Controllers/Promotions/VoucherController.php:249
 * @route '/pos/vouchers/{voucher}'
 */
    const updateForm = (args: { voucher: number | { id: number } } | [voucher: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Promotions\VoucherController::update
 * @see app/Http/Controllers/Promotions/VoucherController.php:249
 * @route '/pos/vouchers/{voucher}'
 */
        updateForm.put = (args: { voucher: number | { id: number } } | [voucher: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\Promotions\VoucherController::update
 * @see app/Http/Controllers/Promotions/VoucherController.php:249
 * @route '/pos/vouchers/{voucher}'
 */
        updateForm.patch = (args: { voucher: number | { id: number } } | [voucher: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Promotions\VoucherController::destroy
 * @see app/Http/Controllers/Promotions/VoucherController.php:256
 * @route '/pos/vouchers/{voucher}'
 */
export const destroy = (args: { voucher: number | { id: number } } | [voucher: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/pos/vouchers/{voucher}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Promotions\VoucherController::destroy
 * @see app/Http/Controllers/Promotions/VoucherController.php:256
 * @route '/pos/vouchers/{voucher}'
 */
destroy.url = (args: { voucher: number | { id: number } } | [voucher: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { voucher: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { voucher: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    voucher: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        voucher: typeof args.voucher === 'object'
                ? args.voucher.id
                : args.voucher,
                }

    return destroy.definition.url
            .replace('{voucher}', parsedArgs.voucher.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Promotions\VoucherController::destroy
 * @see app/Http/Controllers/Promotions/VoucherController.php:256
 * @route '/pos/vouchers/{voucher}'
 */
destroy.delete = (args: { voucher: number | { id: number } } | [voucher: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Promotions\VoucherController::destroy
 * @see app/Http/Controllers/Promotions/VoucherController.php:256
 * @route '/pos/vouchers/{voucher}'
 */
    const destroyForm = (args: { voucher: number | { id: number } } | [voucher: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Promotions\VoucherController::destroy
 * @see app/Http/Controllers/Promotions/VoucherController.php:256
 * @route '/pos/vouchers/{voucher}'
 */
        destroyForm.delete = (args: { voucher: number | { id: number } } | [voucher: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const vouchers = {
    generateCode: Object.assign(generateCode, generateCode),
bulk: Object.assign(bulk, bulk),
index: Object.assign(index, index),
store: Object.assign(store, store),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default vouchers