module.exports=[(()=>{"use strict";return["[project]/src/app/featured-products/page.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>FeaturedProductsPage,
    "dynamic",
    ()=>dynamic
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.js [app-rsc] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-rsc] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/sparkles.js [app-rsc] (ecmascript) <export default as Sparkles>");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$product$2f$ProductCard$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/components/product/ProductCard.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$productService$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/productService.ts [app-rsc] (ecmascript)");
;
;
;
;
;
const SORT_OPTIONS = [
    {
        value: 'featured',
        label: 'Featured order'
    },
    {
        value: 'newest',
        label: 'Newest'
    },
    {
        value: 'price-asc',
        label: 'Price: Low to High'
    },
    {
        value: 'price-desc',
        label: 'Price: High to Low'
    },
    {
        value: 'best-selling',
        label: 'Best Selling'
    }
];
function getSingleParam(value) {
    return Array.isArray(value) ? value[0] : value;
}
function getPageHref(page, sort) {
    const search = new URLSearchParams({
        page: String(page),
        sort
    });
    return `/featured-products?${search.toString()}`;
}
const dynamic = 'force-dynamic';
async function FeaturedProductsPage({ searchParams }) {
    const params = await searchParams;
    const requestedPage = Number(getSingleParam(params.page) ?? '1');
    const page = Number.isSafeInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
    const requestedSort = getSingleParam(params.sort);
    const sort = SORT_OPTIONS.some((option)=>option.value === requestedSort) ? requestedSort : 'featured';
    try {
        let result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$productService$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["listProducts"])({
            isFeatured: true,
            page,
            limit: 12,
            sort
        });
        if (result.total > 0 && page > result.totalPages) {
            result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$productService$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["listProducts"])({
                isFeatured: true,
                page: result.totalPages,
                limit: 12,
                sort
            });
        }
        const safePage = Math.min(result.page, result.totalPages);
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            className: "min-h-screen bg-[#FFF8F1] text-[#3B2117]",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
                    className: "border-b border-[#EAD8C6] bg-[#FDF3E7] py-8 sm:py-10",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                                "aria-label": "Breadcrumb",
                                className: "mb-3 flex items-center gap-2 text-xs text-[#7A5B4C]",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/",
                                        className: "hover:text-[#3B2117]",
                                        children: "Home"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/featured-products/page.tsx",
                                        lineNumber: 57,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        "aria-hidden": "true",
                                        children: "/"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/featured-products/page.tsx",
                                        lineNumber: 58,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "font-semibold text-[#3B2117]",
                                        children: "Featured Products"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/featured-products/page.tsx",
                                        lineNumber: 59,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/featured-products/page.tsx",
                                lineNumber: 56,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mb-2 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#8C6D5D]",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                                        className: "h-4 w-4 text-[#B1843B]"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/featured-products/page.tsx",
                                                        lineNumber: 64,
                                                        columnNumber: 19
                                                    }, this),
                                                    "Zarza Jewels & Accessories"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/featured-products/page.tsx",
                                                lineNumber: 63,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                                className: "font-serif text-3xl font-semibold sm:text-4xl",
                                                children: "Featured Products"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/featured-products/page.tsx",
                                                lineNumber: 67,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "mt-2 max-w-xl text-sm text-[#7A5B4C]",
                                                children: "Discover our handpicked selection of women’s jewelry, chosen for every memorable moment."
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/featured-products/page.tsx",
                                                lineNumber: 70,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/featured-products/page.tsx",
                                        lineNumber: 62,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm font-medium text-[#7A5B4C]",
                                        "aria-live": "polite",
                                        children: [
                                            result.total,
                                            " ",
                                            result.total === 1 ? 'piece' : 'pieces'
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/featured-products/page.tsx",
                                        lineNumber: 75,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/featured-products/page.tsx",
                                lineNumber: 61,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/featured-products/page.tsx",
                        lineNumber: 55,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/src/app/featured-products/page.tsx",
                    lineNumber: 54,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    className: "mx-auto max-w-[1380px] px-4 py-8 sm:px-6 lg:px-8 lg:py-10",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                action: "/featured-products",
                                method: "get",
                                className: "flex items-center gap-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                        type: "hidden",
                                        name: "page",
                                        value: "1"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/featured-products/page.tsx",
                                        lineNumber: 85,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                                        htmlFor: "featured-sort",
                                        className: "text-sm font-medium text-[#5A3E31]",
                                        children: "Sort by"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/featured-products/page.tsx",
                                        lineNumber: 86,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                                        id: "featured-sort",
                                        name: "sort",
                                        defaultValue: sort,
                                        className: "rounded-lg border border-[#E4D5C7] bg-white px-3 py-2 text-sm text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none",
                                        children: SORT_OPTIONS.map((option)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                                                value: option.value,
                                                children: option.label
                                            }, option.value, false, {
                                                fileName: "[project]/src/app/featured-products/page.tsx",
                                                lineNumber: 96,
                                                columnNumber: 19
                                            }, this))
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/featured-products/page.tsx",
                                        lineNumber: 89,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        type: "submit",
                                        className: "rounded-lg bg-[#5A2E1B] px-4 py-2 text-sm font-semibold text-[#FFF8F1] transition hover:bg-[#462214]",
                                        children: "Apply"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/featured-products/page.tsx",
                                        lineNumber: 101,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/featured-products/page.tsx",
                                lineNumber: 84,
                                columnNumber: 13
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/src/app/featured-products/page.tsx",
                            lineNumber: 83,
                            columnNumber: 11
                        }, this),
                        result.products.length > 0 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Fragment"], {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-2 gap-3.5 sm:gap-5 md:grid-cols-3 lg:grid-cols-4",
                                    children: result.products.map((product)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$product$2f$ProductCard$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ProductCard"], {
                                            product: product,
                                            showBadge: true
                                        }, product.id, false, {
                                            fileName: "[project]/src/app/featured-products/page.tsx",
                                            lineNumber: 114,
                                            columnNumber: 19
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/src/app/featured-products/page.tsx",
                                    lineNumber: 112,
                                    columnNumber: 15
                                }, this),
                                result.totalPages > 1 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                                    "aria-label": "Featured products pages",
                                    className: "mt-10 flex items-center justify-center gap-3",
                                    children: [
                                        safePage > 1 ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                            href: getPageHref(safePage - 1, sort),
                                            className: "inline-flex items-center gap-1 rounded-lg border border-[#E4D5C7] px-3 py-2 text-sm font-medium text-[#5A2E1B] hover:bg-[#FAF4ED]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                                                    className: "h-4 w-4"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/featured-products/page.tsx",
                                                    lineNumber: 127,
                                                    columnNumber: 23
                                                }, this),
                                                "Previous"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/featured-products/page.tsx",
                                            lineNumber: 123,
                                            columnNumber: 21
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "inline-flex items-center gap-1 rounded-lg border border-[#E4D5C7] px-3 py-2 text-sm text-[#9B7F71]",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                                                    className: "h-4 w-4"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/featured-products/page.tsx",
                                                    lineNumber: 132,
                                                    columnNumber: 23
                                                }, this),
                                                "Previous"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/featured-products/page.tsx",
                                            lineNumber: 131,
                                            columnNumber: 21
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-sm tabular-nums text-[#7A5B4C]",
                                            children: [
                                                "Page ",
                                                safePage,
                                                " of ",
                                                result.totalPages
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/featured-products/page.tsx",
                                            lineNumber: 136,
                                            columnNumber: 19
                                        }, this),
                                        safePage < result.totalPages ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                            href: getPageHref(safePage + 1, sort),
                                            className: "inline-flex items-center gap-1 rounded-lg border border-[#E4D5C7] px-3 py-2 text-sm font-medium text-[#5A2E1B] hover:bg-[#FAF4ED]",
                                            children: [
                                                "Next",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                    className: "h-4 w-4"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/featured-products/page.tsx",
                                                    lineNumber: 145,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/featured-products/page.tsx",
                                            lineNumber: 140,
                                            columnNumber: 21
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "inline-flex items-center gap-1 rounded-lg border border-[#E4D5C7] px-3 py-2 text-sm text-[#9B7F71]",
                                            children: [
                                                "Next",
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                    className: "h-4 w-4"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/featured-products/page.tsx",
                                                    lineNumber: 150,
                                                    columnNumber: 23
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/featured-products/page.tsx",
                                            lineNumber: 148,
                                            columnNumber: 21
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/featured-products/page.tsx",
                                    lineNumber: 118,
                                    columnNumber: 17
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/featured-products/page.tsx",
                            lineNumber: 111,
                            columnNumber: 13
                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "rounded-2xl border border-[#EAD8C6] bg-white px-6 py-16 text-center",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$sparkles$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__default__as__Sparkles$3e$__["Sparkles"], {
                                    className: "mx-auto h-8 w-8 text-[#B1843B]"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/featured-products/page.tsx",
                                    lineNumber: 158,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "mt-4 font-serif text-2xl font-semibold",
                                    children: "No featured pieces yet"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/featured-products/page.tsx",
                                    lineNumber: 159,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "mx-auto mt-2 max-w-md text-sm text-[#7A5B4C]",
                                    children: "Our featured collection is being curated. Explore the full women’s jewelry collection in the meantime."
                                }, void 0, false, {
                                    fileName: "[project]/src/app/featured-products/page.tsx",
                                    lineNumber: 160,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                    href: "/shop",
                                    className: "mt-6 inline-flex rounded-lg bg-[#5A2E1B] px-5 py-2.5 text-sm font-semibold text-[#FFF8F1] hover:bg-[#462214]",
                                    children: "Shop Jewelry"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/featured-products/page.tsx",
                                    lineNumber: 164,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/featured-products/page.tsx",
                            lineNumber: 157,
                            columnNumber: 13
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/featured-products/page.tsx",
                    lineNumber: 82,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/featured-products/page.tsx",
            lineNumber: 53,
            columnNumber: 7
        }, this);
    } catch (error) {
        console.error('Failed to load featured products.', error);
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
            className: "min-h-screen bg-[#FFF8F1] px-4 py-16 text-center text-[#3B2117]",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                    className: "font-serif text-3xl font-semibold",
                    children: "Featured Products"
                }, void 0, false, {
                    fileName: "[project]/src/app/featured-products/page.tsx",
                    lineNumber: 179,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    role: "alert",
                    className: "mx-auto mt-4 max-w-xl text-sm text-[#8B3027]",
                    children: "We could not load featured products. Please try again in a moment."
                }, void 0, false, {
                    fileName: "[project]/src/app/featured-products/page.tsx",
                    lineNumber: 180,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                    href: "/",
                    className: "mt-6 inline-flex text-sm font-semibold text-[#5A2E1B] underline",
                    children: "Return to Home"
                }, void 0, false, {
                    fileName: "[project]/src/app/featured-products/page.tsx",
                    lineNumber: 183,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/featured-products/page.tsx",
            lineNumber: 178,
            columnNumber: 7
        }, this);
    }
}
}),"[project]/src/components/product/ProductCard.tsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ProductCard",
    ()=>ProductCard
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const ProductCard = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call ProductCard() from the server but ProductCard is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/src/components/product/ProductCard.tsx", "ProductCard");
}),"[project]/src/components/product/ProductCard.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$product$2f$ProductCard$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/src/components/product/ProductCard.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$components$2f$product$2f$ProductCard$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/src/data/catalog.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "BLOG_POSTS",
    ()=>BLOG_POSTS,
    "CATEGORIES",
    ()=>CATEGORIES,
    "COLLECTIONS",
    ()=>COLLECTIONS,
    "CUSTOMER_REVIEWS",
    ()=>CUSTOMER_REVIEWS,
    "HOME_CATEGORY_SLUGS",
    ()=>HOME_CATEGORY_SLUGS,
    "IMAGES",
    ()=>IMAGES,
    "PAKISTAN_CITIES",
    ()=>PAKISTAN_CITIES,
    "PRODUCTS",
    ()=>PRODUCTS,
    "formatPkr",
    ()=>formatPkr,
    "getDiscountPercent",
    ()=>getDiscountPercent
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalogRules$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/catalogRules.ts [app-rsc] (ecmascript)");
;
const IMAGES = {
    zarzaHeroBridal: '/images/zarza_hero_bridal_1796748249334.jpg',
    zarzaBagHandbag: '/images/zarza_bag_handbag_1796748248551.jpg',
    zarzaHairBowClip: '/images/zarza_hair_bow_clip_1796748249175.jpg',
    zarzaPerfumeFragrance: '/images/zarza_perfume_fragrance_1796748249650.jpg',
    zarzaWatchSunglasses: '/images/zarza_watch_sunglasses_1796748249474.jpg',
    zarzaGiftBox: '/images/zarza_gift_box_1796748250198.jpg',
    heroBridal: '/images/hero_bridal_gold_set_1796227151793.jpg',
    jhumkaEarrings: '/images/gold_jhumka_earrings_1796227151935.jpg',
    diamondRing: '/images/diamond_gold_ring_1796227152462.jpg',
    banglesStack: '/images/gold_bangles_stack_1796227152887.jpg',
    mensSignet: '/images/mens_signet_chain_1796227152695.jpg',
    coupleGift: '/images/couple_rings_gift_box_1796227154377.jpg'
};
const ALL_CATEGORIES = [
    {
        slug: 'jewelry',
        name: 'Jewelry',
        tagline: 'Pearl jhumkas, royal stone necklaces, bangles, and statement rings',
        audience: 'Women',
        image: IMAGES.heroBridal
    },
    {
        slug: 'bags-purses',
        name: 'Bags & Purses',
        tagline: 'Structured mocha totes, evening clutches, and daily leather bags',
        audience: 'Women',
        image: IMAGES.zarzaBagHandbag
    },
    {
        slug: 'hair-accessories',
        name: 'Hair Accessories',
        tagline: 'Chocolate satin bows, pearl pins, and crystal butterfly claw clips',
        audience: 'Women',
        image: IMAGES.zarzaHairBowClip
    },
    {
        slug: 'beauty-fragrance',
        name: 'Beauty & Fragrance',
        tagline: 'Warm amber rose scents and signature velvet vanity mists',
        audience: 'Women',
        image: IMAGES.zarzaPerfumeFragrance
    },
    {
        slug: 'fashion-accessories',
        name: 'Fashion Accessories',
        tagline: 'Rose-gold timepieces, tortoiseshell eyewear, and silk accents',
        audience: 'Women',
        image: IMAGES.zarzaWatchSunglasses
    },
    {
        slug: 'gift-collections',
        name: 'Gift Collections',
        tagline: 'Ribboned ivory keepsake boxes curated for Eid, Nikah, and birthdays',
        audience: 'Curated',
        image: IMAGES.zarzaGiftBox
    },
    {
        slug: 'womens-jewellery',
        name: "Women's Jewelry",
        tagline: 'Bridal chokers, solitaire rings, and gold-plated heirlooms',
        audience: 'Women',
        image: IMAGES.heroBridal
    },
    {
        slug: 'rings',
        name: 'Rings',
        tagline: 'Stone halos, adjustable cocktail rings, and stackable bands',
        audience: 'Women',
        parentCategory: {
            slug: 'jewelry',
            name: 'Jewelry'
        },
        image: IMAGES.diamondRing
    },
    {
        slug: 'earrings',
        name: 'Earrings',
        tagline: 'Pearl jhumkas, bow drops, and everyday stud pairings',
        audience: 'Women',
        parentCategory: {
            slug: 'jewelry',
            name: 'Jewelry'
        },
        image: IMAGES.jhumkaEarrings
    },
    {
        slug: 'necklaces',
        name: 'Necklaces',
        tagline: 'Bridal stone chokers and delicate layered collarbone pendants',
        audience: 'Women',
        parentCategory: {
            slug: 'jewelry',
            name: 'Jewelry'
        },
        image: IMAGES.heroBridal
    },
    {
        slug: 'bangles',
        name: 'Bangles & Bracelets',
        tagline: 'Diamond-cut stone bangles and sculpted gold cuffs',
        audience: 'Women',
        parentCategory: {
            slug: 'jewelry',
            name: 'Jewelry'
        },
        image: IMAGES.banglesStack
    },
    {
        slug: 'gift-collection',
        name: 'Gifts',
        tagline: 'Presentation-boxed keepsakes for weddings and milestones',
        audience: 'Curated',
        image: IMAGES.zarzaGiftBox
    }
];
const CATEGORIES = ALL_CATEGORIES.filter((category)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalogRules$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isWomensJewelryCategorySlug"])(category.slug));
const HOME_CATEGORY_SLUGS = [
    'jewelry',
    'womens-jewellery',
    'rings',
    'earrings',
    'necklaces',
    'bangles'
];
const COLLECTIONS = [
    {
        slug: 'bridal-atelier',
        title: 'Bridal Collection',
        subtitle: 'For your special day — polki chokers, pearl jhumkas & bridal sets',
        description: 'Designed in Pakistan for Mehndi, Nikah, Barat, and Walima ceremonies, balancing heritage artistry with featherlight wearability.',
        image: IMAGES.heroBridal,
        pieceCount: 24
    },
    {
        slug: 'royal-heritage-kundan',
        title: 'Heritage Jhumkas & Bangles',
        subtitle: 'Hand-set pearl drops and diamond-style kadas',
        description: 'Inspired by classic South Asian filigree and floral latticework, crafted in rich champagne gold finishes.',
        image: IMAGES.banglesStack,
        pieceCount: 18
    },
    {
        slug: 'everyday-fine-gold',
        title: 'Everyday Fine Gold',
        subtitle: 'Elegant rings, bracelets, and necklaces for everyday wear',
        description: 'Effortless daily essentials curated for university, office, and evening dinners across Lahore, Karachi, and Islamabad.',
        image: IMAGES.diamondRing,
        pieceCount: 32
    }
];
const RAW_PRODUCTS = [
    // --- 5 NEW ARRIVALS (matching reference screenshot) ---
    {
        id: 'zar-01',
        slug: 'elegant-pearl-jhumka',
        name: 'Elegant Pearl Jhumka',
        category: 'jewelry',
        categoryLabel: 'Jewelry',
        secondaryCategories: [
            'earrings',
            'womens-jewellery'
        ],
        collection: 'royal-heritage-kundan',
        audience: 'her',
        gender: 'Women',
        productType: 'Pearl',
        pricePkr: 2499,
        oldPricePkr: 3199,
        rating: 4.9,
        reviewCount: 48,
        releaseOrder: 20,
        salesRank: 92,
        image: IMAGES.jhumkaEarrings,
        gallery: [
            IMAGES.jhumkaEarrings,
            IMAGES.heroBridal
        ],
        purityOptions: [
            'Champagne Gold Plated',
            'Antique Gold Finish'
        ],
        sizeOptions: [
            'Standard Drop (5.5 cm)'
        ],
        weightGrams: '22.0 g (Pair)',
        shortDescription: 'Handcrafted champagne-gold filigree jhumkas finished with clustered freshwater-style pearl drops.',
        description: 'Lightweight festive jhumka earrings featuring intricate dome beadwork and delicate pearl tassels designed for all-day comfort at Eid and wedding gatherings.',
        craftsmanshipNotes: [
            'Nickel-free hypoallergenic push backs',
            'Double-strung ivory pearl fringe',
            'Anti-tarnish lacquer seal for humid climates'
        ],
        isNewArrival: true,
        inStock: true,
        badge: 'New',
        tag: 'New'
    },
    {
        id: 'zar-02',
        slug: 'royal-stone-necklace',
        name: 'Royal Stone Necklace',
        category: 'jewelry',
        categoryLabel: 'Jewelry',
        secondaryCategories: [
            'necklaces',
            'womens-jewellery'
        ],
        collection: 'bridal-atelier',
        audience: 'her',
        gender: 'Women',
        productType: 'Polki & Kundan',
        pricePkr: 3999,
        oldPricePkr: 5499,
        rating: 5.0,
        reviewCount: 64,
        releaseOrder: 19,
        salesRank: 95,
        image: IMAGES.heroBridal,
        gallery: [
            IMAGES.heroBridal,
            IMAGES.jhumkaEarrings
        ],
        purityOptions: [
            'Champagne Gold + Pearl',
            'Kundan Ivory Finish'
        ],
        sizeOptions: [
            'Adjustable Dori (15–20 in)'
        ],
        weightGrams: '54.0 g',
        shortDescription: 'Regal multi-strand bridal stone collar accented with luminous teardrop pearls and floral medallions.',
        description: 'Designed as an effortless statement piece for Barat, Walima, and festive dinners, featuring hand-set crystal stones and matching adjustable silk dori.',
        craftsmanshipNotes: [
            'Flexible articulated links sit flat on collarbone',
            'Soft velvet backing for skin comfort',
            'Includes STARRY keepsake pouch'
        ],
        isNewArrival: true,
        inStock: true,
        badge: 'Hot',
        tag: 'Hot'
    },
    {
        id: 'zar-03',
        slug: 'diamond-style-bangles',
        name: 'Diamond Style Bangles',
        category: 'jewelry',
        categoryLabel: 'Jewelry',
        secondaryCategories: [
            'bangles',
            'womens-jewellery'
        ],
        collection: 'royal-heritage-kundan',
        audience: 'her',
        gender: 'Women',
        productType: 'Diamond & Gemstone',
        pricePkr: 2999,
        oldPricePkr: 3999,
        rating: 4.9,
        reviewCount: 39,
        releaseOrder: 18,
        salesRank: 88,
        image: IMAGES.banglesStack,
        gallery: [
            IMAGES.banglesStack,
            IMAGES.diamondRing
        ],
        purityOptions: [
            'Champagne Gold Zircon',
            'Rose Gold Zircon'
        ],
        sizeOptions: [
            '2.2 (S)',
            '2.4 (M)',
            '2.6 (L)'
        ],
        weightGrams: '34.5 g (Pair)',
        shortDescription: 'Faceted cubic zirconia kadas set in sculpted gold-tone metalwork for brilliant evening sparkle.',
        description: 'Precision-cut crystal stones set along smooth bevelled bangles that pair beautifully stacked or worn solo with formal eastern and western attire.',
        craftsmanshipNotes: [
            'Hinged hidden clasp for easy wear',
            'AAA-grade faceted zircon stones',
            'Scratch-resistant mirror interior'
        ],
        isNewArrival: true,
        inStock: true,
        badge: 'New',
        tag: 'New'
    },
    {
        id: 'zar-04',
        slug: 'bow-pearl-earrings',
        name: 'Bow Pearl Earrings',
        category: 'jewelry',
        categoryLabel: 'Jewelry',
        secondaryCategories: [
            'earrings',
            'gift-collections'
        ],
        collection: 'everyday-fine-gold',
        audience: 'her',
        gender: 'Women',
        productType: 'Pearl',
        pricePkr: 1499,
        oldPricePkr: 1999,
        rating: 4.8,
        reviewCount: 31,
        releaseOrder: 17,
        salesRank: 84,
        image: IMAGES.jhumkaEarrings,
        gallery: [
            IMAGES.jhumkaEarrings,
            IMAGES.zarzaGiftBox
        ],
        purityOptions: [
            '18K Gold Plated',
            'Champagne Rose'
        ],
        sizeOptions: [
            'Compact Drop (3.2 cm)'
        ],
        weightGrams: '11.4 g (Pair)',
        shortDescription: 'Dainty crystal bow studs suspending mini pearl bells for soft, feminine everyday charm.',
        description: 'A charming modern twist on classic Pakistani jhumkis, featuring micro-pavé bow tops and luminous ivory pearl drops ideal for brunches and gifting.',
        craftsmanshipNotes: [
            'Featherlight 11.4g pair weight',
            'Micro-pavé crystal bow setting',
            'Gift-ready velvet card backing'
        ],
        isNewArrival: true,
        inStock: true,
        badge: 'Sale',
        tag: 'Sale'
    },
    {
        id: 'zar-05',
        slug: 'golden-bracelet',
        name: 'Golden Bracelet',
        category: 'jewelry',
        categoryLabel: 'Jewelry',
        secondaryCategories: [
            'bangles',
            'womens-jewellery'
        ],
        collection: 'everyday-fine-gold',
        audience: 'her',
        gender: 'Women',
        productType: '18K Gold',
        pricePkr: 1999,
        oldPricePkr: 2499,
        rating: 4.8,
        reviewCount: 27,
        releaseOrder: 16,
        salesRank: 81,
        image: IMAGES.banglesStack,
        gallery: [
            IMAGES.banglesStack,
            IMAGES.zarzaWatchSunglasses
        ],
        purityOptions: [
            '18K Yellow Gold Tone',
            'Rose Gold Tone'
        ],
        sizeOptions: [
            '16 cm',
            '17.5 cm',
            'Adjustable'
        ],
        weightGrams: '14.2 g',
        shortDescription: 'Sculpted floral-cut golden cuff bracelet accented with delicate shimmer stones.',
        description: 'Designed to stack seamlessly beside your everyday watch, this slender bracelet offers warm champagne brilliance with a secure click-lock clasp.',
        craftsmanshipNotes: [
            'Water-resistant PVD gold finish',
            'Secure oval spring clasp',
            'Smooth rounded comfort edges'
        ],
        isNewArrival: true,
        inStock: true
    },
    // --- 5 BEST SELLERS (matching reference screenshot) ---
    {
        id: 'zar-06',
        slug: 'luxury-watch',
        name: 'Luxury Watch',
        category: 'fashion-accessories',
        categoryLabel: 'Fashion Accessories',
        secondaryCategories: [
            'gift-collections'
        ],
        collection: 'everyday-fine-gold',
        audience: 'her',
        gender: 'Women',
        productType: '18K Gold',
        pricePkr: 4999,
        oldPricePkr: 6399,
        rating: 4.9,
        reviewCount: 89,
        releaseOrder: 15,
        salesRank: 99,
        image: IMAGES.zarzaWatchSunglasses,
        gallery: [
            IMAGES.zarzaWatchSunglasses,
            IMAGES.zarzaGiftBox
        ],
        purityOptions: [
            'Rose Gold / Obsidian Dial',
            'Champagne / Ivory Dial'
        ],
        sizeOptions: [
            'Adjustable Link Strap'
        ],
        weightGrams: '64.0 g',
        shortDescription: 'Sunburst dark-dial ladies wristwatch with rose-gold link bracelet and mineral crystal glass.',
        description: 'Precision quartz movement encased in a slim rose-gold plated bezel, paired with classic baton hour markers for timeless office-to-evening elegance.',
        craftsmanshipNotes: [
            'Japanese quartz movement with 1-year warranty',
            'Scratch-resistant mineral crystal dial',
            'Complimentary link-adjustment pin included'
        ],
        isBestSeller: true,
        inStock: true,
        tag: 'Best Seller'
    },
    {
        id: 'zar-07',
        slug: 'stylish-handbag',
        name: 'Stylish Handbag',
        category: 'bags-purses',
        categoryLabel: 'Bags & Purses',
        secondaryCategories: [
            'fashion-accessories'
        ],
        collection: 'everyday-fine-gold',
        audience: 'her',
        gender: 'Women',
        productType: '18K Gold',
        pricePkr: 5499,
        oldPricePkr: 7499,
        rating: 4.9,
        reviewCount: 74,
        releaseOrder: 14,
        salesRank: 97,
        image: IMAGES.zarzaBagHandbag,
        gallery: [
            IMAGES.zarzaBagHandbag,
            IMAGES.zarzaGiftBox
        ],
        purityOptions: [
            'Warm Mocha Tan',
            'Ivory Cream'
        ],
        sizeOptions: [
            'Medium Tote (29 × 21 cm)'
        ],
        weightGrams: '540 g',
        shortDescription: 'Structured pebbled vegan-leather handbag with champagne gold turn-lock clasp and detachable strap.',
        description: 'Roomy enough for daily essentials while holding a sharp architectural silhouette. Features twin top handles, zippered divider pocket, and soft suede-touch lining.',
        craftsmanshipNotes: [
            'Brushed gold-tone turn-lock hardware',
            'Detachable crossbody strap included',
            'Protective metal base studs'
        ],
        isBestSeller: true,
        inStock: true,
        tag: 'Best Seller'
    },
    {
        id: 'zar-08',
        slug: 'butterfly-hair-clip',
        name: 'Butterfly Hair Clip',
        category: 'hair-accessories',
        categoryLabel: 'Hair Accessories',
        secondaryCategories: [
            'gift-collections'
        ],
        collection: 'everyday-fine-gold',
        audience: 'her',
        gender: 'Women',
        productType: 'Diamond & Gemstone',
        pricePkr: 999,
        oldPricePkr: 1499,
        rating: 4.9,
        reviewCount: 112,
        releaseOrder: 13,
        salesRank: 96,
        image: IMAGES.zarzaHairBowClip,
        gallery: [
            IMAGES.zarzaHairBowClip,
            IMAGES.zarzaGiftBox
        ],
        purityOptions: [
            'Champagne Crystal',
            'Antique Pearl'
        ],
        sizeOptions: [
            'Medium Claw (8.5 cm)'
        ],
        weightGrams: '28.0 g',
        shortDescription: 'Delicate openwork gold butterfly claw clip encrusted with shimmering crystals for effortless updos.',
        description: 'Engineered with a strong concealed spring that holds thick or fine hair comfortably without tugging, adding luminous bridal-inspired detail to half-up hairstyles.',
        craftsmanshipNotes: [
            'High-tension rustproof metal spring',
            'Hand-set crystal wing filigree',
            'Rounded interior teeth prevent snags'
        ],
        isBestSeller: true,
        inStock: true,
        tag: 'Best Seller'
    },
    {
        id: 'zar-09',
        slug: 'choker-necklace',
        name: 'Choker Necklace',
        category: 'jewelry',
        categoryLabel: 'Jewelry',
        secondaryCategories: [
            'necklaces',
            'womens-jewellery'
        ],
        collection: 'bridal-atelier',
        audience: 'her',
        gender: 'Women',
        productType: 'Polki & Kundan',
        pricePkr: 3499,
        oldPricePkr: 4499,
        rating: 4.9,
        reviewCount: 57,
        releaseOrder: 12,
        salesRank: 94,
        image: IMAGES.heroBridal,
        gallery: [
            IMAGES.heroBridal,
            IMAGES.banglesStack
        ],
        purityOptions: [
            'Champagne Gold Kundan',
            'Pearl Ivory'
        ],
        sizeOptions: [
            'Adjustable Collar'
        ],
        weightGrams: '48.0 g',
        shortDescription: 'Closely fitted scalloped choker woven with kundan-cut stones and warm gold bead edging.',
        description: 'A classic festive choker crafted to elevate organza, silk, and velvet ensembles with rich heritage detail and seamless collarbone contour.',
        craftsmanshipNotes: [
            'Hand-strung braided dori closure',
            'Polished bezel settings catch candlelight',
            'Includes matching stud earrings'
        ],
        isBestSeller: true,
        inStock: true,
        tag: 'Best Seller'
    },
    {
        id: 'zar-10',
        slug: 'ring-collection',
        name: 'Ring Collection',
        category: 'jewelry',
        categoryLabel: 'Jewelry',
        secondaryCategories: [
            'rings',
            'womens-jewellery'
        ],
        collection: 'everyday-fine-gold',
        audience: 'her',
        gender: 'Women',
        productType: 'Diamond & Gemstone',
        pricePkr: 1799,
        oldPricePkr: 2499,
        rating: 4.8,
        reviewCount: 43,
        releaseOrder: 11,
        salesRank: 90,
        image: IMAGES.diamondRing,
        gallery: [
            IMAGES.diamondRing,
            IMAGES.coupleGift
        ],
        purityOptions: [
            '18K Gold Halo',
            'Champagne Pavé'
        ],
        sizeOptions: [
            'Adjustable (Size 6–8)',
            'Size 7',
            'Size 8'
        ],
        weightGrams: '6.8 g',
        shortDescription: 'Radiant oval-cut solitaire cocktail ring framed with micro-pavé halo stones on a slender gold band.',
        description: 'Designed to wear solo as an engagement-inspired statement or stacked with slim gold bands for festive evenings.',
        craftsmanshipNotes: [
            'Comfort-fit smooth inner shank',
            'Prong-set luminous centre stone',
            'Presented in STARRY signature ring box'
        ],
        isBestSeller: true,
        inStock: true,
        tag: 'Best Seller'
    },
    // --- ADDITIONAL CURATED PIECES FOR ALL 6 CATEGORIES ---
    {
        id: 'zar-11',
        slug: 'mocha-satin-hair-bow',
        name: 'Mocha Silk Satin Hair Bow',
        category: 'hair-accessories',
        categoryLabel: 'Hair Accessories',
        secondaryCategories: [
            'fashion-accessories'
        ],
        collection: 'gentlemen-edit',
        audience: 'her',
        gender: 'Women',
        productType: '18K Gold',
        pricePkr: 850,
        oldPricePkr: 1150,
        rating: 4.9,
        reviewCount: 34,
        releaseOrder: 10,
        salesRank: 83,
        image: IMAGES.zarzaHairBowClip,
        gallery: [
            IMAGES.zarzaHairBowClip
        ],
        purityOptions: [
            'Espresso Brown Silk',
            'Champagne Ivory Silk'
        ],
        sizeOptions: [
            'Classic Tail (14 cm)'
        ],
        weightGrams: '18.0 g',
        shortDescription: 'Double-layered chocolate satin ribbon bow with French alligator barrette clip.',
        description: 'Rich woven satin holds a crisp silhouette all day, effortlessly elevating half-up waves and low ponytails.',
        craftsmanshipNotes: [
            'No-slip gold alligator clip backing',
            'Fray-resistant sealed ribbon ends'
        ],
        inStock: true,
        tag: 'Sale'
    },
    {
        id: 'zar-12',
        slug: 'ambre-rose-eau-de-parfum',
        name: 'Ambre Rosé Eau de Parfum (50ml)',
        category: 'beauty-fragrance',
        categoryLabel: 'Beauty & Fragrance',
        secondaryCategories: [
            'gift-collections'
        ],
        collection: 'gentlemen-edit',
        audience: 'gift',
        gender: 'Women',
        productType: '18K Gold',
        pricePkr: 4250,
        oldPricePkr: 5200,
        rating: 5.0,
        reviewCount: 52,
        releaseOrder: 9,
        salesRank: 87,
        image: IMAGES.zarzaPerfumeFragrance,
        gallery: [
            IMAGES.zarzaPerfumeFragrance,
            IMAGES.zarzaGiftBox
        ],
        purityOptions: [
            '50 ml Eau de Parfum'
        ],
        sizeOptions: [
            '50 ml Bottle'
        ],
        weightGrams: '210 g',
        shortDescription: 'Warm Damask rose, golden amber, and Madagascar vanilla mist housed in faceted amber glass.',
        description: 'Crafted for lasting sillage across Pakistan’s warm evenings, blending luminous florals with soft sandalwood and toasted amber.',
        craftsmanshipNotes: [
            '18% fragrance oil concentration',
            'Weighted polished gold-tone cap'
        ],
        inStock: true,
        badge: 'Hot',
        tag: 'Signature Scent'
    },
    {
        id: 'zar-13',
        slug: 'zarza-velvet-gift-hamper',
        name: 'STARRY Ribboned Gift Box Set',
        category: 'gift-collections',
        categoryLabel: 'Gift Collections',
        secondaryCategories: [
            'gift-collection',
            'jewelry'
        ],
        collection: 'gentlemen-edit',
        audience: 'gift',
        gender: 'Women',
        productType: 'Pearl',
        pricePkr: 4799,
        oldPricePkr: 6499,
        rating: 5.0,
        reviewCount: 41,
        releaseOrder: 8,
        salesRank: 86,
        image: IMAGES.zarzaGiftBox,
        gallery: [
            IMAGES.zarzaGiftBox,
            IMAGES.jhumkaEarrings,
            IMAGES.zarzaPerfumeFragrance
        ],
        purityOptions: [
            'Pearl Studs + Mini Scent',
            'Bangles + Hair Clip Set'
        ],
        sizeOptions: [
            'Archival Gift Box'
        ],
        weightGrams: '320 g',
        shortDescription: 'Champagne-ribboned ivory gift box curated with pearl drops, floral keepsake note, and satin pouch.',
        description: 'Ready to present for Eid, Nikah favors, bridesmaids, or birthdays with a handwritten calligraphy gift card included upon request.',
        craftsmanshipNotes: [
            'Textured cream presentation box with satin bow',
            'Complimentary personalized note card'
        ],
        inStock: true,
        badge: 'Sale',
        tag: 'Gift Set'
    },
    {
        id: 'zar-14',
        slug: 'noor-e-mahal-polki-bridal-set',
        name: 'Noor-e-Mahal Polki Bridal Set',
        category: 'jewelry',
        categoryLabel: 'Jewelry',
        secondaryCategories: [
            'necklaces',
            'womens-jewellery'
        ],
        collection: 'bridal-atelier',
        audience: 'her',
        gender: 'Women',
        productType: 'Polki & Kundan',
        pricePkr: 14500,
        oldPricePkr: 18500,
        rating: 5.0,
        reviewCount: 42,
        releaseOrder: 7,
        salesRank: 85,
        image: IMAGES.zarzaHeroBridal,
        gallery: [
            IMAGES.zarzaHeroBridal,
            IMAGES.heroBridal,
            IMAGES.jhumkaEarrings
        ],
        purityOptions: [
            '22K Champagne Gold Finish'
        ],
        sizeOptions: [
            'Complete Bridal Set (Necklace + Jhumkas + Tikka)'
        ],
        weightGrams: '112 g',
        shortDescription: 'Full ceremonial bridal choker, jhumka earrings, and maang tikka set with uncut polki stones and pearl drops.',
        description: 'Our flagship STARRY Bridal Atelier ensemble designed to frame classic maroon and ivory bridal lehengas effortlessly.',
        craftsmanshipNotes: [
            'Complete 3-piece bridal suite',
            'Hand-strung pearl tassels'
        ],
        inStock: true,
        tag: 'Bridal'
    }
];
const PRODUCTS = RAW_PRODUCTS.map((p)=>({
        ...p,
        price: p.oldPricePkr ?? p.pricePkr,
        discountPrice: p.oldPricePkr ? p.pricePkr : null,
        images: p.gallery.length ? p.gallery : [
            p.image
        ],
        sku: p.id.toUpperCase(),
        stock: p.inStock ? 12 : 0,
        material: p.productType,
        weight: p.weightGrams,
        featured: Boolean(p.isBestSeller),
        isFeatured: false,
        isActive: true
    })).filter((product)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalogRules$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isWomensJewelryProduct"])(product.gender, product.category));
const CUSTOMER_REVIEWS = [
    {
        id: 'rev-1',
        customerName: 'Ayesha Khan',
        city: 'Lahore',
        purchasedItem: 'Royal Stone Necklace & Pearl Jhumkas',
        rating: 5,
        quote: 'Absolutely in love with my purchase! The quality is amazing and delivery was super fast. ♥',
        date: 'December 2025'
    },
    {
        id: 'rev-2',
        customerName: 'Zara Siddiqui',
        city: 'Karachi',
        purchasedItem: 'Diamond Style Bangles',
        rating: 5,
        quote: 'Beautifully finished bangles with a comfortable fit. Arrived quickly and safely packaged.',
        date: 'November 2025'
    },
    {
        id: 'rev-3',
        customerName: 'Hira Tariq',
        city: 'Islamabad',
        purchasedItem: 'Pearl Jhumka Earrings',
        rating: 5,
        quote: 'So lightweight and radiant under evening lights, with careful finishing and a comfortable fit.',
        date: 'November 2025'
    },
    {
        id: 'rev-4',
        customerName: 'Mahnoor Raza',
        city: 'Multan',
        purchasedItem: 'Bridal Collection Polki Set',
        rating: 5,
        quote: 'Ordered for my sister’s Nikah and every guest asked where the jewelry was from. Exceptional finishing and warm Cash on Delivery support.',
        date: 'October 2025'
    }
];
const BLOG_POSTS = [
    {
        id: 'blog-1',
        slug: 'styling-pearl-jhumkas-for-pakistani-weddings',
        title: 'How to Style Pearl Jhumkas & Kundan Chokers Across Wedding Events',
        category: 'Bridal Styling',
        publishedAt: 'December 2025',
        readTime: '4 min read',
        excerpt: 'From daytime Mehndi florals to Walima evening glamour, discover effortless layering with STARRY’s signature pearl and stone pieces.',
        image: IMAGES.heroBridal,
        content: [
            'A thoughtfully curated wedding look balances statement neckwear with luminous ear drops without overpowering embroidered fabrics.',
            'For sunlit Nikkah and Mehndi mornings, pair our Elegant Pearl Jhumkas with a delicate ring. For evening receptions, frame velvet or silk necklines with our Royal Stone Necklace.'
        ]
    },
    {
        id: 'blog-2',
        slug: 'caring-for-plated-jewelry',
        title: 'Caring for Your Gold-Plated Jewelry',
        category: 'Care Guide',
        publishedAt: 'November 2025',
        readTime: '3 min read',
        excerpt: 'Simple care habits to preserve champagne gold lustre and pearl sheen in humid weather.',
        image: IMAGES.heroBridal,
        content: [
            'Put on jewelry after applying perfume so alcohol mist never settles on delicate pearl finishes.',
            'Store each piece inside its STARRY soft pouch and keep it dry between wears.'
        ]
    }
];
const PAKISTAN_CITIES = [
    'Lahore',
    'Karachi',
    'Islamabad',
    'Rawalpindi',
    'Multan',
    'Faisalabad',
    'Peshawar',
    'Sialkot',
    'Gujranwala',
    'Quetta',
    'Hyderabad',
    'Bahawalpur'
];
function formatPkr(amount) {
    return `Rs. ${amount.toLocaleString('en-PK')}`;
}
function getDiscountPercent(price, oldPrice) {
    if (!oldPrice || oldPrice <= price) return null;
    return Math.round((oldPrice - price) / oldPrice * 100);
}
}),"[project]/src/lib/catalogRules.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "WOMENS_JEWELRY_CATEGORY_SLUGS",
    ()=>WOMENS_JEWELRY_CATEGORY_SLUGS,
    "getActiveWomensJewelryCategorySlugs",
    ()=>getActiveWomensJewelryCategorySlugs,
    "isWomensJewelryCategorySlug",
    ()=>isWomensJewelryCategorySlug,
    "isWomensJewelryProduct",
    ()=>isWomensJewelryProduct
]);
const WOMENS_JEWELRY_CATEGORY_SLUGS = [
    'jewelry',
    'womens-jewellery',
    'earrings',
    'necklaces',
    'rings',
    'bracelets',
    'bangles',
    'anklets',
    'nose-pins',
    'jewelry-sets',
    'bridal-jewelry-sets',
    'jewelry-gift-sets',
    'hair-jewelry',
    'brooches',
    'stud-earrings',
    'hoop-earrings',
    'drop-earrings',
    'jhumkas',
    'chandbali',
    'ear-cuffs',
    'pearl-earrings',
    'bridal-earrings',
    'pendant-necklaces',
    'chain-necklaces',
    'choker-necklaces',
    'pearl-necklaces',
    'statement-necklaces',
    'bridal-necklaces',
    'engagement-rings',
    'wedding-rings',
    'solitaire-rings',
    'couple-rings',
    'promise-rings',
    'cocktail-rings',
    'stackable-rings',
    'adjustable-rings',
    'chain-bracelets',
    'charm-bracelets',
    'pearl-bracelets',
    'tennis-bracelets',
    'cuff-bracelets',
    'gold-plated-bangles',
    'bridal-bangles',
    'stone-bangles',
    'kada',
    'hair-clips',
    'hair-pins',
    'maang-tikka',
    'matha-patti',
    'bridal-hair-accessories'
];
const womensJewelryCategorySlugs = new Set(WOMENS_JEWELRY_CATEGORY_SLUGS);
function isWomensJewelryCategorySlug(slug) {
    return typeof slug === 'string' && womensJewelryCategorySlugs.has(slug);
}
function isWomensJewelryProduct(gender, categorySlug) {
    return gender === 'Women' && isWomensJewelryCategorySlug(categorySlug);
}
async function getActiveWomensJewelryCategorySlugs(Category) {
    const slugs = await Category.distinct('slug', {
        isActive: true,
        audience: 'Women',
        slug: {
            $in: [
                ...WOMENS_JEWELRY_CATEGORY_SLUGS
            ]
        }
    });
    return slugs.filter((slug)=>typeof slug === 'string');
}
}),"[project]/src/lib/db.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "DatabaseNotConfiguredError",
    ()=>DatabaseNotConfiguredError,
    "connectDB",
    ()=>connectDB,
    "isMongoConfigured",
    ()=>isMongoConfigured
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__ = __turbopack_context__.i("[externals]/mongoose [external] (mongoose, cjs, [project]/node_modules/mongoose)");
;
class DatabaseNotConfiguredError extends Error {
    constructor(){
        super('MONGODB_URI is not configured in the server environment.');
        this.name = 'DatabaseNotConfiguredError';
    }
}
const cached = globalThis.__mongooseCache ?? {
    conn: null,
    promise: null
};
globalThis.__mongooseCache = cached;
function isMongoConfigured() {
    const uri = process.env.MONGODB_URI?.trim();
    return Boolean(uri && uri.startsWith('mongodb'));
}
async function connectDB() {
    const uri = process.env.MONGODB_URI?.trim();
    if (!uri) {
        throw new DatabaseNotConfiguredError();
    }
    if (cached.conn) {
        return cached.conn;
    }
    if (!cached.promise) {
        cached.promise = __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["default"].connect(uri, {
            bufferCommands: false,
            maxPoolSize: 10
        }).then((m)=>m);
    }
    try {
        cached.conn = await cached.promise;
        return cached.conn;
    } catch (err) {
        cached.promise = null;
        throw err;
    }
}
}),"[project]/src/lib/validators.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "categoryInputSchema",
    ()=>categoryInputSchema,
    "categoryUpdateSchema",
    ()=>categoryUpdateSchema,
    "couponInputSchema",
    ()=>couponInputSchema,
    "couponUpdateSchema",
    ()=>couponUpdateSchema,
    "couponValidateSchema",
    ()=>couponValidateSchema,
    "escapeRegex",
    ()=>escapeRegex,
    "isSafeImageUrl",
    ()=>isSafeImageUrl,
    "loginSchema",
    ()=>loginSchema,
    "orderCreateSchema",
    ()=>orderCreateSchema,
    "orderStatusSchema",
    ()=>orderStatusSchema,
    "productFeaturedUpdateSchema",
    ()=>productFeaturedUpdateSchema,
    "productInputSchema",
    ()=>productInputSchema,
    "productUpdateSchema",
    ()=>productUpdateSchema,
    "registerSchema",
    ()=>registerSchema,
    "reviewCreateSchema",
    ()=>reviewCreateSchema,
    "reviewUpdateSchema",
    ()=>reviewUpdateSchema,
    "slugify",
    ()=>slugify
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-rsc] (ecmascript) <export * as z .string>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-rsc] (ecmascript) <export * as z .object>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-rsc] (ecmascript) <export * as z .boolean>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-rsc] (ecmascript) <export * as z .enum>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$coerce$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-rsc] (ecmascript) <export * as z .coerce>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-rsc] (ecmascript) <export * as z .array>");
;
function slugify(input) {
    return input.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}
