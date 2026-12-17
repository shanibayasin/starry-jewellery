import { connectDB } from '@/lib/db';
import {
  DELETED_IMAGE_FALLBACK,
  extractCloudinaryPublicId,
  referencesCloudinaryImage,
} from '@/lib/cloudinaryImage';
import { CategoryModel } from '@/models/Category';
import { CollectionModel } from '@/models/Collection';
import { HeroSlideModel } from '@/models/HeroSlide';
import { ProductModel } from '@/models/Product';
import { ShaadiSeasonCardModel } from '@/models/ShaadiSeasonCard';

export interface MediaImageReference {
  type: 'Product' | 'Category' | 'Hero slide' | 'Collection' | 'Shaadi Season';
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
  const [products, categories, slides, collections, cards] = await Promise.all([
    ProductModel.find().select('name images cloudinaryPublicIds isActive').lean(),
    CategoryModel.find().select('name image imagePublicId isActive').lean(),
    HeroSlideModel.find().select('image imagePublicId isActive').lean(),
    CollectionModel.find().select('name image cloudinaryPublicId isActive').lean(),
    ShaadiSeasonCardModel.find().select('title image imagePublicId isActive').lean(),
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

  return referencesById;
}

export async function clearCloudinaryImageReferences(publicId: string): Promise<void> {
  await connectDB();
  const [products, categories, slides, collections, cards] = await Promise.all([
    ProductModel.find().select('images cloudinaryPublicIds').lean(),
    CategoryModel.find().select('image imagePublicId').lean(),
    HeroSlideModel.find().select('image imagePublicId').lean(),
    CollectionModel.find().select('image cloudinaryPublicId').lean(),
    ShaadiSeasonCardModel.find().select('image imagePublicId').lean(),
  ]);

  for (const product of products) {
    const imageIds = product.cloudinaryPublicIds ?? [];
    const images = product.images ?? [];
    const explicitlyMatchedImageIndexes = new Set<number>();
    let canRemoveMatchedId = false;
    if (imageIds.length === images.length) {
      imageIds.forEach((imageId, index) => {
        if (imageId === publicId) explicitlyMatchedImageIndexes.add(index);
      });
      canRemoveMatchedId = explicitlyMatchedImageIndexes.size > 0;
    }
    const urlMatchedImages = images.map((image) => referencesCloudinaryImage(image, publicId));
    if (urlMatchedImages.some(Boolean)) canRemoveMatchedId = true;
    const remainingImages = images.filter(
      (image, index) =>
        !explicitlyMatchedImageIndexes.has(index) &&
        !referencesCloudinaryImage(image, publicId)
    );
    const remainingIds = imageIds.filter(
      (imageId) => imageId !== publicId || !canRemoveMatchedId
    );
    if (remainingImages.length !== images.length || remainingIds.length !== imageIds.length) {
      await ProductModel.updateOne(
        { _id: product._id },
        {
          $set: {
            images: remainingImages.length ? remainingImages : [DELETED_IMAGE_FALLBACK],
            cloudinaryPublicIds: remainingIds,
          },
        }
      );
    }
  }

  for (const category of categories) {
    if (
      category.imagePublicId === publicId ||
      referencesCloudinaryImage(category.image, publicId)
    ) {
      await CategoryModel.updateOne(
        { _id: category._id },
        { $set: { image: DELETED_IMAGE_FALLBACK, imagePublicId: '' } }
      );
    }
  }
  for (const slide of slides) {
    if (
      slide.imagePublicId === publicId ||
      referencesCloudinaryImage(slide.image, publicId)
    ) {
      await HeroSlideModel.updateOne(
        { _id: slide._id },
        { $set: { image: DELETED_IMAGE_FALLBACK, imagePublicId: '', isActive: false } }
      );
    }
  }
  for (const collection of collections) {
    if (
      collection.cloudinaryPublicId === publicId ||
      referencesCloudinaryImage(collection.image, publicId)
    ) {
      await CollectionModel.updateOne(
        { _id: collection._id },
        { $set: { image: DELETED_IMAGE_FALLBACK, cloudinaryPublicId: '' } }
      );
    }
  }
  for (const card of cards) {
    if (
      card.imagePublicId === publicId ||
      referencesCloudinaryImage(card.image, publicId)
    ) {
      await ShaadiSeasonCardModel.updateOne(
        { _id: card._id },
        { $set: { image: DELETED_IMAGE_FALLBACK, imagePublicId: '', isActive: false } }
      );
    }
  }

  const remainingReferences = await findCloudinaryImageReferences(publicId);
  if (remainingReferences.length > 0) {
    throw new Error('Some MongoDB image references could not be cleared. The Cloudinary image was not deleted.');
  }
}
