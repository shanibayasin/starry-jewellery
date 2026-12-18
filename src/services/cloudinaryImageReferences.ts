import { deleteCloudinaryImage, isCloudinaryConfigured } from '@/lib/cloudinary';
import { findCloudinaryImageReferences } from '@/services/mediaLibraryService';

export type CloudinaryImageCleanupStatus =
  | 'unchanged'
  | 'deleted'
  | 'referenced'
  | 'not-configured'
  | 'failed';

export async function hasCloudinaryImageReferences(publicId: string): Promise<boolean> {
  return (await findCloudinaryImageReferences(publicId)).length > 0;
}

export async function cleanupReplacedCloudinaryImage(
  previousPublicId: string,
  nextPublicId: string
): Promise<CloudinaryImageCleanupStatus> {
  if (!previousPublicId || previousPublicId === nextPublicId) return 'unchanged';
  if (!isCloudinaryConfigured()) return 'not-configured';
  if (!/^[A-Za-z0-9][A-Za-z0-9_./-]*$/.test(previousPublicId) ||
      previousPublicId.includes('..') ||
      previousPublicId.includes('//')) {
    return 'failed';
  }

  try {
    if (await hasCloudinaryImageReferences(previousPublicId)) return 'referenced';
    if (await hasCloudinaryImageReferences(previousPublicId)) return 'referenced';
    return (await deleteCloudinaryImage(previousPublicId)) ? 'deleted' : 'failed';
  } catch {
    return 'failed';
  }
}
