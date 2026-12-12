import { useRef, useState, type ChangeEvent } from 'react';
import { ImagePlus, Star, Trash2 } from 'lucide-react';
import { uploadProductImage } from '@/services/imageService';
import type { ProductImageInput } from '@/services/productService';

interface ImageUploaderProps {
  productId: string;
  images: ProductImageInput[];
  onChange: (nextImages: ProductImageInput[]) => void;
  onRemoveStoragePath: (storagePath: string) => void;
}

export function ImageUploader({
  productId,
  images,
  onChange,
  onRemoveStoragePath,
}: ImageUploaderProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileSelect(e: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;

    setError(null);
    setUploading(true);
    try {
      const uploaded: ProductImageInput[] = [];
      for (const file of files) {
        const res = await uploadProductImage(productId, file);
        uploaded.push({
          image_url: res.image_url,
          storage_path: res.storage_path,
          is_thumbnail: images.length === 0 && uploaded.length === 0,
          sort_order: images.length + uploaded.length,
        });
      }
      onChange([...images, ...uploaded]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload ảnh thất bại.');
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = '';
    }
  }

  function handleSetThumbnail(index: number) {
    const next = images.map((img, i) => ({
      ...img,
      is_thumbnail: i === index,
    }));
    onChange(next);
  }

  function handleRemove(index: number) {
    const target = images[index];
    if (target?.storage_path) {
      onRemoveStoragePath(target.storage_path);
    }
    const remaining = images.filter((_, i) => i !== index);
    if (remaining.length > 0 && !remaining.some((img) => img.is_thumbnail)) {
      remaining[0] = { ...remaining[0], is_thumbnail: true };
    }
    onChange(remaining);
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-xs font-semibold text-earth-800">
          Hình ảnh sản phẩm (tự động nén WebP)
        </label>
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="inline-flex h-9 items-center gap-1.5 rounded-full bg-cream-200 px-4 text-xs font-semibold text-earth-800 hover:bg-cream-300 cursor-pointer disabled:opacity-50"
        >
          <ImagePlus className="h-4 w-4" />
          {uploading ? 'Đang tải ảnh...' : 'Chọn nhiều ảnh'}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>

      {error && (
        <p className="rounded-xl bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
          {error}
        </p>
      )}

      {images.length === 0 ? (
        <div
          onClick={() => inputRef.current?.click()}
          className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-cream-300 bg-cream-50 py-8 text-center hover:bg-cream-100/60"
        >
          <ImagePlus className="h-8 w-8 text-earth-600/60" />
          <p className="mt-2 text-xs font-medium text-herbal-900/65">
            Nhấn để chọn một hoặc nhiều hình ảnh (JPG, PNG, WebP ≤ 5MB)
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {images.map((img, idx) => (
            <div
              key={`${img.storage_path}-${idx}`}
              className="group relative overflow-hidden rounded-2xl border border-cream-200 bg-cream-100"
            >
              <img
                src={img.image_url}
                alt={`Ảnh ${idx + 1}`}
                className="aspect-square w-full object-cover"
              />
              {img.is_thumbnail && (
                <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-herbal-600 px-2 py-0.5 text-[10px] font-semibold text-white">
                  <Star className="h-2.5 w-2.5 fill-current" />
                  Ảnh đại diện
                </span>
              )}
              <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-herbal-950/70 px-2 py-1.5 text-[11px] text-white opacity-95">
                {!img.is_thumbnail ? (
                  <button
                    type="button"
                    onClick={() => handleSetThumbnail(idx)}
                    className="hover:text-cream-300 cursor-pointer"
                  >
                    Đặt đại diện
                  </button>
                ) : (
                  <span className="text-cream-300">Chính</span>
                )}
                <button
                  type="button"
                  onClick={() => handleRemove(idx)}
                  aria-label="Xóa ảnh"
                  className="text-red-300 hover:text-red-200 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
