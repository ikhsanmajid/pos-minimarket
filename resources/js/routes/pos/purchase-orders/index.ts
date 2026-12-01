import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
import payments from './payments'
/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::index
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:38
 * @route '/pos/purchase-orders'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/pos/purchase-orders',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::index
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:38
 * @route '/pos/purchase-orders'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::index
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:38
 * @route '/pos/purchase-orders'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::index
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:38
 * @route '/pos/purchase-orders'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::index
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:38
 * @route '/pos/purchase-orders'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::index
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:38
 * @route '/pos/purchase-orders'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::index
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:38
 * @route '/pos/purchase-orders'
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
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::create
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:227
 * @route '/pos/purchase-orders/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/pos/purchase-orders/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::create
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:227
 * @route '/pos/purchase-orders/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::create
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:227
 * @route '/pos/purchase-orders/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::create
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:227
 * @route '/pos/purchase-orders/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::create
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:227
 * @route '/pos/purchase-orders/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::create
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:227
 * @route '/pos/purchase-orders/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::create
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:227
 * @route '/pos/purchase-orders/create'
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
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::store
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:244
 * @route '/pos/purchase-orders'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/pos/purchase-orders',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::store
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:244
 * @route '/pos/purchase-orders'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::store
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:244
 * @route '/pos/purchase-orders'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::store
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:244
 * @route '/pos/purchase-orders'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::store
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:244
 * @route '/pos/purchase-orders'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::show
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:258
 * @route '/pos/purchase-orders/{purchaseOrder}'
 */
export const show = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/pos/purchase-orders/{purchaseOrder}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::show
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:258
 * @route '/pos/purchase-orders/{purchaseOrder}'
 */
show.url = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { purchaseOrder: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { purchaseOrder: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    purchaseOrder: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        purchaseOrder: typeof args.purchaseOrder === 'object'
                ? args.purchaseOrder.id
                : args.purchaseOrder,
                }

    return show.definition.url
            .replace('{purchaseOrder}', parsedArgs.purchaseOrder.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::show
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:258
 * @route '/pos/purchase-orders/{purchaseOrder}'
 */
show.get = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::show
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:258
 * @route '/pos/purchase-orders/{purchaseOrder}'
 */
show.head = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::show
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:258
 * @route '/pos/purchase-orders/{purchaseOrder}'
 */
    const showForm = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::show
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:258
 * @route '/pos/purchase-orders/{purchaseOrder}'
 */
        showForm.get = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::show
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:258
 * @route '/pos/purchase-orders/{purchaseOrder}'
 */
        showForm.head = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::pdf
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:485
 * @route '/pos/purchase-orders/{purchaseOrder}/pdf'
 */
export const pdf = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pdf.url(args, options),
    method: 'get',
})

