module.exports=[(()=>{"use strict";return["[project]/src/app/api/categories/route.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$apiResponse$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/apiResponse.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/auth.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validators$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/validators.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$categoryService$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/services/categoryService.ts [app-route] (ecmascript)");
;
;
;
;
;
;
async function GET(request) {
    try {
        const includeInactiveRequested = request.nextUrl.searchParams.get('includeInactive') === 'true';
        let includeInactive = false;
        if (includeInactiveRequested) {
            const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getAuthSession"])(request);
            includeInactive = session?.role === 'admin';
        }
        const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$categoryService$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["listCategories"])({
            includeInactive
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(result);
    } catch (err) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$apiResponse$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["handleApiError"])(err, 'Failed to load categories.');
    }
}
async function POST(request) {
    try {
        const auth = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$auth$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["requireAdmin"])(request);
        if ('response' in auth) return auth.response;
        if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isMongoConfigured"])()) {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DatabaseNotConfiguredError"]();
        }
        const body = await request.json();
        const parsed = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validators$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["categoryInputSchema"].safeParse(body);
        if (!parsed.success) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: parsed.error.issues[0]?.message || 'Invalid category data.'
            }, {
                status: 400
            });
        }
        const category = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$services$2f$categoryService$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createCategory"])(parsed.data);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            category
        }, {
            status: 201
        });
    } catch (err) {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$apiResponse$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["handleApiError"])(err, 'Failed to create category.');
    }
}
}),"[project]/src/data/catalog.ts [app-route] (ecmascript)",((__turbopack_context__) => {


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
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalogRules$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/catalogRules.ts [app-route] (ecmascript)");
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
const CATEGORIES = ALL_CATEGORIES.filter((category)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalogRules$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isWomensJewelryCategorySlug"])(category.slug));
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
    })).filter((product)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalogRules$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isWomensJewelryProduct"])(product.gender, product.category));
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
}),"[project]/src/lib/apiResponse.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "handleApiError",
    ()=>handleApiError
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-route] (ecmascript)");
;
;
function handleApiError(err, fallbackMessage = 'Request failed.') {
    if (err instanceof __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["DatabaseNotConfiguredError"]) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'MongoDB Atlas is not configured. Add MONGODB_URI to your environment variables to enable database operations.',
            code: 'DB_NOT_CONFIGURED'
        }, {
            status: 503
        });
    }
    if (err && typeof err === 'object' && 'code' in err && err.code === 11000) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'A record with that unique value already exists.'
        }, {
            status: 409
        });
    }
    if (err instanceof Error) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: err.message
        }, {
            status: 400
        });
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        error: fallbackMessage
    }, {
        status: 500
    });
}
}),"[project]/src/lib/auth.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "SESSION_COOKIE_NAME",
    ()=>SESSION_COOKIE_NAME,
    "getAuthSession",
    ()=>getAuthSession,
    "getSessionCookieOptions",
    ()=>getSessionCookieOptions,
    "hashPassword",
    ()=>hashPassword,
    "requireAdmin",
    ()=>requireAdmin,
    "requireAuth",
    ()=>requireAuth,
    "signSessionToken",
    ()=>signSessionToken,
    "verifyPassword",
    ()=>verifyPassword,
    "verifySameOriginRequest",
    ()=>verifySameOriginRequest,
    "verifySessionToken",
    ()=>verifySessionToken
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$bcryptjs$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/bcryptjs/index.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jose$2f$dist$2f$webapi$2f$jwt$2f$sign$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/jose/dist/webapi/jwt/sign.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jose$2f$dist$2f$webapi$2f$jwt$2f$verify$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/jose/dist/webapi/jwt/verify.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/headers.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$User$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/models/User.ts [app-route] (ecmascript)");
;
;
;
;
;
;
const SESSION_COOKIE_NAME = 'luxeora_session';
function getJwtSecret() {
    const envSecret = process.env.NEXTAUTH_SECRET?.trim();
    if (!envSecret || envSecret.length < 32) {
        throw new Error('NEXTAUTH_SECRET must be set to at least 32 characters.');
    }
    return new TextEncoder().encode(envSecret);
}
async function hashPassword(plain) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$bcryptjs$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].hash(plain, 12);
}
async function verifyPassword(plain, hash) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$bcryptjs$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"].compare(plain, hash);
}
async function signSessionToken(payload) {
    return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jose$2f$dist$2f$webapi$2f$jwt$2f$sign$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["SignJWT"]({
        ...payload
    }).setProtectedHeader({
        alg: 'HS256'
    }).setIssuedAt().setExpirationTime('7d').sign(getJwtSecret());
}
async function verifySessionToken(token) {
    try {
        const { payload } = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$jose$2f$dist$2f$webapi$2f$jwt$2f$verify$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["jwtVerify"])(token, getJwtSecret());
        if (typeof payload.userId === 'string' && typeof payload.email === 'string' && typeof payload.name === 'string' && (payload.role === 'customer' || payload.role === 'admin') && (payload.authVersion === undefined || typeof payload.authVersion === 'number')) {
            return {
                userId: payload.userId,
                email: payload.email,
                name: payload.name,
                role: payload.role,
                authVersion: payload.authVersion
            };
        }
        return null;
    } catch  {
        return null;
    }
}
function getSessionCookieOptions(request) {
    const proto = request?.headers.get('x-forwarded-proto') ?? (request?.url.startsWith('https://') ? 'https' : 'http');
    const isHttps = proto === 'https' || ("TURBOPACK compile-time value", "development") === 'production';
    return {
        name: SESSION_COOKIE_NAME,
        httpOnly: true,
        path: '/',
        secure: isHttps,
        sameSite: 'lax'
    };
}
function verifySameOriginRequest(request) {
    const origin = request.headers.get('origin');
    if (!origin) return true; // Non-browser or same-origin navigation
    const forwardedHost = request.headers.get('x-forwarded-host');
    const host = forwardedHost || request.headers.get('host');
    if (!host) return false;
    try {
        const originHost = new URL(origin).host;
        return originHost === host;
    } catch  {
        return false;
    }
}
async function getAuthSession(request) {
    let token;
    if (request) {
        const authHeader = request.headers.get('authorization');
        if (authHeader?.startsWith('Bearer ')) {
            token = authHeader.slice(7).trim();
        } else {
            token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
        }
    } else {
        const cookieStore = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["cookies"])();
        token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    }
    if (!token) return null;
    const session = await verifySessionToken(token);
    if (!session) return null;
    if ((0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isMongoConfigured"])()) {
        try {
            await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["connectDB"])();
            const user = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$User$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["UserModel"].findById(session.userId).select('role isActive email name authVersion').lean();
            if (!user || user.isActive === false || Number(user.authVersion ?? 0) !== Number(session.authVersion ?? 0)) {
                return null;
            }
            return {
                userId: String(user._id),
                email: user.email,
                name: user.name,
                role: user.role
            };
        } catch  {
            return null;
        }
    }
    return session;
}
async function requireAuth(request) {
    if (!request.headers.get('authorization') && !verifySameOriginRequest(request)) {
        return {
            response: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Cross-origin request rejected.'
            }, {
                status: 403
            })
        };
    }
    const session = await getAuthSession(request);
    if (!session) {
        return {
            response: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Authentication required.'
            }, {
                status: 401
            })
        };
    }
    return {
        session
    };
}
async function requireAdmin(request) {
    const auth = await requireAuth(request);
    if ('response' in auth) return auth;
    if (auth.session.role !== 'admin') {
        return {
            response: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'Admin privileges required.'
            }, {
                status: 403
            })
        };
    }
    return auth;
}
}),"[project]/src/lib/catalogRules.ts [app-route] (ecmascript)",((__turbopack_context__) => {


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
}),"[project]/src/lib/db.ts [app-route] (ecmascript)",((__turbopack_context__) => {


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
}),"[project]/src/lib/validators.ts [app-route] (ecmascript)",((__turbopack_context__) => {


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
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-route] (ecmascript) <export * as z .string>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-route] (ecmascript) <export * as z .object>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-route] (ecmascript) <export * as z .boolean>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-route] (ecmascript) <export * as z .enum>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$coerce$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-route] (ecmascript) <export * as z .coerce>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-route] (ecmascript) <export * as z .array>");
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
const safeImageSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1).refine(isSafeImageUrl, 'Image URL must be an https://, http://, or /images/ path');
const registerSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    name: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(2, 'Full name must be at least 2 characters').max(80),
    email: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().email('Please enter a valid email address').toLowerCase(),
    password: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(6, 'Password must be at least 6 characters').max(100),
    city: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(2).max(60).optional().default('Lahore'),
    phone: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(30).optional().default('')
});
const loginSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    email: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().email('Please enter a valid email address').toLowerCase(),
    password: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(1, 'Password is required'),
    rememberMe: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().optional().default(true),
    adminOnly: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().optional().default(false)
});
const productInputSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    name: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(2, 'Product name is required').max(140),
    slug: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(160).optional(),
    description: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(10, 'Description must be at least 10 characters').max(3000),
    shortDescription: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(400).optional(),
    category: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1, 'Category is required'),
    gender: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        'Women',
        'Men',
        'Girls',
        'Boys',
        'Unisex'
    ]),
    productType: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        '22K Gold',
        '18K Gold',
        'Polki & Kundan',
        'Diamond & Gemstone',
        'Pearl'
    ]).optional().default('22K Gold'),
    price: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$coerce$3e$__["z"].coerce.number().finite().positive('Price in PKR must be greater than 0'),
    discountPrice: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$coerce$3e$__["z"].coerce.number().finite().nonnegative().optional().nullable(),
    images: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(safeImageSchema).min(1, 'At least one product image URL is required'),
    sku: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(2, 'SKU is required').max(60),
    stock: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$coerce$3e$__["z"].coerce.number().int().min(0, 'Stock cannot be negative'),
    material: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(2, 'Material is required').max(100),
    weight: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1, 'Weight is required').max(50),
    purityOptions: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1)).optional(),
    sizeOptions: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1)).optional(),
    craftsmanshipNotes: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1)).optional(),
    subcategory: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(100).optional().default(''),
    colors: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1)).optional().default([]),
    occasions: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1)).optional().default([]),
    collectionSlug: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(160).optional(),
    cloudinaryPublicIds: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1)).optional().default([]),
    showOnHomepage: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().optional().default(true),
    isBestSeller: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().optional().default(false),
    featured: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().optional().default(false),
    isFeatured: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().optional().default(false),
    isNewArrival: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().optional().default(false),
    isActive: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().optional().default(true),
    tag: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(60).optional()
});
const productUpdateSchema = productInputSchema.partial();
const productFeaturedUpdateSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    isFeatured: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean()
}).strict();
const categoryInputSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    name: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(2, 'Category name is required').max(80),
    slug: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(100).optional(),
    tagline: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(3, 'Tagline is required').max(220),
    audience: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        'Women',
        'Men',
        'Youth',
        'Curated'
    ]).optional().default('Women'),
    image: safeImageSchema,
    imagePosition: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(40).optional(),
    parentCategorySlug: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(100).optional().nullable(),
    subcategories: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1).max(100)).optional().default([]),
    isActive: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().optional().default(true)
});
const categoryUpdateSchema = categoryInputSchema.partial();
const orderCreateSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    fullName: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(2, 'Full name is required').max(100),
    email: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().email('Valid email is required').toLowerCase(),
    phone: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(7, 'Valid Pakistan phone number is required').max(30),
    city: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(2, 'City is required').max(60),
    address: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(5, 'Street address is required').max(300),
    postalCode: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(3, 'Postal code is required').max(20),
    paymentMethod: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        'Cash on Delivery',
        'Card Payment',
        'Bank Transfer'
    ]),
    couponCode: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(40).optional().default(''),
    items: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$array$3e$__["z"].array(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
        productId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1),
        quantity: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$coerce$3e$__["z"].coerce.number().int().min(1).max(20),
        selectedPurity: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1).max(80),
        selectedSize: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1).max(80)
    })).min(1, 'Order must contain at least one item')
});
const orderStatusSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    status: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        'pending',
        'confirmed',
        'processing',
        'shipped',
        'delivered',
        'cancelled'
    ])
});
const reviewCreateSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    productId: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1),
    customerName: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(2).max(80),
    city: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(2).max(60).optional().default('Lahore'),
    rating: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$coerce$3e$__["z"].coerce.number().int().min(1).max(5),
    comment: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(5, 'Review comment is too short').max(1000)
});
const reviewUpdateSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    isApproved: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean()
});
const couponInputSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    code: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(3).max(32).toUpperCase(),
    description: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().max(200).optional().default(''),
    discountType: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$enum$3e$__["z"].enum([
        'percentage',
        'fixed'
    ]),
    discountValue: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$coerce$3e$__["z"].coerce.number().positive(),
    minOrderAmount: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$coerce$3e$__["z"].coerce.number().min(0).optional().default(0),
    maxUses: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$coerce$3e$__["z"].coerce.number().int().min(1).optional().default(500),
    expiresAt: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().optional().nullable(),
    isActive: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$boolean$3e$__["z"].boolean().optional().default(true)
});
const couponUpdateSchema = couponInputSchema.partial();
const couponValidateSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    code: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(1).max(32).toUpperCase(),
    subtotal: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$coerce$3e$__["z"].coerce.number().min(0)
});
}),"[project]/src/models/Category.ts [app-route] (ecmascript)",((__turbopack_context__) => {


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
}),"[project]/src/models/Product.ts [app-route] (ecmascript)",((__turbopack_context__) => {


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
}),"[project]/src/models/User.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "UserModel",
    ()=>UserModel
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__ = __turbopack_context__.i("[externals]/mongoose [external] (mongoose, cjs, [project]/node_modules/mongoose)");
;
const UserSchema = new __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["Schema"]({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    passwordHash: {
        type: String,
        required: true,
        select: false
    },
    role: {
        type: String,
        enum: [
            'customer',
            'admin'
        ],
        default: 'customer'
    },
    phone: {
        type: String,
        default: ''
    },
    city: {
        type: String,
        default: 'Lahore'
    },
    address: {
        type: String,
        default: ''
    },
    isActive: {
        type: Boolean,
        default: true
    },
    authVersion: {
        type: Number,
        default: 0,
        min: 0
    }
}, {
    timestamps: true
});
const UserModel = __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["default"].models.User || __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["default"].model('User', UserSchema);
}),"[project]/src/services/categoryService.ts [app-route] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createCategory",
    ()=>createCategory,
    "deleteCategory",
    ()=>deleteCategory,
    "getCategoryBySlug",
    ()=>getCategoryBySlug,
    "listCategories",
    ()=>listCategories,
    "mapCategoryDoc",
    ()=>mapCategoryDoc,
    "updateCategory",
    ()=>updateCategory
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__ = __turbopack_context__.i("[externals]/mongoose [external] (mongoose, cjs, [project]/node_modules/mongoose)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/data/catalog.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/db.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalogRules$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/catalogRules.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validators$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/validators.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Category$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/models/Category.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Product$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/models/Product.ts [app-route] (ecmascript)");
;
;
;
;
;
;
;
function mapCategoryDoc(doc, productCount = 0) {
    const parentSlug = doc.parentCategorySlug ?? null;
    const parentMeta = parentSlug ? __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CATEGORIES"].find((c)=>c.slug === parentSlug) : undefined;
    return {
        id: String(doc._id),
        slug: String(doc.slug),
        name: String(doc.name),
        tagline: String(doc.tagline),
        audience: doc.audience ?? 'Women',
        parentCategorySlug: parentSlug,
        parentCategory: parentMeta ? {
            slug: parentMeta.slug,
            name: parentMeta.name
        } : undefined,
        image: String(doc.image),
        imagePosition: doc.imagePosition ?? 'center center',
        subcategories: Array.isArray(doc.subcategories) ? doc.subcategories.map(String) : [],
        isActive: doc.isActive !== false,
        productCount
    };
}
async function listCategories(options) {
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isMongoConfigured"])()) {
        const categories = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CATEGORIES"].map((cat)=>({
                ...cat,
                id: cat.slug,
                isActive: true,
                productCount: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PRODUCTS"].filter((p)=>p.category === cat.slug || p.secondaryCategories?.includes(cat.slug)).length
            }));
        return {
            categories,
            source: 'static'
        };
    }
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["connectDB"])();
    const docs = options?.includeInactive ? await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Category$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CategoryModel"].find({}).sort({
        createdAt: 1
    }).lean() : await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Category$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CategoryModel"].find({
        isActive: true,
        audience: 'Women',
        slug: {
            $in: [
                ...__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalogRules$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["WOMENS_JEWELRY_CATEGORY_SLUGS"]
            ]
        }
    }).sort({
        createdAt: 1
    }).lean();
    if (await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Category$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CategoryModel"].estimatedDocumentCount() === 0) {
        return {
            categories: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CATEGORIES"].map((cat)=>({
                    ...cat,
                    id: cat.slug,
                    isActive: true,
                    productCount: __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PRODUCTS"].filter((p)=>p.category === cat.slug || p.secondaryCategories?.includes(cat.slug)).length
                })),
            source: 'static'
        };
    }
    const productCounts = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Product$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ProductModel"].aggregate([
        {
            $match: {
                isActive: true,
                gender: 'Women',
                categorySlug: {
                    $in: docs.map((category)=>category.slug)
                }
            }
        },
        {
            $project: {
                categorySlugs: {
                    $setUnion: [
                        [
                            '$categorySlug'
                        ],
                        {
                            $ifNull: [
                                '$secondaryCategories',
                                []
                            ]
                        }
                    ]
                }
            }
        },
        {
            $unwind: '$categorySlugs'
        },
        {
            $group: {
                _id: '$categorySlugs',
                count: {
                    $sum: 1
                }
            }
        }
    ]);
    const countMap = new Map(productCounts.map((c)=>[
            c._id,
            c.count
        ]));
    return {
        categories: docs.map((d)=>mapCategoryDoc(d, countMap.get(d.slug) ?? 0)),
        source: 'mongodb'
    };
}
async function getCategoryBySlug(slug) {
    const normalized = slug === 'gifts' ? 'gift-collection' : slug.toLowerCase().trim();
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$catalogRules$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isWomensJewelryCategorySlug"])(normalized)) return null;
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["isMongoConfigured"])()) {
        const cat = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CATEGORIES"].find((c)=>c.slug === normalized);
        return cat ? {
            ...cat,
            id: cat.slug,
            isActive: true
        } : null;
    }
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["connectDB"])();
    const doc = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Category$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CategoryModel"].findOne({
        slug: normalized,
        isActive: true,
        audience: 'Women'
    }).lean();
    if (doc) {
        return mapCategoryDoc(doc);
    }
    const fallback = __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$data$2f$catalog$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CATEGORIES"].find((c)=>c.slug === normalized);
    return await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Category$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CategoryModel"].estimatedDocumentCount() === 0 && fallback ? {
        ...fallback,
        id: fallback.slug,
        isActive: true
    } : null;
}
async function createCategory(input) {
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["connectDB"])();
    const slug = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validators$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["slugify"])(input.slug?.trim() || input.name);
    const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Category$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CategoryModel"].findOne({
        $or: [
            {
                slug
            },
            {
                name: {
                    $regex: `^${(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validators$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["escapeRegex"])(input.name)}$`,
                    $options: 'i'
                }
            }
        ]
    }).lean();
    if (existing) {
        throw new Error('A category with this name or slug already exists.');
    }
    const doc = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Category$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CategoryModel"].create({
        name: input.name,
        slug,
        tagline: input.tagline,
        audience: input.audience,
        image: input.image,
        imagePosition: input.imagePosition || 'center center',
        parentCategorySlug: input.parentCategorySlug || null,
        subcategories: input.subcategories?.length ? input.subcategories : [],
        isActive: input.isActive ?? true
    });
    return mapCategoryDoc(doc);
}
async function updateCategory(id, input) {
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["connectDB"])();
    if (!__TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["default"].Types.ObjectId.isValid(id)) return null;
    const updates = {};
    if (input.name !== undefined) updates.name = input.name;
    if (input.slug !== undefined) updates.slug = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$validators$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["slugify"])(input.slug);
    if (input.tagline !== undefined) updates.tagline = input.tagline;
    if (input.audience !== undefined) updates.audience = input.audience;
    if (input.image !== undefined) updates.image = input.image;
    if (input.imagePosition !== undefined) updates.imagePosition = input.imagePosition;
    if (input.parentCategorySlug !== undefined) updates.parentCategorySlug = input.parentCategorySlug;
    if (input.isActive !== undefined) updates.isActive = input.isActive;
    if (input.subcategories !== undefined) updates.subcategories = input.subcategories;
    const updated = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Category$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CategoryModel"].findByIdAndUpdate(id, updates, {
        new: true,
        runValidators: true
    }).lean();
    return updated ? mapCategoryDoc(updated) : null;
}
async function deleteCategory(id) {
    await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$db$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["connectDB"])();
    if (!__TURBOPACK__imported__module__$5b$externals$5d2f$mongoose__$5b$external$5d$__$28$mongoose$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f$mongoose$29$__["default"].Types.ObjectId.isValid(id)) return false;
    const linkedProducts = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Product$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ProductModel"].countDocuments({
        category: id
    });
    if (linkedProducts > 0) {
        throw new Error(`Cannot delete category while ${linkedProducts} product(s) are assigned to it.`);
    }
    const deleted = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$models$2f$Category$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["CategoryModel"].findByIdAndDelete(id);
    return Boolean(deleted);
}
})]})(),"[externals]/crypto [external] (crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),"[externals]/node:stream [external] (node:stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),"[externals]/path [external] (path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__1cbiwstf1a16l._.js.map