function escapeRegex(value) {
    return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
function isSafeImageUrl(url) {
    const trimmed = url.trim();
    if (trimmed.startsWith('/images/')) return true;
    try {
        const parsed = new URL(trimmed);
        return parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch  {
        return false;
    }
}
const safeImageSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1).refine(isSafeImageUrl, 'Image URL must be an https://, http://, or /images/ path');
const registerSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    name: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(2, 'Full name must be at least 2 characters').max(80),
    email: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().email('Please enter a valid email address').toLowerCase(),
    password: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(6, 'Password must be at least 6 characters').max(100),
    city: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(2).max(60).optional().default('Lahore'),
    phone: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(30).optional().default('')
});
const loginSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    email: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().email('Please enter a valid email address').toLowerCase(),
    password: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(1, 'Password is required'),
    rememberMe: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().optional().default(true),
    adminOnly: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().optional().default(false)
});
const productInputSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    name: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(2, 'Product name is required').max(140),
    slug: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(160).optional(),
    description: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(10, 'Description must be at least 10 characters').max(3000),
    shortDescription: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(400).optional(),
    category: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1, 'Category is required'),
    gender: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        'Women',
        'Men',
        'Girls',
        'Boys',
        'Unisex'
    ]),
    productType: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        '22K Gold',
        '18K Gold',
        'Polki & Kundan',
        'Diamond & Gemstone',
        'Pearl'
    ]).optional().default('22K Gold'),
    price: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$coerce$3e$__["z"].coerce.number().finite().positive('Price in PKR must be greater than 0'),
    discountPrice: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$coerce$3e$__["z"].coerce.number().finite().nonnegative().optional().nullable(),
    images: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(safeImageSchema).min(1, 'At least one product image URL is required'),
    sku: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(2, 'SKU is required').max(60),
    stock: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$coerce$3e$__["z"].coerce.number().int().min(0, 'Stock cannot be negative'),
    material: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(2, 'Material is required').max(100),
    weight: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1, 'Weight is required').max(50),
    purityOptions: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1)).optional(),
    sizeOptions: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1)).optional(),
    craftsmanshipNotes: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1)).optional(),
    subcategory: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(100).optional().default(''),
    colors: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1)).optional().default([]),
    occasions: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1)).optional().default([]),
    collectionSlug: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(160).optional(),
    cloudinaryPublicIds: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1)).optional().default([]),
    showOnHomepage: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().optional().default(true),
    isBestSeller: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().optional().default(false),
    featured: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().optional().default(false),
    isFeatured: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().optional().default(false),
    isNewArrival: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().optional().default(false),
    isActive: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().optional().default(true),
    tag: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(60).optional()
});
const productUpdateSchema = productInputSchema.partial();
const productFeaturedUpdateSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    isFeatured: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean()
}).strict();
const categoryInputSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    name: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(2, 'Category name is required').max(80),
    slug: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(100).optional(),
    tagline: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(3, 'Tagline is required').max(220),
    audience: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        'Women',
        'Men',
        'Youth',
        'Curated'
    ]).optional().default('Women'),
    image: safeImageSchema,
    imagePosition: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(40).optional(),
    parentCategorySlug: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(100).optional().nullable(),
    subcategories: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1).max(100)).optional().default([]),
    isActive: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().optional().default(true)
});
const categoryUpdateSchema = categoryInputSchema.partial();
const orderCreateSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    fullName: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(2, 'Full name is required').max(100),
    email: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().email('Valid email is required').toLowerCase(),
    phone: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(7, 'Valid Pakistan phone number is required').max(30),
    city: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(2, 'City is required').max(60),
    address: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(5, 'Street address is required').max(300),
    postalCode: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(3, 'Postal code is required').max(20),
    paymentMethod: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        'Cash on Delivery',
        'Card Payment',
        'Bank Transfer'
    ]),
    couponCode: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(40).optional().default(''),
    items: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
        productId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1),
        quantity: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$coerce$3e$__["z"].coerce.number().int().min(1).max(20),
        selectedPurity: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1).max(80),
        selectedSize: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1).max(80)
    })).min(1, 'Order must contain at least one item')
});
const orderStatusSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    status: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        'pending',
        'confirmed',
        'processing',
        'shipped',
        'delivered',
        'cancelled'
    ])
});
const reviewCreateSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    productId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1),
    customerName: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(2).max(80),
    city: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(2).max(60).optional().default('Lahore'),
    rating: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$coerce$3e$__["z"].coerce.number().int().min(1).max(5),
    comment: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(5, 'Review comment is too short').max(1000)
});
const reviewUpdateSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    isApproved: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean()
});
const couponInputSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    code: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(3).max(32).toUpperCase(),
    description: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(200).optional().default(''),
    discountType: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        'percentage',
        'fixed'
    ]),
    discountValue: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$coerce$3e$__["z"].coerce.number().positive(),
    minOrderAmount: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$coerce$3e$__["z"].coerce.number().min(0).optional().default(0),
    maxUses: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$coerce$3e$__["z"].coerce.number().int().min(1).optional().default(500),
    expiresAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional().nullable(),
    isActive: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().optional().default(true)
});
const couponUpdateSchema = couponInputSchema.partial();
const couponValidateSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    code: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1).max(32).toUpperCase(),
    subtotal: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$coerce$3e$__["z"].coerce.number().min(0)
});
}),"[project]/src/models/Category.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CategoryModel",
    ()=>CategoryModel
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__ = __turbopack_context__.i("[externals]/mongoose [external] (mongoose, cjs, [project]/node_modules/mongoose)");
;
const CategorySchema = new __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["Schema"]({
    name: {
        type: String,
        required: true,
        trim: true
    },
    slug: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    tagline: {
        type: String,
        required: true,
        trim: true
    },
    audience: {
        type: String,
        enum: [
            'Women',
            'Men',
            'Youth',
            'Curated'
        ],
        default: 'Women'
    },
    image: {
        type: String,
        required: true,
        trim: true
    },
    imagePosition: {
        type: String,
        default: 'center center'
    },
    parentCategorySlug: {
        type: String,
        default: null
    },
    subcategories: {
        type: [
            String
        ],
        default: []
    },
    isActive: {
        type: Boolean,
        default: true
    }
}, {
    timestamps: true
});
const CategoryModel = __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["default"].models.Category || __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["default"].model('Category', CategorySchema);
}),"[project]/src/models/Product.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ProductModel",
    ()=>ProductModel
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__ = __turbopack_context__.i("[externals]/mongoose [external] (mongoose, cjs, [project]/node_modules/mongoose)");
;
const ProductSchema = new __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["Schema"]({
    name: {
        type: String,
        required: true,
        trim: true
    },
    slug: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    description: {
        type: String,
        required: true
    },
    shortDescription: {
        type: String,
        default: ''
    },
    category: {
        type: __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["Schema"].Types.ObjectId,
        ref: 'Category',
        required: true
    },
    categorySlug: {
        type: String,
        required: true,
        index: true
    },
    categoryLabel: {
        type: String,
        required: true
    },
    secondaryCategories: {
        type: [
            String
        ],
        default: []
    },
    collectionSlug: {
        type: String,
        default: 'everyday-fine-gold'
    },
    subcategory: {
        type: String,
        default: '',
        trim: true
    },
    colors: {
        type: [
            String
        ],
        default: []
    },
    occasions: {
        type: [
            String
        ],
        default: []
    },
    cloudinaryPublicIds: {
        type: [
            String
        ],
        default: []
    },
    showOnHomepage: {
        type: Boolean,
        default: true
    },
    gender: {
        type: String,
        enum: [
            'Women',
            'Men',
            'Girls',
            'Boys',
            'Unisex'
        ],
        required: true
    },
    productType: {
        type: String,
        enum: [
            '22K Gold',
            '18K Gold',
            'Polki & Kundan',
            'Diamond & Gemstone',
            'Pearl'
        ],
        default: '22K Gold'
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    discountPrice: {
        type: Number,
        default: null
    },
    images: {
        type: [
            String
        ],
        required: true
    },
    imagePosition: {
        type: String,
        default: 'center center'
    },
    sku: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    stock: {
        type: Number,
        required: true,
        min: 0,
        default: 5
    },
    material: {
        type: String,
        required: true,
        trim: true
    },
    weight: {
        type: String,
        required: true,
        trim: true
    },
    purityOptions: {
        type: [
            String
        ],
        default: [
            '22K Yellow Gold'
        ]
    },
    sizeOptions: {
        type: [
            String
        ],
        default: [
            'Standard'
        ]
    },
    craftsmanshipNotes: {
        type: [
            String
        ],
        default: []
    },
    rating: {
        type: Number,
        default: 4.9,
        min: 0,
        max: 5
    },
    reviewCount: {
        type: Number,
        default: 0,
        min: 0
    },
    salesRank: {
        type: Number,
        default: 50
    },
    featured: {
        type: Boolean,
        default: false,
        index: true
    },
    isFeatured: {
        type: Boolean,
        default: false,
        index: true
    },
    isBestSeller: {
        type: Boolean,
        default: false,
        index: true
    },
    isNewArrival: {
        type: Boolean,
        default: false,
        index: true
    },
    isActive: {
        type: Boolean,
        default: true,
        index: true
    },
    tag: {
        type: String,
        default: ''
    }
}, {
    timestamps: true
});
ProductSchema.index({
    name: 'text',
    description: 'text',
    categoryLabel: 'text',
    material: 'text'
});
const ProductModel = __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["default"].models.Product || __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["default"].model('Product', ProductSchema);
}),"[project]/src/services/productService.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createProduct",
    ()=>createProduct,
    "deleteProduct",
    ()=>deleteProduct,
    "getProductByIdOrSlug",
    ()=>getProductByIdOrSlug,
    "listProducts",
    ()=>listProducts,
    "mapProductDoc",
    ()=>mapProductDoc,
    "normalizeStaticProduct",
    ()=>normalizeStaticProduct,
    "updateProduct",
    ()=>updateProduct
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__ = __turbopack_context__.i("[externals]/mongoose [external] (mongoose, cjs, [project]/node_modules/mongoose)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/catalog.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalogRules$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/catalogRules.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/validators.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Category$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/models/Category.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Product$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/models/Product.ts [app-rsc] (ecmascript)");
;
;
;
;
;
;
;
function inferAudienceFromGender(gender, categorySlug) {
    if (categorySlug === 'couple-jewellery') return 'couple';
    if (categorySlug === 'gift-collection') return 'gift';
    if (gender === 'Men') return 'him';
    if (gender === 'Boys') return 'boys';
    if (gender === 'Girls') return 'girls';
    return 'her';
}
function normalizeStaticProduct(p) {
    const effectivePrice = p.discountPrice ?? p.pricePkr;
    const originalPrice = p.oldPricePkr ?? (p.discountPrice && p.price !== undefined && p.discountPrice < p.price ? p.price : undefined);
    const imgs = p.images?.length ? p.images : p.gallery?.length ? p.gallery : [
        p.image
    ];
    return {
        ...p,
        pricePkr: effectivePrice,
        oldPricePkr: originalPrice,
        price: originalPrice ?? effectivePrice,
        discountPrice: originalPrice ? effectivePrice : null,
        images: imgs,
        gallery: p.gallery?.length ? p.gallery : imgs,
        image: imgs[0],
        sku: p.sku || p.id.toUpperCase(),
        stock: p.stock ?? (p.inStock ? 8 : 0),
        material: p.material || p.productType || '22K Gold',
        weight: p.weight || p.weightGrams || '10.0 g',
        weightGrams: p.weightGrams || p.weight || '10.0 g',
        featured: p.featured ?? Boolean(p.isBestSeller),
        isFeatured: Boolean(p.isFeatured),
        isActive: p.isActive ?? true
    };
}
function mapProductDoc(doc) {
    const rawImages = Array.isArray(doc.images) ? doc.images.map(String) : [];
    const price = Number(doc.price ?? 0);
    const discountPrice = doc.discountPrice !== null && doc.discountPrice !== undefined ? Number(doc.discountPrice) : null;
    const hasDiscount = discountPrice !== null && discountPrice > 0 && discountPrice < price;
    const effectivePrice = hasDiscount ? discountPrice : price;
    const oldPricePkr = hasDiscount ? price : undefined;
    const stock = Number(doc.stock ?? 0);
    const gender = doc.gender || 'Women';
    const categorySlug = String(doc.categorySlug || 'womens-jewellery');
    const weight = String(doc.weight || '10.0 g');
    return {
        id: String(doc._id),
        slug: String(doc.slug),
        name: String(doc.name),
        category: categorySlug,
        categoryId: doc.category ? String(doc.category) : undefined,
        categoryLabel: String(doc.categoryLabel || categorySlug),
        secondaryCategories: Array.isArray(doc.secondaryCategories) ? doc.secondaryCategories.map(String) : [],
        subcategory: String(doc.subcategory || ''),
        colors: Array.isArray(doc.colors) ? doc.colors.map(String) : [],
        occasions: Array.isArray(doc.occasions) ? doc.occasions.map(String) : [],
        cloudinaryPublicIds: Array.isArray(doc.cloudinaryPublicIds) ? doc.cloudinaryPublicIds.map(String) : [],
        collection: String(doc.collectionSlug || 'everyday-fine-gold'),
        audience: inferAudienceFromGender(gender, categorySlug),
        gender,
        productType: doc.productType || '22K Gold',
        pricePkr: effectivePrice,
        oldPricePkr,
        price,
        discountPrice,
        rating: Number(doc.rating ?? 4.9),
        reviewCount: Number(doc.reviewCount ?? 0),
        releaseOrder: doc.createdAt ? new Date(String(doc.createdAt)).getTime() : 0,
        salesRank: Number(doc.salesRank ?? 50),
        image: rawImages[0] || '/images/hero_bridal_gold_set_1796227151793.jpg',
        gallery: rawImages.length > 0 ? rawImages : [
            '/images/hero_bridal_gold_set_1796227151793.jpg'
        ],
        images: rawImages.length > 0 ? rawImages : [
            '/images/hero_bridal_gold_set_1796227151793.jpg'
        ],
        imagePosition: doc.imagePosition || 'center center',
        sku: String(doc.sku || ''),
        stock,
        material: String(doc.material || doc.productType || '22K Gold'),
        weight,
        weightGrams: weight,
        purityOptions: Array.isArray(doc.purityOptions) && doc.purityOptions.length > 0 ? doc.purityOptions.map(String) : [
            '22K Yellow Gold'
        ],
        sizeOptions: Array.isArray(doc.sizeOptions) && doc.sizeOptions.length > 0 ? doc.sizeOptions.map(String) : [
            'Standard'
        ],
        shortDescription: String(doc.shortDescription || '').trim() || String(doc.description || '').slice(0, 150),
        description: String(doc.description || ''),
        craftsmanshipNotes: Array.isArray(doc.craftsmanshipNotes) ? doc.craftsmanshipNotes.map(String) : [],
        featured: Boolean(doc.featured),
        isFeatured: Boolean(doc.isFeatured),
        showOnHomepage: Boolean(doc.showOnHomepage ?? doc.featured),
        isBestSeller: Boolean(doc.isBestSeller ?? doc.featured),
        isNewArrival: Boolean(doc.isNewArrival),
        inStock: stock > 0,
        isActive: doc.isActive !== false,
        tag: doc.tag || undefined,
        createdAt: doc.createdAt ? new Date(String(doc.createdAt)).toISOString() : undefined,
        updatedAt: doc.updatedAt ? new Date(String(doc.updatedAt)).toISOString() : undefined
    };
}
function queryStaticProducts(params) {
    const normalized = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PRODUCTS"].map((p)=>normalizeStaticProduct(p));
    const q = params.q?.trim().toLowerCase() ?? '';
    const minPrice = params.minPrice ?? 0;
    const maxPrice = params.maxPrice ?? Number.MAX_SAFE_INTEGER;
    const minRating = params.minRating ?? 0;
    const filtered = normalized.filter((p)=>{
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalogRules$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isWomensJewelryProduct"])(p.gender, p.category)) return false;
        if (!params.includeInactive && !p.isActive) return false;
        if (q) {
            const secondaryNames = p.secondaryCategories?.map((slug)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CATEGORIES"].find((c)=>c.slug === slug)?.name ?? '').join(' ') ?? '';
            const haystack = `${p.name} ${p.categoryLabel} ${secondaryNames} ${p.shortDescription} ${p.description} ${p.productType} ${p.material} ${p.sku}`.toLowerCase();
            if (!haystack.includes(q)) return false;
        }
        if (params.category && params.category !== 'all') {
            const catSlug = params.category === 'gifts' ? 'gift-collection' : params.category;
            const matchesCat = p.category === catSlug || p.secondaryCategories?.includes(catSlug);
            if (!matchesCat) return false;
        }
        if (params.collection && params.collection !== 'all' && p.collection !== params.collection) {
            return false;
        }
        if (params.gender && params.gender !== 'all' && p.gender !== params.gender) {
            return false;
        }
        if (params.productType && params.productType !== 'all' && p.productType !== params.productType) {
            return false;
        }
        if (p.pricePkr < minPrice || p.pricePkr > maxPrice) return false;
        if (params.availability === 'in-stock' && !p.inStock) return false;
        if (params.availability === 'made-to-order' && p.inStock) return false;
        if (params.discount && params.discount !== 'all') {
            const pct = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getDiscountPercent"])(p.pricePkr, p.oldPricePkr);
            if (!pct) return false;
            if (params.discount === '10-plus' && pct < 10) return false;
        }
        if (minRating > 0 && p.rating < minRating) return false;
        if (params.featured && !p.featured) return false;
        if (params.isFeatured !== undefined && p.isFeatured !== params.isFeatured) return false;
        if (params.isNewArrival && !p.isNewArrival) return false;
        return true;
    });
    const sorted = [
        ...filtered
    ].sort((a, b)=>{
        switch(params.sort){
            case 'newest':
                return b.releaseOrder - a.releaseOrder;
            case 'price-asc':
                return a.pricePkr - b.pricePkr;
            case 'price-desc':
                return b.pricePkr - a.pricePkr;
            case 'best-selling':
                return b.salesRank - a.salesRank;
            case 'featured':
            default:
                return Number(b.featured) - Number(a.featured) || b.salesRank - a.salesRank;
        }
    });
    const page = Math.max(1, params.page ?? 1);
    const limit = Math.min(100, Math.max(1, params.limit ?? 24));
    const total = sorted.length;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const start = (page - 1) * limit;
    return {
        products: sorted.slice(start, start + limit),
        total,
        page,
        limit,
        totalPages,
        source: 'static'
    };
}
async function listProducts(params = {}) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isMongoConfigured"])()) {
        return queryStaticProducts(params);
    }
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["connectDB"])();
    const totalExisting = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Product$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ProductModel"].estimatedDocumentCount();
    if (totalExisting === 0) {
        return queryStaticProducts(params);
    }
    const filter = {};
    const activeCategorySlugs = params.includeInactive ? [] : await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalogRules$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getActiveWomensJewelryCategorySlugs"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Category$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CategoryModel"]);
    if (params.q && params.q.trim()) {
        const query = params.q.trim();
        const regex = new RegExp((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["escapeRegex"])(query), 'i');
        const textSearch = query.replace(/[^\p{L}\p{N}\s]/gu, ' ').trim().replace(/\s+/g, ' ');
        const textSearchQuery = textSearch.includes(' ') ? `"${textSearch}"` : textSearch;
        const searchFilters = [
            {
                sku: regex
            },
            {
                shortDescription: regex
            }
        ];
        if (textSearchQuery) {
            searchFilters.push({
                $text: {
                    $search: textSearchQuery
                }
            });
        }
        const searchResults = await Promise.all(searchFilters.map((searchFilter)=>__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Product$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ProductModel"].distinct('_id', {
                ...filter,
                ...searchFilter
            })));
        const matchingIds = new Set(searchResults.flat().map(String));
        filter._id = {
            $in: [
                ...matchingIds
            ].map((id)=>new __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["default"].Types.ObjectId(id))
        };
    }
    if (params.category && params.category !== 'all') {
        const catSlug = params.category === 'gifts' ? 'gift-collection' : params.category;
        if (catSlug !== 'jewelry' && catSlug !== 'womens-jewellery') {
            filter.$and = [
                ...Array.isArray(filter.$and) ? filter.$and : [],
                {
                    $or: [
                        {
                            categorySlug: catSlug
                        },
                        {
                            secondaryCategories: catSlug
                        }
                    ]
                }
            ];
        }
    }
    if (params.collection && params.collection !== 'all') {
        filter.collectionSlug = params.collection;
    }
    if (params.gender && params.gender !== 'all') {
        filter.gender = params.gender;
    }
    if (!params.includeInactive) {
        filter.isActive = true;
        filter.gender = 'Women';
        filter.categorySlug = {
            $in: activeCategorySlugs
        };
    }
    if (params.isFeatured !== undefined) {
        filter.isFeatured = params.isFeatured;
    }
    if (params.productType && params.productType !== 'all') {
        filter.productType = params.productType;
    }
    if (params.availability === 'in-stock') {
        filter.stock = {
            $gt: 0
        };
    } else if (params.availability === 'made-to-order') {
        filter.stock = {
            $lte: 0
        };
    }
    if (params.minRating && params.minRating > 0) {
        filter.rating = {
            $gte: params.minRating
        };
    }
    if (params.featured) {
        filter.featured = true;
    }
    if (params.isNewArrival) {
        filter.isNewArrival = true;
    }
    const sortMap = {
        newest: {
            createdAt: -1
        },
        'price-asc': {
            effectivePrice: 1
        },
        'price-desc': {
            effectivePrice: -1
        },
        'best-selling': {
            salesRank: -1,
            createdAt: -1
        },
        featured: {
            featured: -1,
            salesRank: -1,
            createdAt: -1
        }
    };
    const sortSpec = sortMap[params.sort || 'featured'] || sortMap.featured;
    const page = Math.max(1, params.page ?? 1);
    const limit = Math.min(100, Math.max(1, params.limit ?? 24));
    const start = (page - 1) * limit;
    const pipeline = [
        {
            $match: filter
        },
        {
            $addFields: {
                effectivePrice: {
                    $cond: [
                        {
                            $and: [
                                {
                                    $gt: [
                                        '$discountPrice',
                                        0
                                    ]
                                },
                                {
                                    $lt: [
                                        '$discountPrice',
                                        '$price'
                                    ]
                                }
                            ]
                        },
                        '$discountPrice',
                        '$price'
                    ]
                }
            }
        }
    ];
    const effectivePriceRange = {};
    if (params.minPrice !== undefined && params.minPrice > 0) {
        effectivePriceRange.$gte = params.minPrice;
    }
    if (params.maxPrice !== undefined && params.maxPrice < 50000000) {
        effectivePriceRange.$lte = params.maxPrice;
    }
    if (Object.keys(effectivePriceRange).length > 0) {
        pipeline.push({
            $match: {
                effectivePrice: effectivePriceRange
            }
        });
    }
    if (params.discount === 'discounted') {
        pipeline.push({
            $match: {
                $expr: {
                    $lt: [
                        '$effectivePrice',
                        '$price'
                    ]
                }
            }
        });
    } else if (params.discount === '10-plus') {
        pipeline.push({
            $addFields: {
                discountPercent: {
                    $round: [
                        {
                            $multiply: [
                                {
                                    $divide: [
                                        {
                                            $subtract: [
                                                '$price',
                                                '$effectivePrice'
                                            ]
                                        },
                                        '$price'
                                    ]
                                },
                                100
                            ]
                        },
                        0
                    ]
                }
            }
        });
        pipeline.push({
            $match: {
                discountPercent: {
                    $gte: 10
                }
            }
        });
    }
    pipeline.push({
        $facet: {
            metadata: [
                {
                    $count: 'total'
                }
            ],
            products: [
                {
                    $sort: sortSpec
                },
                {
                    $skip: start
                },
                {
                    $limit: limit
                }
            ]
        }
    });
    const [result] = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Product$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ProductModel"].aggregate(pipeline);
    const mapped = (result?.products ?? []).map((product)=>mapProductDoc(product));
    const total = result?.metadata[0]?.total ?? 0;
    const totalPages = Math.max(1, Math.ceil(total / limit));
    return {
        products: mapped,
        total,
        page,
        limit,
        totalPages,
        source: 'mongodb'
    };
}
async function getProductByIdOrSlug(idOrSlug, includeInactive = false) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isMongoConfigured"])()) {
        const found = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PRODUCTS"].find((p)=>p.id === idOrSlug || p.slug === idOrSlug);
        return found ? normalizeStaticProduct(found) : null;
    }
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["connectDB"])();
    const totalExisting = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Product$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ProductModel"].estimatedDocumentCount();
    if (totalExisting === 0) {
        const found = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["PRODUCTS"].find((p)=>p.id === idOrSlug || p.slug === idOrSlug);
        return found ? normalizeStaticProduct(found) : null;
    }
    const query = __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["default"].Types.ObjectId.isValid(idOrSlug) ? {
        _id: idOrSlug
    } : {
        slug: idOrSlug.toLowerCase().trim()
    };
    if (!includeInactive) {
        const activeCategorySlugs = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalogRules$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getActiveWomensJewelryCategorySlugs"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Category$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CategoryModel"]);
        query.isActive = true;
        query.gender = 'Women';
        query.categorySlug = {
            $in: activeCategorySlugs
        };
    }
    const doc = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Product$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ProductModel"].findOne(query).lean();
    return doc ? mapProductDoc(doc) : null;
}
async function createProduct(input) {
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["connectDB"])();
    if (input.gender !== 'Women') {
        throw new Error('Only women’s jewelry can be published in the storefront.');
    }
    let categoryDoc = null;
    if (__TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["default"].Types.ObjectId.isValid(input.category)) {
        categoryDoc = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Category$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CategoryModel"].findById(input.category).lean();
    }
    if (!categoryDoc) {
        categoryDoc = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Category$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CategoryModel"].findOne({
            slug: input.category.toLowerCase().trim()
        }).lean();
    }
    if (!categoryDoc) {
        throw new Error('Selected category was not found.');
    }
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalogRules$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isWomensJewelryCategorySlug"])(categoryDoc.slug) || categoryDoc.isActive !== true || categoryDoc.audience !== 'Women') {
        throw new Error('Select an active women’s jewelry category.');
    }
    const baseSlug = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["slugify"])(input.slug?.trim() || input.name);
    let uniqueSlug = baseSlug;
    const slugConflict = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Product$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ProductModel"].findOne({
        slug: uniqueSlug
    }).lean();
    if (slugConflict) {
        uniqueSlug = `${baseSlug}-${Date.now().toString().slice(-4)}`;
    }
    const skuConflict = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Product$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ProductModel"].findOne({
        sku: input.sku
    }).lean();
    if (skuConflict) {
        throw new Error(`SKU "${input.sku}" is already assigned to another product.`);
    }
    const doc = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Product$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ProductModel"].create({
        name: input.name,
        slug: uniqueSlug,
        description: input.description,
        shortDescription: input.shortDescription?.trim() || input.description.slice(0, 150),
        category: categoryDoc._id,
        categorySlug: categoryDoc.slug,
        categoryLabel: categoryDoc.name,
        secondaryCategories: categoryDoc.parentCategorySlug ? [
            categoryDoc.parentCategorySlug
        ] : [],
        subcategory: input.subcategory || '',
        colors: input.colors?.length ? input.colors : [],
        occasions: input.occasions?.length ? input.occasions : [],
        cloudinaryPublicIds: input.cloudinaryPublicIds?.length ? input.cloudinaryPublicIds : [],
        collectionSlug: input.collectionSlug || (input.productType === 'Polki & Kundan' ? 'royal-heritage-kundan' : 'everyday-fine-gold'),
        gender: input.gender,
        productType: input.productType || '22K Gold',
        price: input.price,
        discountPrice: input.discountPrice && input.discountPrice > 0 && input.discountPrice < input.price ? input.discountPrice : null,
        images: input.images,
        sku: input.sku,
        stock: input.stock,
        material: input.material,
        weight: input.weight,
        purityOptions: input.purityOptions?.length ? input.purityOptions : [
            input.material
        ],
        sizeOptions: input.sizeOptions?.length ? input.sizeOptions : [
            'Standard'
        ],
        craftsmanshipNotes: input.craftsmanshipNotes?.length ? input.craftsmanshipNotes : [
            'Hallmarked Luxeora purity verification enclosed',
            'Dispatched in velvet-lined presentation packaging'
        ],
        featured: input.featured ?? false,
        isFeatured: input.isFeatured ?? false,
        isBestSeller: input.isBestSeller ?? input.featured ?? false,
        showOnHomepage: input.showOnHomepage ?? true,
        isNewArrival: input.isNewArrival ?? true,
        isActive: input.isActive ?? true,
        tag: input.tag ?? ''
    });
    return mapProductDoc(doc);
}
async function updateProduct(idOrSlug, input) {
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["connectDB"])();
    const query = __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["default"].Types.ObjectId.isValid(idOrSlug) ? {
        _id: idOrSlug
    } : {
        slug: idOrSlug.toLowerCase().trim()
    };
    const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Product$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ProductModel"].findOne(query).lean();
    if (!existing) return null;
    let categoryDoc = existing.category ? await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Category$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CategoryModel"].findById(existing.category).lean() : null;
    if (typeof input.category === 'string' && input.category.trim()) {
        categoryDoc = __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["default"].Types.ObjectId.isValid(input.category) ? await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Category$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CategoryModel"].findById(input.category).lean() : await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Category$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CategoryModel"].findOne({
            slug: input.category.toLowerCase().trim()
        }).lean();
        if (!categoryDoc) {
            throw new Error('Selected category was not found.');
        }
    }
    const nextGender = typeof input.gender === 'string' ? input.gender : existing.gender;
    const nextActive = typeof input.isActive === 'boolean' ? input.isActive : existing.isActive !== false;
    const nextCategorySlug = categoryDoc?.slug ?? existing.categorySlug;
    if (nextActive && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalogRules$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isWomensJewelryProduct"])(nextGender, nextCategorySlug)) {
        throw new Error('Only women’s jewelry can be active in the storefront.');
    }
    if (nextActive && (categoryDoc?.isActive !== true || categoryDoc.audience !== 'Women')) {
        throw new Error('Select an active women’s jewelry category.');
    }
    if (input.isFeatured === true && (!nextActive || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalogRules$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isWomensJewelryProduct"])(nextGender, nextCategorySlug) || categoryDoc?.isActive !== true || categoryDoc.audience !== 'Women')) {
        throw new Error('Only active women’s jewelry in an active category can be featured.');
    }
    const updates = {};
    const allowedFields = [
        'name',
        'description',
        'shortDescription',
        'gender',
        'productType',
        'price',
        'discountPrice',
        'images',
        'sku',
        'stock',
        'material',
        'weight',
        'purityOptions',
        'sizeOptions',
        'craftsmanshipNotes',
        'featured',
        'isFeatured',
        'isNewArrival',
        'isActive',
        'tag',
        'subcategory',
        'colors',
        'occasions',
        'collectionSlug',
        'cloudinaryPublicIds',
        'isBestSeller',
        'showOnHomepage'
    ];
    for (const key of allowedFields){
        if (input[key] !== undefined) {
            updates[key] = input[key];
        }
    }
    if (typeof input.slug === 'string' && input.slug.trim()) {
        updates.slug = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validators$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["slugify"])(input.slug);
    }
    if (typeof input.category === 'string' && input.category.trim()) {
        if (!categoryDoc) {
            throw new Error('Selected category was not found.');
        }
        updates.category = categoryDoc._id;
        updates.categorySlug = categoryDoc.slug;
        updates.categoryLabel = categoryDoc.name;
    }
    const updated = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Product$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ProductModel"].findOneAndUpdate(query, updates, {
        new: true,
        runValidators: true
    }).lean();
    return updated ? mapProductDoc(updated) : null;
}
async function deleteProduct(idOrSlug) {
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["connectDB"])();
    const query = __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["default"].Types.ObjectId.isValid(idOrSlug) ? {
        _id: idOrSlug
    } : {
        slug: idOrSlug.toLowerCase().trim()
    };
    const deleted = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Product$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["ProductModel"].findOneAndDelete(query);
    return Boolean(deleted);
}
})]})(),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[project]/src/app/featured-products/page.tsx [app-rsc] (ecmascript, Next.js Server Component)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/src/app/featured-products/page.tsx [app-rsc] (ecmascript)"));
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__1smji8pgd4b07._.js.map