pdf.definition = {
    methods: ["get","head"],
    url: '/pos/purchase-orders/{purchaseOrder}/pdf',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::pdf
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:485
 * @route '/pos/purchase-orders/{purchaseOrder}/pdf'
 */
pdf.url = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { purchaseOrder: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { purchaseOrder: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    purchaseOrder: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        purchaseOrder: typeof args.purchaseOrder === 'object'
                ? args.purchaseOrder.id
                : args.purchaseOrder,
                }

    return pdf.definition.url
            .replace('{purchaseOrder}', parsedArgs.purchaseOrder.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::pdf
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:485
 * @route '/pos/purchase-orders/{purchaseOrder}/pdf'
 */
pdf.get = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: pdf.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::pdf
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:485
 * @route '/pos/purchase-orders/{purchaseOrder}/pdf'
 */
pdf.head = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: pdf.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::pdf
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:485
 * @route '/pos/purchase-orders/{purchaseOrder}/pdf'
 */
    const pdfForm = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: pdf.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::pdf
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:485
 * @route '/pos/purchase-orders/{purchaseOrder}/pdf'
 */
        pdfForm.get = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: pdf.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::pdf
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:485
 * @route '/pos/purchase-orders/{purchaseOrder}/pdf'
 */
        pdfForm.head = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: pdf.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    pdf.form = pdfForm
/**
* @see \App\Http\Controllers\Procurement\GoodsReceiptController::receiptPdf
 * @see app/Http/Controllers/Procurement/GoodsReceiptController.php:36
 * @route '/pos/purchase-orders/{purchaseOrder}/receipts/{receipt}/pdf'
 */
export const receiptPdf = (args: { purchaseOrder: number | { id: number }, receipt: number | { id: number } } | [purchaseOrder: number | { id: number }, receipt: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: receiptPdf.url(args, options),
    method: 'get',
})

receiptPdf.definition = {
    methods: ["get","head"],
    url: '/pos/purchase-orders/{purchaseOrder}/receipts/{receipt}/pdf',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Procurement\GoodsReceiptController::receiptPdf
 * @see app/Http/Controllers/Procurement/GoodsReceiptController.php:36
 * @route '/pos/purchase-orders/{purchaseOrder}/receipts/{receipt}/pdf'
 */
receiptPdf.url = (args: { purchaseOrder: number | { id: number }, receipt: number | { id: number } } | [purchaseOrder: number | { id: number }, receipt: number | { id: number } ], options?: RouteQueryOptions) => {
    if (Array.isArray(args)) {
        args = {
                    purchaseOrder: args[0],
                    receipt: args[1],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        purchaseOrder: typeof args.purchaseOrder === 'object'
                ? args.purchaseOrder.id
                : args.purchaseOrder,
                                receipt: typeof args.receipt === 'object'
                ? args.receipt.id
                : args.receipt,
                }

    return receiptPdf.definition.url
            .replace('{purchaseOrder}', parsedArgs.purchaseOrder.toString())
            .replace('{receipt}', parsedArgs.receipt.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Procurement\GoodsReceiptController::receiptPdf
 * @see app/Http/Controllers/Procurement/GoodsReceiptController.php:36
 * @route '/pos/purchase-orders/{purchaseOrder}/receipts/{receipt}/pdf'
 */
receiptPdf.get = (args: { purchaseOrder: number | { id: number }, receipt: number | { id: number } } | [purchaseOrder: number | { id: number }, receipt: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: receiptPdf.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Procurement\GoodsReceiptController::receiptPdf
 * @see app/Http/Controllers/Procurement/GoodsReceiptController.php:36
 * @route '/pos/purchase-orders/{purchaseOrder}/receipts/{receipt}/pdf'
 */
receiptPdf.head = (args: { purchaseOrder: number | { id: number }, receipt: number | { id: number } } | [purchaseOrder: number | { id: number }, receipt: number | { id: number } ], options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: receiptPdf.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Procurement\GoodsReceiptController::receiptPdf
 * @see app/Http/Controllers/Procurement/GoodsReceiptController.php:36
 * @route '/pos/purchase-orders/{purchaseOrder}/receipts/{receipt}/pdf'
 */
    const receiptPdfForm = (args: { purchaseOrder: number | { id: number }, receipt: number | { id: number } } | [purchaseOrder: number | { id: number }, receipt: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: receiptPdf.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Procurement\GoodsReceiptController::receiptPdf
 * @see app/Http/Controllers/Procurement/GoodsReceiptController.php:36
 * @route '/pos/purchase-orders/{purchaseOrder}/receipts/{receipt}/pdf'
 */
        receiptPdfForm.get = (args: { purchaseOrder: number | { id: number }, receipt: number | { id: number } } | [purchaseOrder: number | { id: number }, receipt: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: receiptPdf.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Procurement\GoodsReceiptController::receiptPdf
 * @see app/Http/Controllers/Procurement/GoodsReceiptController.php:36
 * @route '/pos/purchase-orders/{purchaseOrder}/receipts/{receipt}/pdf'
 */
        receiptPdfForm.head = (args: { purchaseOrder: number | { id: number }, receipt: number | { id: number } } | [purchaseOrder: number | { id: number }, receipt: number | { id: number } ], options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: receiptPdf.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    receiptPdf.form = receiptPdfForm
/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::edit
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:518
 * @route '/pos/purchase-orders/{purchaseOrder}/edit'
 */
export const edit = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/pos/purchase-orders/{purchaseOrder}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::edit
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:518
 * @route '/pos/purchase-orders/{purchaseOrder}/edit'
 */
edit.url = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { purchaseOrder: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { purchaseOrder: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    purchaseOrder: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        purchaseOrder: typeof args.purchaseOrder === 'object'
                ? args.purchaseOrder.id
                : args.purchaseOrder,
                }

    return edit.definition.url
            .replace('{purchaseOrder}', parsedArgs.purchaseOrder.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::edit
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:518
 * @route '/pos/purchase-orders/{purchaseOrder}/edit'
 */
edit.get = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::edit
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:518
 * @route '/pos/purchase-orders/{purchaseOrder}/edit'
 */
edit.head = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::edit
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:518
 * @route '/pos/purchase-orders/{purchaseOrder}/edit'
 */
    const editForm = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::edit
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:518
 * @route '/pos/purchase-orders/{purchaseOrder}/edit'
 */
        editForm.get = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::edit
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:518
 * @route '/pos/purchase-orders/{purchaseOrder}/edit'
 */
        editForm.head = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    edit.form = editForm
/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::update
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:590
 * @route '/pos/purchase-orders/{purchaseOrder}'
 */
export const update = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(args, options),
    method: 'post',
})

update.definition = {
    methods: ["post","patch"],
    url: '/pos/purchase-orders/{purchaseOrder}',
} satisfies RouteDefinition<["post","patch"]>

/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::update
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:590
 * @route '/pos/purchase-orders/{purchaseOrder}'
 */
update.url = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { purchaseOrder: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { purchaseOrder: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    purchaseOrder: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        purchaseOrder: typeof args.purchaseOrder === 'object'
                ? args.purchaseOrder.id
                : args.purchaseOrder,
                }

    return update.definition.url
            .replace('{purchaseOrder}', parsedArgs.purchaseOrder.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::update
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:590
 * @route '/pos/purchase-orders/{purchaseOrder}'
 */
update.post = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: update.url(args, options),
    method: 'post',
})
/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::update
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:590
 * @route '/pos/purchase-orders/{purchaseOrder}'
 */
update.patch = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::update
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:590
 * @route '/pos/purchase-orders/{purchaseOrder}'
 */
    const updateForm = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::update
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:590
 * @route '/pos/purchase-orders/{purchaseOrder}'
 */
        updateForm.post = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, options),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::update
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:590
 * @route '/pos/purchase-orders/{purchaseOrder}'
 */
        updateForm.patch = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::destroy
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:598
 * @route '/pos/purchase-orders/{purchaseOrder}'
 */
export const destroy = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/pos/purchase-orders/{purchaseOrder}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::destroy
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:598
 * @route '/pos/purchase-orders/{purchaseOrder}'
 */
destroy.url = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { purchaseOrder: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { purchaseOrder: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    purchaseOrder: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        purchaseOrder: typeof args.purchaseOrder === 'object'
                ? args.purchaseOrder.id
                : args.purchaseOrder,
                }

    return destroy.definition.url
            .replace('{purchaseOrder}', parsedArgs.purchaseOrder.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::destroy
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:598
 * @route '/pos/purchase-orders/{purchaseOrder}'
 */
destroy.delete = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::destroy
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:598
 * @route '/pos/purchase-orders/{purchaseOrder}'
 */
    const destroyForm = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::destroy
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:598
 * @route '/pos/purchase-orders/{purchaseOrder}'
 */
        destroyForm.delete = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::submit
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:609
 * @route '/pos/purchase-orders/{purchaseOrder}/submit'
 */
export const submit = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: submit.url(args, options),
    method: 'post',
})

submit.definition = {
    methods: ["post"],
    url: '/pos/purchase-orders/{purchaseOrder}/submit',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::submit
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:609
 * @route '/pos/purchase-orders/{purchaseOrder}/submit'
 */
submit.url = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { purchaseOrder: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { purchaseOrder: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    purchaseOrder: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        purchaseOrder: typeof args.purchaseOrder === 'object'
                ? args.purchaseOrder.id
                : args.purchaseOrder,
                }

    return submit.definition.url
            .replace('{purchaseOrder}', parsedArgs.purchaseOrder.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::submit
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:609
 * @route '/pos/purchase-orders/{purchaseOrder}/submit'
 */
submit.post = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: submit.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::submit
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:609
 * @route '/pos/purchase-orders/{purchaseOrder}/submit'
 */
    const submitForm = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: submit.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::submit
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:609
 * @route '/pos/purchase-orders/{purchaseOrder}/submit'
 */
        submitForm.post = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: submit.url(args, options),
            method: 'post',
        })
    
    submit.form = submitForm
/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::approve
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:622
 * @route '/pos/purchase-orders/{purchaseOrder}/approve'
 */
export const approve = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approve.url(args, options),
    method: 'post',
})

approve.definition = {
    methods: ["post"],
    url: '/pos/purchase-orders/{purchaseOrder}/approve',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::approve
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:622
 * @route '/pos/purchase-orders/{purchaseOrder}/approve'
 */
approve.url = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { purchaseOrder: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { purchaseOrder: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    purchaseOrder: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        purchaseOrder: typeof args.purchaseOrder === 'object'
                ? args.purchaseOrder.id
                : args.purchaseOrder,
                }

    return approve.definition.url
            .replace('{purchaseOrder}', parsedArgs.purchaseOrder.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::approve
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:622
 * @route '/pos/purchase-orders/{purchaseOrder}/approve'
 */
approve.post = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: approve.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::approve
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:622
 * @route '/pos/purchase-orders/{purchaseOrder}/approve'
 */
    const approveForm = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: approve.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::approve
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:622
 * @route '/pos/purchase-orders/{purchaseOrder}/approve'
 */
        approveForm.post = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: approve.url(args, options),
            method: 'post',
        })
    
    approve.form = approveForm
/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::reject
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:631
 * @route '/pos/purchase-orders/{purchaseOrder}/reject'
 */
export const reject = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reject.url(args, options),
    method: 'post',
})

reject.definition = {
    methods: ["post"],
    url: '/pos/purchase-orders/{purchaseOrder}/reject',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::reject
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:631
 * @route '/pos/purchase-orders/{purchaseOrder}/reject'
 */
reject.url = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { purchaseOrder: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { purchaseOrder: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    purchaseOrder: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        purchaseOrder: typeof args.purchaseOrder === 'object'
                ? args.purchaseOrder.id
                : args.purchaseOrder,
                }

    return reject.definition.url
            .replace('{purchaseOrder}', parsedArgs.purchaseOrder.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::reject
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:631
 * @route '/pos/purchase-orders/{purchaseOrder}/reject'
 */
reject.post = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: reject.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::reject
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:631
 * @route '/pos/purchase-orders/{purchaseOrder}/reject'
 */
    const rejectForm = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: reject.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::reject
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:631
 * @route '/pos/purchase-orders/{purchaseOrder}/reject'
 */
        rejectForm.post = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: reject.url(args, options),
            method: 'post',
        })
    
    reject.form = rejectForm
/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::revise
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:638
 * @route '/pos/purchase-orders/{purchaseOrder}/revise'
 */
export const revise = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: revise.url(args, options),
    method: 'post',
})

revise.definition = {
    methods: ["post"],
    url: '/pos/purchase-orders/{purchaseOrder}/revise',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::revise
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:638
 * @route '/pos/purchase-orders/{purchaseOrder}/revise'
 */
revise.url = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { purchaseOrder: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { purchaseOrder: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    purchaseOrder: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        purchaseOrder: typeof args.purchaseOrder === 'object'
                ? args.purchaseOrder.id
                : args.purchaseOrder,
                }

    return revise.definition.url
            .replace('{purchaseOrder}', parsedArgs.purchaseOrder.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::revise
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:638
 * @route '/pos/purchase-orders/{purchaseOrder}/revise'
 */
revise.post = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: revise.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::revise
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:638
 * @route '/pos/purchase-orders/{purchaseOrder}/revise'
 */
    const reviseForm = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: revise.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::revise
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:638
 * @route '/pos/purchase-orders/{purchaseOrder}/revise'
 */
        reviseForm.post = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: revise.url(args, options),
            method: 'post',
        })
    
    revise.form = reviseForm
/**
* @see \App\Http\Controllers\Procurement\GoodsReceiptController::receive
 * @see app/Http/Controllers/Procurement/GoodsReceiptController.php:23
 * @route '/pos/purchase-orders/{purchaseOrder}/receive'
 */
export const receive = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: receive.url(args, options),
    method: 'post',
})

receive.definition = {
    methods: ["post"],
    url: '/pos/purchase-orders/{purchaseOrder}/receive',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Procurement\GoodsReceiptController::receive
 * @see app/Http/Controllers/Procurement/GoodsReceiptController.php:23
 * @route '/pos/purchase-orders/{purchaseOrder}/receive'
 */
receive.url = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { purchaseOrder: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { purchaseOrder: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    purchaseOrder: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        purchaseOrder: typeof args.purchaseOrder === 'object'
                ? args.purchaseOrder.id
                : args.purchaseOrder,
                }

    return receive.definition.url
            .replace('{purchaseOrder}', parsedArgs.purchaseOrder.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Procurement\GoodsReceiptController::receive
 * @see app/Http/Controllers/Procurement/GoodsReceiptController.php:23
 * @route '/pos/purchase-orders/{purchaseOrder}/receive'
 */
receive.post = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: receive.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Procurement\GoodsReceiptController::receive
 * @see app/Http/Controllers/Procurement/GoodsReceiptController.php:23
 * @route '/pos/purchase-orders/{purchaseOrder}/receive'
 */
    const receiveForm = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: receive.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Procurement\GoodsReceiptController::receive
 * @see app/Http/Controllers/Procurement/GoodsReceiptController.php:23
 * @route '/pos/purchase-orders/{purchaseOrder}/receive'
 */
        receiveForm.post = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: receive.url(args, options),
            method: 'post',
        })
    
    receive.form = receiveForm
/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::closeRemaining
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:668
 * @route '/pos/purchase-orders/{purchaseOrder}/close-remaining'
 */
export const closeRemaining = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: closeRemaining.url(args, options),
    method: 'post',
})

closeRemaining.definition = {
    methods: ["post"],
    url: '/pos/purchase-orders/{purchaseOrder}/close-remaining',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::closeRemaining
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:668
 * @route '/pos/purchase-orders/{purchaseOrder}/close-remaining'
 */
closeRemaining.url = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { purchaseOrder: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { purchaseOrder: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    purchaseOrder: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        purchaseOrder: typeof args.purchaseOrder === 'object'
                ? args.purchaseOrder.id
                : args.purchaseOrder,
                }

    return closeRemaining.definition.url
            .replace('{purchaseOrder}', parsedArgs.purchaseOrder.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::closeRemaining
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:668
 * @route '/pos/purchase-orders/{purchaseOrder}/close-remaining'
 */
closeRemaining.post = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: closeRemaining.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::closeRemaining
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:668
 * @route '/pos/purchase-orders/{purchaseOrder}/close-remaining'
 */
    const closeRemainingForm = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: closeRemaining.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::closeRemaining
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:668
 * @route '/pos/purchase-orders/{purchaseOrder}/close-remaining'
 */
        closeRemainingForm.post = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: closeRemaining.url(args, options),
            method: 'post',
        })
    
    closeRemaining.form = closeRemainingForm
/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::cancel
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:677
 * @route '/pos/purchase-orders/{purchaseOrder}/cancel'
 */
export const cancel = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: cancel.url(args, options),
    method: 'post',
})

cancel.definition = {
    methods: ["post"],
    url: '/pos/purchase-orders/{purchaseOrder}/cancel',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::cancel
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:677
 * @route '/pos/purchase-orders/{purchaseOrder}/cancel'
 */
cancel.url = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { purchaseOrder: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { purchaseOrder: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    purchaseOrder: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        purchaseOrder: typeof args.purchaseOrder === 'object'
                ? args.purchaseOrder.id
                : args.purchaseOrder,
                }

    return cancel.definition.url
            .replace('{purchaseOrder}', parsedArgs.purchaseOrder.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::cancel
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:677
 * @route '/pos/purchase-orders/{purchaseOrder}/cancel'
 */
cancel.post = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: cancel.url(args, options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::cancel
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:677
 * @route '/pos/purchase-orders/{purchaseOrder}/cancel'
 */
    const cancelForm = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: cancel.url(args, options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\Procurement\PurchaseOrderController::cancel
 * @see app/Http/Controllers/Procurement/PurchaseOrderController.php:677
 * @route '/pos/purchase-orders/{purchaseOrder}/cancel'
 */
        cancelForm.post = (args: { purchaseOrder: number | { id: number } } | [purchaseOrder: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: cancel.url(args, options),
            method: 'post',
        })
    
    cancel.form = cancelForm
const purchaseOrders = {
    index: Object.assign(index, index),
create: Object.assign(create, create),
store: Object.assign(store, store),
show: Object.assign(show, show),
pdf: Object.assign(pdf, pdf),
receiptPdf: Object.assign(receiptPdf, receiptPdf),
edit: Object.assign(edit, edit),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
submit: Object.assign(submit, submit),
approve: Object.assign(approve, approve),
reject: Object.assign(reject, reject),
revise: Object.assign(revise, revise),
receive: Object.assign(receive, receive),
payments: Object.assign(payments, payments),
closeRemaining: Object.assign(closeRemaining, closeRemaining),
cancel: Object.assign(cancel, cancel),
}

export default purchaseOrders