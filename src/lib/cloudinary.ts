import { v2 as cloudinary } from 'cloudinary';

export interface CloudinaryUploadOptions {
  publicId?: string;
  overwrite?: boolean;
}

export class CloudinaryApiError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'CloudinaryApiError';
  }
}

function cloudinaryErrorMessage(error: unknown): string {
  if (error instanceof Error) return error.message;
  if (typeof error === 'object' && error !== null && 'error' in error) {
    const nested = error.error;
    if (typeof nested === 'object' && nested !== null && 'message' in nested) {
      return String(nested.message);
    }
  }
  return 'Cloudinary API request failed.';
}

export function isCloudinaryConfigured(): boolean {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME?.trim() &&
      process.env.CLOUDINARY_API_KEY?.trim() &&
      process.env.CLOUDINARY_API_SECRET?.trim()
  );
}

export function configureCloudinary() {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME?.trim(),
    api_key: process.env.CLOUDINARY_API_KEY?.trim(),
    api_secret: process.env.CLOUDINARY_API_SECRET?.trim(),
    secure: true,
  });
}

export async function listCloudinaryImages(nextCursor?: string): Promise<{
  images: Array<{
    publicId: string;
    url: string;
    format: string;
    width: number;
    height: number;
    bytes: number;
    createdAt: string;
    folder: string;
  }>;
  nextCursor: string | null;
}> {
  if (!isCloudinaryConfigured()) {
    throw new Error('Cloudinary environment variables are not configured.');
  }

  configureCloudinary();
  let result;
  try {
    result = await cloudinary.api.resources({
      resource_type: 'image',
      type: 'upload',
      max_results: 100,
      ...(nextCursor ? { next_cursor: nextCursor } : {}),
    });
  } catch (error) {
    throw new CloudinaryApiError(cloudinaryErrorMessage(error));
  }

  return {
    images: result.resources.map((resource: {
      public_id: string;
      secure_url: string;
      format: string;
      width: number;
      height: number;
      bytes: number;
      created_at: string;
      folder?: string;
    }) => ({
      publicId: resource.public_id,
      url: resource.secure_url,
      format: resource.format,
      width: resource.width,
      height: resource.height,
      bytes: resource.bytes,
      createdAt: resource.created_at,
      folder: resource.folder ?? '',
    })),
    nextCursor: result.next_cursor ?? null,
  };
}

export async function deleteCloudinaryImage(publicId: string): Promise<boolean> {
  if (!isCloudinaryConfigured()) {
    throw new Error('Cloudinary environment variables are not configured.');
  }

  configureCloudinary();
  let result;
  try {
    result = await cloudinary.uploader.destroy(publicId, {
      resource_type: 'image',
      type: 'upload',
      invalidate: true,
    });
  } catch (error) {
    throw new CloudinaryApiError(cloudinaryErrorMessage(error));
  }
  return result.result === 'ok';
}

export async function uploadImageBufferToCloudinary(
  buffer: Buffer,
  folder = 'starry-jewellery',
  options: CloudinaryUploadOptions = {}
): Promise<{ url: string; publicId: string }> {
  if (!isCloudinaryConfigured()) {
    throw new Error('Cloudinary environment variables are not configured.');
  }

  configureCloudinary();

  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: 'image',
        ...(options.publicId ? { public_id: options.publicId } : {}),
        ...(options.overwrite !== undefined ? { overwrite: options.overwrite } : {}),
      },
      (error, result) => {
        if (error || !result) {
          reject(error ?? new Error('Cloudinary upload failed.'));
          return;
        }
        resolve({
          url: result.secure_url,
          publicId: result.public_id,
        });
      }
    );

    stream.end(buffer);
  });
}

export async function getCloudinaryImageByPublicId(
  publicId: string
): Promise<{ url: string; publicId: string } | null> {
  if (!isCloudinaryConfigured()) {
    throw new Error('Cloudinary environment variables are not configured.');
  }

  configureCloudinary();

  try {
    const result = await cloudinary.api.resource(publicId, {
      resource_type: 'image',
      type: 'upload',
    });
    return { url: result.secure_url, publicId: result.public_id };
  } catch (error: unknown) {
    const apiError =
      typeof error === 'object' && error !== null && 'error' in error
        ? error.error
        : error;
    if (
      typeof apiError === 'object' &&
      apiError !== null &&
      'http_code' in apiError &&
      apiError.http_code === 404
    ) {
      return null;
    }
    throw new CloudinaryApiError(cloudinaryErrorMessage(error));
  }
}
