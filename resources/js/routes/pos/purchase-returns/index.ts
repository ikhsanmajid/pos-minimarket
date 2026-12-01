import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::index
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:38
 * @route '/pos/purchase-returns'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/pos/purchase-returns',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::index
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:38
 * @route '/pos/purchase-returns'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::index
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:38
 * @route '/pos/purchase-returns'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::index
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:38
 * @route '/pos/purchase-returns'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::index
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:38
 * @route '/pos/purchase-returns'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::index
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:38
 * @route '/pos/purchase-returns'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::index
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:38
 * @route '/pos/purchase-returns'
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
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::searchReceipts
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:171
 * @route '/pos/purchase-returns/search-receipts'
 */
export const searchReceipts = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: searchReceipts.url(options),
    method: 'get',
})

searchReceipts.definition = {
    methods: ["get","head"],
    url: '/pos/purchase-returns/search-receipts',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::searchReceipts
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:171
 * @route '/pos/purchase-returns/search-receipts'
 */
searchReceipts.url = (options?: RouteQueryOptions) => {
    return searchReceipts.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::searchReceipts
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:171
 * @route '/pos/purchase-returns/search-receipts'
 */
searchReceipts.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: searchReceipts.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::searchReceipts
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:171
 * @route '/pos/purchase-returns/search-receipts'
 */
searchReceipts.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: searchReceipts.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::searchReceipts
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:171
 * @route '/pos/purchase-returns/search-receipts'
 */
    const searchReceiptsForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: searchReceipts.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::searchReceipts
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:171
 * @route '/pos/purchase-returns/search-receipts'
 */
        searchReceiptsForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: searchReceipts.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::searchReceipts
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:171
 * @route '/pos/purchase-returns/search-receipts'
 */
        searchReceiptsForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: searchReceipts.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    searchReceipts.form = searchReceiptsForm
/**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::create
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:203
 * @route '/pos/purchase-returns/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/pos/purchase-returns/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::create
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:203
 * @route '/pos/purchase-returns/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::create
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:203
 * @route '/pos/purchase-returns/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::create
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:203
 * @route '/pos/purchase-returns/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::create
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:203
 * @route '/pos/purchase-returns/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::create
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:203
 * @route '/pos/purchase-returns/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::create
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:203
 * @route '/pos/purchase-returns/create'
 */
        createForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    create.form = createForm
/**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::store
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:260
 * @route '/pos/purchase-returns'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/pos/purchase-returns',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::store
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:260
 * @route '/pos/purchase-returns'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::store
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:260
 * @route '/pos/purchase-returns'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::store
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:260
 * @route '/pos/purchase-returns'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::store
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:260
 * @route '/pos/purchase-returns'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::show
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:280
 * @route '/pos/purchase-returns/{purchaseReturn}'
 */
export const show = (args: { purchaseReturn: number | { id: number } } | [purchaseReturn: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/pos/purchase-returns/{purchaseReturn}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::show
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:280
 * @route '/pos/purchase-returns/{purchaseReturn}'
 */
show.url = (args: { purchaseReturn: number | { id: number } } | [purchaseReturn: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { purchaseReturn: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { purchaseReturn: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    purchaseReturn: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        purchaseReturn: typeof args.purchaseReturn === 'object'
                ? args.purchaseReturn.id
                : args.purchaseReturn,
                }

    return show.definition.url
            .replace('{purchaseReturn}', parsedArgs.purchaseReturn.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::show
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:280
 * @route '/pos/purchase-returns/{purchaseReturn}'
 */
show.get = (args: { purchaseReturn: number | { id: number } } | [purchaseReturn: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::show
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:280
 * @route '/pos/purchase-returns/{purchaseReturn}'
 */
show.head = (args: { purchaseReturn: number | { id: number } } | [purchaseReturn: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::show
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:280
 * @route '/pos/purchase-returns/{purchaseReturn}'
 */
    const showForm = (args: { purchaseReturn: number | { id: number } } | [purchaseReturn: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::show
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:280
 * @route '/pos/purchase-returns/{purchaseReturn}'
 */
        showForm.get = (args: { purchaseReturn: number | { id: number } } | [purchaseReturn: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::show
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:280
 * @route '/pos/purchase-returns/{purchaseReturn}'
 */
        showForm.head = (args: { purchaseReturn: number | { id: number } } | [purchaseReturn: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::approve
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:402
 * @route '/pos/purchase-returns/{purchaseReturn}/approve'
 */
export const approve = (args: { purchaseReturn: number | { id: number } } | [purchaseReturn: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approve.url(args, options),
    method: 'post',
})

approve.definition = {
    methods: ["post"],
    url: '/pos/purchase-returns/{purchaseReturn}/approve',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::approve
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:402
 * @route '/pos/purchase-returns/{purchaseReturn}/approve'
 */
approve.url = (args: { purchaseReturn: number | { id: number } } | [purchaseReturn: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { purchaseReturn: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { purchaseReturn: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    purchaseReturn: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        purchaseReturn: typeof args.purchaseReturn === 'object'
                ? args.purchaseReturn.id
                : args.purchaseReturn,
                }

    return approve.definition.url
            .replace('{purchaseReturn}', parsedArgs.purchaseReturn.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::approve
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:402
 * @route '/pos/purchase-returns/{purchaseReturn}/approve'
 */
approve.post = (args: { purchaseReturn: number | { id: number } } | [purchaseReturn: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approve.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::approve
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:402
 * @route '/pos/purchase-returns/{purchaseReturn}/approve'
 */
    const approveForm = (args: { purchaseReturn: number | { id: number } } | [purchaseReturn: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: approve.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::approve
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:402
 * @route '/pos/purchase-returns/{purchaseReturn}/approve'
 */
        approveForm.post = (args: { purchaseReturn: number | { id: number } } | [purchaseReturn: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: approve.url(args, options),
            method: 'post',
        })
    
    approve.form = approveForm
/**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::cancel
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:413
 * @route '/pos/purchase-returns/{purchaseReturn}/cancel'
 */
export const cancel = (args: { purchaseReturn: number | { id: number } } | [purchaseReturn: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: cancel.url(args, options),
    method: 'post',
})

cancel.definition = {
    methods: ["post"],
    url: '/pos/purchase-returns/{purchaseReturn}/cancel',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::cancel
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:413
 * @route '/pos/purchase-returns/{purchaseReturn}/cancel'
 */
cancel.url = (args: { purchaseReturn: number | { id: number } } | [purchaseReturn: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { purchaseReturn: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { purchaseReturn: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    purchaseReturn: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        purchaseReturn: typeof args.purchaseReturn === 'object'
                ? args.purchaseReturn.id
                : args.purchaseReturn,
                }

    return cancel.definition.url
            .replace('{purchaseReturn}', parsedArgs.purchaseReturn.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::cancel
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:413
 * @route '/pos/purchase-returns/{purchaseReturn}/cancel'
 */
cancel.post = (args: { purchaseReturn: number | { id: number } } | [purchaseReturn: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: cancel.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::cancel
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:413
 * @route '/pos/purchase-returns/{purchaseReturn}/cancel'
 */
    const cancelForm = (args: { purchaseReturn: number | { id: number } } | [purchaseReturn: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: cancel.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::cancel
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:413
 * @route '/pos/purchase-returns/{purchaseReturn}/cancel'
 */
        cancelForm.post = (args: { purchaseReturn: number | { id: number } } | [purchaseReturn: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: cancel.url(args, options),
            method: 'post',
        })
    
    cancel.form = cancelForm
/**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::pdf
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:425
 * @route '/pos/purchase-returns/{purchaseReturn}/pdf'
 */
export const pdf = (args: { purchaseReturn: number | { id: number } } | [purchaseReturn: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pdf.url(args, options),
    method: 'get',
})

pdf.definition = {
    methods: ["get","head"],
    url: '/pos/purchase-returns/{purchaseReturn}/pdf',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::pdf
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:425
 * @route '/pos/purchase-returns/{purchaseReturn}/pdf'
 */
pdf.url = (args: { purchaseReturn: number | { id: number } } | [purchaseReturn: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { purchaseReturn: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { purchaseReturn: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    purchaseReturn: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        purchaseReturn: typeof args.purchaseReturn === 'object'
                ? args.purchaseReturn.id
                : args.purchaseReturn,
                }

    return pdf.definition.url
            .replace('{purchaseReturn}', parsedArgs.purchaseReturn.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::pdf
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:425
 * @route '/pos/purchase-returns/{purchaseReturn}/pdf'
 */
pdf.get = (args: { purchaseReturn: number | { id: number } } | [purchaseReturn: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pdf.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::pdf
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:425
 * @route '/pos/purchase-returns/{purchaseReturn}/pdf'
 */
pdf.head = (args: { purchaseReturn: number | { id: number } } | [purchaseReturn: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: pdf.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::pdf
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:425
 * @route '/pos/purchase-returns/{purchaseReturn}/pdf'
 */
    const pdfForm = (args: { purchaseReturn: number | { id: number } } | [purchaseReturn: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: pdf.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::pdf
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:425
 * @route '/pos/purchase-returns/{purchaseReturn}/pdf'
 */
        pdfForm.get = (args: { purchaseReturn: number | { id: number } } | [purchaseReturn: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: pdf.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Procurement\PurchaseReturnController::pdf
 * @see app/Http/Controllers/Procurement/PurchaseReturnController.php:425
 * @route '/pos/purchase-returns/{purchaseReturn}/pdf'
 */
        pdfForm.head = (args: { purchaseReturn: number | { id: number } } | [purchaseReturn: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: pdf.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    pdf.form = pdfForm
const purchaseReturns = {
    index: Object.assign(index, index),
searchReceipts: Object.assign(searchReceipts, searchReceipts),
create: Object.assign(create, create),
store: Object.assign(store, store),
show: Object.assign(show, show),
approve: Object.assign(approve, approve),
cancel: Object.assign(cancel, cancel),
pdf: Object.assign(pdf, pdf),
}

export default purchaseReturns