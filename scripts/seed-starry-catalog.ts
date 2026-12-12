import fs from 'node:fs/promises';
import path from 'node:path';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });

import { connectDB } from '../src/lib/db';
import { uploadImageBufferToCloudinary } from '../src/lib/cloudinary';
import { CategoryModel } from '../src/models/Category';
import { CollectionModel } from '../src/models/Collection';
import { ProductModel } from '../src/models/Product';
import { createProduct } from '../src/services/productService';

interface CategorySeed {
  name: string;
  slug: string;
  tagline: string;
  parentCategorySlug?: string;
  subcategories?: string[];
}

const categorySeeds: CategorySeed[] = [
  { name: 'Earrings', slug: 'earrings', tagline: 'Elegant earrings for every occasion', subcategories: ['Stud Earrings','Hoop Earrings','Drop Earrings','Jhumkas','Chandbali','Ear Cuffs','Pearl Earrings','Bridal Earrings'] },
  { name: 'Necklaces', slug: 'necklaces', tagline: 'Statement and everyday necklaces', subcategories: ['Pendant Necklaces','Chain Necklaces','Choker Necklaces','Pearl Necklaces','Statement Necklaces','Bridal Necklaces'] },
  { name: 'Rings', slug: 'rings', tagline: 'Rings made for meaningful moments', subcategories: ['Engagement Rings','Wedding Rings','Solitaire Rings','Couple Rings','Promise Rings','Cocktail Rings','Stackable Rings','Adjustable Rings'] },
  { name: 'Bracelets', slug: 'bracelets', tagline: 'Elegant bracelets for the wrist', subcategories: ['Chain Bracelets','Charm Bracelets','Pearl Bracelets','Tennis Bracelets','Cuff Bracelets'] },
  { name: 'Bangles', slug: 'bangles', tagline: 'Traditional and modern bangles', subcategories: ['Gold-Plated Bangles','Bridal Bangles','Stone Bangles','Kada'] },
  { name: 'Anklets', slug: 'anklets', tagline: 'Graceful anklets and payals' },
  { name: 'Nose Pins', slug: 'nose-pins', tagline: 'Delicate nose jewelry' },
  { name: 'Jewelry Sets', slug: 'jewelry-sets', tagline: 'Coordinated jewelry ensembles' },
  { name: 'Bridal Jewelry Sets', slug: 'bridal-jewelry-sets', tagline: 'Complete bridal jewelry sets' },
  { name: 'Hair Jewelry', slug: 'hair-jewelry', tagline: 'Jewelry for beautiful hair styling', subcategories: ['Hair Clips','Hair Pins','Maang Tikka','Matha Patti','Bridal Hair Accessories'] },
  { name: 'Brooches', slug: 'brooches', tagline: 'Classic and contemporary brooches' },
  { name: 'Jewelry Boxes', slug: 'jewelry-boxes', tagline: 'Keepsake jewelry storage' },
  { name: 'Jewelry Gift Sets', slug: 'jewelry-gift-sets', tagline: 'Thoughtful jewelry gifts' },
];

const subcategoryNames = categorySeeds.flatMap((category) =>
  (category.subcategories || []).map((name) => ({ name, parentSlug: category.slug }))
);

const collections = [
  'Everyday Wear','Office Wear','Casual Wear','Party Wear','Wedding Collection','Bridal Collection','Engagement Collection','Mehndi Collection','Eid Collection','Festive Collection','Anniversary Gifts','Birthday Gifts',"Valentine's Gifts",'Mother’s Day Gifts','Luxury Collection','Minimalist Jewelry','Pearl Collection','Gold-Plated Collection','Silver Jewelry Collection','New Arrivals','Best Sellers','Trending Jewelry',
];

