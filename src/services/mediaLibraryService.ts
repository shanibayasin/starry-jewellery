import { connectDB } from '@/lib/db';
import { extractCloudinaryPublicId, referencesCloudinaryImage } from '@/lib/cloudinaryImage';
import { CategoryModel } from '@/models/Category';
import { CollectionModel } from '@/models/Collection';
import { HeroSlideModel } from '@/models/HeroSlide';
import { OrderModel } from '@/models/Order';
import { ProductModel } from '@/models/Product';
import { ShaadiSeasonCardModel } from '@/models/ShaadiSeasonCard';
import { getHomepagePromoBanners } from '@/services/homepagePromoBannerService';

export interface MediaImageReference {
  type:
    | 'Product'
    | 'Category'
    | 'Hero slide'
    | 'Collection'
    | 'Shaadi Season'
    | 'Homepage banner'
    | 'Order';
  name: string;
  active: boolean;
}

export async function findCloudinaryImageReferences(
  publicId: string
): Promise<MediaImageReference[]> {
  const references = await findCloudinaryImageReferencesForAssets([publicId]);
  return references.get(publicId) ?? [];
}

export async function findCloudinaryImageReferencesForAssets(
  publicIds: string[]
): Promise<Map<string, MediaImageReference[]>> {
  await connectDB();
  const referencesById = new Map(
    publicIds.map((publicId) => [publicId, [] as MediaImageReference[]])
  );
  const addReference = (publicId: string, reference: MediaImageReference) => {
    referencesById.get(publicId)?.push(reference);
  };
  const [products, categories, slides, collections, cards, banners, orders] = await Promise.all([
    ProductModel.find().select('name images cloudinaryPublicIds isActive').lean(),
    CategoryModel.find().select('name image imagePublicId isActive').lean(),
    HeroSlideModel.find()
      .select('image imagePublicId mobileImage mobileImagePublicId isActive')
      .lean(),
    CollectionModel.find().select('name image cloudinaryPublicId isActive').lean(),
    ShaadiSeasonCardModel.find().select('title image imagePublicId isActive').lean(),
    getHomepagePromoBanners(),
    OrderModel.find().select('orderNumber items.image items.name').lean(),
  ]);

  for (const product of products) {
    const usedIds = new Set(product.cloudinaryPublicIds ?? []);
    for (const image of product.images ?? []) {
      const publicId = extractCloudinaryPublicId(image);
      if (publicId) usedIds.add(publicId);
    }
    for (const publicId of usedIds) {
      addReference(publicId, { type: 'Product', name: product.name, active: product.isActive !== false });
    }
  }
  for (const category of categories) {
    const publicIds = new Set([
      category.imagePublicId,
      extractCloudinaryPublicId(category.image ?? ''),
    ].filter(Boolean));
    for (const publicId of publicIds) {
      addReference(publicId, { type: 'Category', name: category.name, active: category.isActive !== false });
    }
  }
  for (const slide of slides) {
    const publicIds = new Set([
      slide.imagePublicId,
      extractCloudinaryPublicId(slide.image ?? ''),
      slide.mobileImagePublicId,
      extractCloudinaryPublicId(slide.mobileImage ?? ''),
    ].filter(Boolean));
    for (const publicId of publicIds) {
      addReference(publicId, {
        type: 'Hero slide',
        name: `Hero slide ${String(slide._id)}`,
        active: slide.isActive !== false,
      });
    }
  }
  for (const collection of collections) {
    const publicIds = new Set([
      collection.cloudinaryPublicId,
      extractCloudinaryPublicId(collection.image ?? ''),
    ].filter(Boolean));
    for (const publicId of publicIds) {
      addReference(publicId, {
        type: 'Collection',
        name: collection.name,
        active: collection.isActive !== false,
      });
    }
  }
  for (const card of cards) {
    const publicIds = new Set([
      card.imagePublicId,
      extractCloudinaryPublicId(card.image ?? ''),
    ].filter(Boolean));
    for (const publicId of publicIds) {
      addReference(publicId, {
        type: 'Shaadi Season',
        name: card.title,
        active: card.isActive !== false,
      });
    }
  }
  for (const banner of banners) {
    const publicId = banner.imagePublicId || extractCloudinaryPublicId(banner.image);
    if (publicId) {
      addReference(publicId, {
        type: 'Homepage banner',
        name: banner.title,
        active: banner.active,
      });
    }
  }
  for (const order of orders) {
    for (const item of order.items ?? []) {
      const publicId = extractCloudinaryPublicId(item.image ?? '');
      if (publicId) {
        addReference(publicId, {
          type: 'Order',
          name: `${order.orderNumber}: ${item.name}`,
          active: false,
        });
      }
    }
  }

  return referencesById;
}
