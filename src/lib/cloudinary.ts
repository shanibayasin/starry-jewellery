import { v2 as cloudinary } from 'cloudinary';

export interface CloudinaryUploadOptions {
  publicId?: string;
  overwrite?: boolean;
}

export function isCloudinaryConfigured(): boolean {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME?.trim() &&
      process.env.CLOUDINARY_API_KEY?.trim() &&
      process.env.CLOUDINARY_API_SECRET?.trim()
  );
}

function configureCloudinary() {
  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME?.trim(),
    api_key: process.env.CLOUDINARY_API_KEY?.trim(),
    api_secret: process.env.CLOUDINARY_API_SECRET?.trim(),
    secure: true,
  });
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
        transformation: [{ quality: 'auto', fetch_format: 'auto' }],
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
    const result = await cloudinary.api.resource(publicId, { resource_type: 'image' });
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
    throw error;
  }
}