const productNames = [
  ['Elegant Pearl Drop Earrings','Earrings','Pearl Earrings'],['Rose Gold Hoop Earrings','Earrings','Hoop Earrings'],['Traditional Gold Jhumkas','Earrings','Jhumkas'],['Crystal Chandbali Earrings','Earrings','Chandbali'],['Minimal Pearl Stud Earrings','Earrings','Stud Earrings'],['Zircon Ear Cuff','Earrings','Ear Cuffs'],['Bridal Polki Drop Earrings','Earrings','Bridal Earrings'],['Silver-Tone Casual Hoops','Earrings','Hoop Earrings'],
  ['Minimalist Heart Pendant','Necklaces','Pendant Necklaces'],['Royal Gold-Plated Necklace','Necklaces','Statement Necklaces'],['Pearl Strand Necklace','Necklaces','Pearl Necklaces'],['Kundan Bridal Choker','Necklaces','Bridal Necklaces'],['Delicate Gold Chain Necklace','Necklaces','Chain Necklaces'],['Crystal Stone Choker','Necklaces','Choker Necklaces'],['Mehndi Pearl Collar Necklace','Necklaces','Statement Necklaces'],['Classic Solitaire Pendant','Necklaces','Pendant Necklaces'],
  ['Diamond-Style Engagement Ring','Rings','Engagement Rings'],['Classic Wedding Band','Rings','Wedding Rings'],['Radiant Solitaire Ring','Rings','Solitaire Rings'],['Gold-Plated Couple Rings','Rings','Couple Rings'],['Promise Heart Ring','Rings','Promise Rings'],['Emerald-Tone Cocktail Ring','Rings','Cocktail Rings'],['Stackable Pearl Ring Set','Rings','Stackable Rings'],['Adjustable Crystal Statement Ring','Rings','Adjustable Rings'],
  ['Luxury Tennis Bracelet','Bracelets','Tennis Bracelets'],['Charm Link Bracelet','Bracelets','Charm Bracelets'],['Pearl Strand Bracelet','Bracelets','Pearl Bracelets'],['Gold Chain Bracelet','Bracelets','Chain Bracelets'],['Rose Gold Cuff Bracelet','Bracelets','Cuff Bracelets'],['Zircon Party Bracelet','Bracelets','Tennis Bracelets'],
  ['Traditional Mehndi Bangles','Bangles','Gold-Plated Bangles'],['Bridal Kundan Bangle Set','Bangles','Bridal Bangles'],['Stone-Studded Bangles','Bangles','Stone Bangles'],['Royal Gold Kada','Bangles','Kada'],['Daily Wear Gold Bangle Pair','Bangles','Gold-Plated Bangles'],['Emerald Bridal Kada','Bangles','Bridal Bangles'],
  ['Pearl Payal Anklets','Anklets','Pearl'],['Minimal Gold Chain Anklet','Anklets','Minimal'],['Mehndi Bell Anklets','Anklets','Mehndi'],['Pearl Nose Pin','Nose Pins','Classic'],['Crystal Bridal Nose Pin','Nose Pins','Bridal'],['Zircon Adjustable Nose Pin','Nose Pins','Adjustable'],
  ['Eid Special Jewelry Set','Jewelry Sets','Everyday Jewelry Sets'],['Festive Pearl Jewelry Set','Jewelry Sets','Festive Jewelry Sets'],['Bridal Kundan Necklace Set','Jewelry Sets','Bridal Jewelry Sets'],['Royal Bridal Jewelry Suite','Jewelry Sets','Bridal Jewelry Sets'],['Floral Maang Tikka','Hair Jewelry','Maang Tikka'],['Pearl Hair Clip','Hair Jewelry','Hair Clips'],['Crystal Matha Patti','Hair Jewelry','Matha Patti'],['Bridal Hair Pin Set','Hair Jewelry','Bridal Hair Accessories'],['Pearl Flower Brooch','Brooches','Fashion Brooches'],['Velvet Jewelry Gift Box','Jewelry Boxes','Jewelry Storage'],['starry Anniversary Gift Set','Jewelry Gift Sets','Anniversary'],
];

const imageFiles = [
  'gold_jhumka_earrings_1796227151935.jpg','diamond_gold_ring_1796227152462.jpg','gold_bangles_stack_1796227152887.jpg','hero_bridal_gold_set_1796227151793.jpg','couple_rings_gift_box_1796227154377.jpg','starry_hero_bridal_1796748249334.jpg','starry_hair_bow_clip_1796748249175.jpg','starry_gift_box_1796748250198.jpg','starry_bag_handbag_1796748248551.jpg','starry_perfume_fragrance_1796748249650.jpg','starry_watch_sunglasses_1796748249474.jpg','mens_signet_chain_1796227152695.jpg',
];

function slugify(value: string) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function categoryImage(slug: string) {
  const map: Record<string, string> = {
    earrings: 'gold_jhumka_earrings_1796227151935.jpg',
    necklaces: 'hero_bridal_gold_set_1796227151793.jpg',
    rings: 'diamond_gold_ring_1796227152462.jpg',
    bracelets: 'mens_signet_chain_1796227152695.jpg',
    bangles: 'gold_bangles_stack_1796227152887.jpg',
    anklets: 'couple_rings_gift_box_1796227154377.jpg',
  };
  return `/images/${map[slug] || 'starry_hero_bridal_1796748249334.jpg'}`;
}

