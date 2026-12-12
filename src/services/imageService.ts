import { isSupabaseConfigured, supabase } from '@/lib/supabase';

const BUCKET = 'product-images';
const MAX_FILE_SIZE_MB = 5;

export interface UploadedImage {
  image_url: string;
  storage_path: string;
}

async function compressToWebP(file: File, maxWidth = 1200, quality = 0.82): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      const scale = Math.min(1, maxWidth / img.width);
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject(new Error('Không thể xử lý ảnh trên trình duyệt này.'));
        return;
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      canvas.toBlob(
        (blob) => {
          if (blob) resolve(blob);
          else reject(new Error('Nén ảnh sang WebP thất bại.'));
        },
        'image/webp',
        quality,
      );
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Không thể đọc file hình ảnh.'));
    };
    img.src = objectUrl;
  });
}

export async function uploadProductImage(
  productId: string,
  file: File,
): Promise<UploadedImage> {
  if (!file.type.startsWith('image/')) {
    throw new Error(`File "${file.name}" không phải là hình ảnh hợp lệ.`);
  }
  if (file.size > MAX_FILE_SIZE_MB * 1024 * 1024) {
    throw new Error(`File "${file.name}" vượt quá giới hạn ${MAX_FILE_SIZE_MB}MB.`);
  }

  const webpBlob = await compressToWebP(file);
  const fileName = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.webp`;
  const storagePath = `products/${productId}/${fileName}`;

  if (!isSupabaseConfigured || !supabase) {
    // Demo fallback: local object URL
    const localUrl = URL.createObjectURL(webpBlob);
    return { image_url: localUrl, storage_path: storagePath };
  }

  const { error } = await supabase.storage.from(BUCKET).upload(storagePath, webpBlob, {
    contentType: 'image/webp',
    upsert: false,
  });

  if (error) throw error;

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(storagePath);
  return {
    image_url: data.publicUrl,
    storage_path: storagePath,
  };
}

export async function deleteStorageImages(paths: string[]): Promise<void> {
  const validPaths = paths.filter((p) => p && !p.startsWith('http'));
  if (validPaths.length === 0 || !isSupabaseConfigured || !supabase) return;

  const { error } = await supabase.storage.from(BUCKET).remove(validPaths);
  if (error) {
    console.error('Lỗi khi xóa file ảnh trên Storage:', error.message);
  }
}