async function main() {
  await connectDB();

  const categoryIdBySlug = new Map<string, string>();
  for (const seed of categorySeeds) {
    let category = await CategoryModel.findOne({ slug: seed.slug });
    if (!category) {
      category = await CategoryModel.create({
        name: seed.name,
        slug: seed.slug,
        tagline: seed.tagline,
        audience: 'Women',
        image: categoryImage(seed.slug),
        subcategories: seed.subcategories || [],
        parentCategorySlug: null,
        isActive: true,
      });
    } else {
      await CategoryModel.updateOne({ _id: category._id }, {
        name: seed.name,
        tagline: seed.tagline,
        subcategories: seed.subcategories || [],
        parentCategorySlug: null,
        isActive: true,
      });
    }
    categoryIdBySlug.set(seed.slug, String(category._id));
  }

  for (const sub of subcategoryNames) {
    const slug = slugify(sub.name);
    let category = await CategoryModel.findOne({ slug });
    if (!category) {
      category = await CategoryModel.create({
        name: sub.name,
        slug,
        tagline: `${sub.name} from starry Jewels & Accessories`,
        audience: 'Women',
        image: categoryImage(sub.parentSlug),
        subcategories: [],
        parentCategorySlug: sub.parentSlug,
        isActive: true,
      });
    } else {
      await CategoryModel.updateOne({ _id: category._id }, {
        name: sub.name,
        tagline: `${sub.name} from starry Jewels & Accessories`,
        parentCategorySlug: sub.parentSlug,
        isActive: true,
      });
    }
    categoryIdBySlug.set(slug, String(category._id));
  }

  const collectionIds = new Map<string, string>();
  for (let i = 0; i < collections.length; i++) {
    const name = collections[i];
    const slug = slugify(name);
    let collection = await CollectionModel.findOne({ slug });
    if (!collection) {
      collection = await CollectionModel.create({
        name,
        slug,
        subtitle: `${name} from starry`,
        description: `Shop our curated ${name.toLowerCase()} jewelry edit.`,
        image: `/images/${imageFiles[i % imageFiles.length]}`,
        productIds: [],
        displayOrder: i + 1,
        isActive: true,
        featuredOnHome: i < 8,
      });
    } else {
      await CollectionModel.updateOne({ _id: collection._id }, {
        name,
        subtitle: `${name} from starry`,
        description: `Shop our curated ${name.toLowerCase()} jewelry edit.`,
        displayOrder: i + 1,
        isActive: true,
        featuredOnHome: i < 8,
      });
    }
    collectionIds.set(slug, String(collection._id));
  }

  let uploadedCount = 0;
  let createdCount = 0;
  let updatedCount = 0;
  for (let i = 0; i < productNames.length; i++) {
    const [name, parentCategoryName, subcategoryName] = productNames[i];
    const slug = slugify(name);
    const parentSeed = categorySeeds.find((c) => c.name === parentCategoryName);
    if (!parentSeed) throw new Error(`Missing category ${parentCategoryName}`);
    const subcategorySlug = slugify(subcategoryName);
    const categorySlug = categoryIdBySlug.has(subcategorySlug) ? subcategorySlug : parentSeed.slug;
    const existingBeforeUpload = await ProductModel.findOne({ $or: [{ slug }, { name }] });
    let imageUrl = `/images/${imageFiles[i % imageFiles.length]}`;
    let publicId = '';
    if (existingBeforeUpload?.images?.[0] && String(existingBeforeUpload.images[0]).includes('res.cloudinary.com')) {
      imageUrl = String(existingBeforeUpload.images[0]);
      publicId = Array.isArray(existingBeforeUpload.cloudinaryPublicIds)
        ? String(existingBeforeUpload.cloudinaryPublicIds[0] || '')
        : '';
    } else {
      const sourceFile = path.join(process.cwd(), 'public', 'images', imageFiles[i % imageFiles.length]);
      const buffer = await fs.readFile(sourceFile);
      const upload = await uploadImageBufferToCloudinary(buffer, 'starry/products');
      imageUrl = upload.url;
      publicId = upload.publicId;
      uploadedCount++;
    }

    const regularPrice = 1499 + (i * 1373) % 18000;
    const onSale = i % 4 === 0;
    const salePrice = onSale ? Math.round(regularPrice * 0.82) : null;
    const occasion = i % 5 === 0 ? 'Wedding Collection' : i % 5 === 1 ? 'Everyday Wear' : i % 5 === 2 ? 'Party Wear' : i % 5 === 3 ? 'Eid Collection' : 'Festive Collection';
    const collectionSlug = slugify(occasion);

    const existing = existingBeforeUpload;
    if (!existing) {
      await createProduct({
        name,
        slug,
        description: `${name} crafted for starry with premium finishing, comfortable wear and elegant Pakistani occasion styling. Presented in a keepsake gift box.`,
        shortDescription: `A refined ${name.toLowerCase()} for memorable everyday and occasion wear.`,
        category: categorySlug,
        gender: 'Women',
        productType: parentSeed.slug === 'rings' ? 'Diamond & Gemstone' : subcategoryName.toLowerCase().includes('pearl') ? 'Pearl' : parentSeed.slug === 'bridal-jewelry-sets' ? 'Polki & Kundan' : '18K Gold',
        price: regularPrice,
        discountPrice: salePrice,
        images: [imageUrl],
        sku: `starry-${String(i + 1).padStart(3, '0')}`,
        stock: 8 + (i * 3) % 42,
        material: subcategoryName.toLowerCase().includes('pearl') ? 'Freshwater pearl and gold-plated alloy' : 'Gold-plated brass, zircon and enamel',
        weight: `${8 + (i % 12)}.${i % 10} g`,
        purityOptions: ['Champagne Gold','Silver Tone'],
        sizeOptions: ['Standard','Adjustable'],
        colors: ['Champagne Gold','Pearl White','Rose Gold'],
        occasions: [occasion],
        subcategory: subcategoryName,
        collectionSlug,
        cloudinaryPublicIds: publicId ? [publicId] : [],
        featured: i % 3 === 0,
        isBestSeller: i % 5 === 0,
        isNewArrival: i < 14,
        isActive: true,
        tag: i % 4 === 0 ? 'Sale' : i < 14 ? 'New' : 'starry',
      });
      createdCount++;
    } else {
      await ProductModel.updateOne({ _id: existing._id }, {
        name,
        slug,
        description: `${name} crafted for starry with premium finishing, comfortable wear and elegant Pakistani occasion styling. Presented in a keepsake gift box.`,
        shortDescription: `A refined ${name.toLowerCase()} for memorable everyday and occasion wear.`,
        price: regularPrice,
        discountPrice: salePrice,
        stock: 8 + (i * 3) % 42,
        images: [imageUrl],
        subcategory: subcategoryName,
        colors: ['Champagne Gold','Pearl White','Rose Gold'],
        occasions: [occasion],
        collectionSlug,
        cloudinaryPublicIds: publicId ? [publicId] : [],
        featured: i % 3 === 0,
        isBestSeller: i % 5 === 0,
        isNewArrival: i < 14,
        isActive: true,
      });
      updatedCount++;
    }
  }

  const products = await ProductModel.find({ isActive: true })
    .select('_id collectionSlug occasions isNewArrival isBestSeller')
    .lean();
  for (const collection of await CollectionModel.find().lean()) {
    const matchingIds = products
      .filter((product) => {
        if (collection.slug === 'new-arrivals') return Boolean((product as unknown as { isNewArrival?: boolean }).isNewArrival);
        if (collection.slug === 'best-sellers') return Boolean((product as unknown as { isBestSeller?: boolean }).isBestSeller);
        if (collection.slug === 'trending-jewelry') return Number(String(product._id).charCodeAt(0)) % 2 === 0;
        return String(product.collectionSlug || '') === collection.slug;
      })
      .map((product) => product._id);
    await CollectionModel.updateOne({ _id: collection._id }, { productIds: matchingIds });
  }

  const categoryCount = await CategoryModel.countDocuments();
  const subcategoryCount = await CategoryModel.countDocuments({ parentCategorySlug: { $ne: null } });
  const collectionCount = await CollectionModel.countDocuments();
  const productCount = await ProductModel.countDocuments();
  const publicIdCount = await ProductModel.countDocuments({ cloudinaryPublicIds: { $exists: true, $ne: [] } });

  console.log(JSON.stringify({
    categoryCount,
    subcategoryCount,
    collectionCount,
    productCount,
    uploadedCount,
    publicIdCount,
    createdCount,
    updatedCount,
  }, null, 2));
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
