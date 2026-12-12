import { useState, type FormEvent } from 'react';
import { Save } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { ImageUploader } from '@/components/admin/ImageUploader';
import {
  generateSlug,
  type ProductImageInput,
  type ProductInput,
} from '@/services/productService';
import type { Category } from '@/types/category';
import type { Product } from '@/types/product';

interface ProductFormProps {
  categories: Category[];
  initialProduct?: Product | null;
  onSubmit: (
    input: ProductInput,
    images: ProductImageInput[],
    removedStoragePaths: string[],
  ) => Promise<void>;
}

export function ProductForm({
  categories,
  initialProduct,
  onSubmit,
}: ProductFormProps) {
  const [name, setName] = useState(initialProduct?.name ?? '');
  const [slug, setSlug] = useState(initialProduct?.slug ?? '');
  const [categoryId, setCategoryId] = useState(
    initialProduct?.category_id ?? categories[0]?.id ?? '',
  );
  const [price, setPrice] = useState(String(initialProduct?.price ?? 12000));
  const [description, setDescription] = useState(initialProduct?.description ?? '');
  const [ingredients, setIngredients] = useState(initialProduct?.ingredients ?? '');
  const [videoUrl, setVideoUrl] = useState(initialProduct?.video_url ?? '');
  const [isActive, setIsActive] = useState(initialProduct?.is_active ?? true);
  const [isFeatured, setIsFeatured] = useState(initialProduct?.is_featured ?? false);
  const [sortOrder, setSortOrder] = useState(String(initialProduct?.sort_order ?? 0));
  const [images, setImages] = useState<ProductImageInput[]>(
    (initialProduct?.images ?? []).map((img) => ({
      id: img.id,
      image_url: img.image_url,
      storage_path: img.storage_path,
      is_thumbnail: img.is_thumbnail,
      sort_order: img.sort_order,
    })),
  );
  const [removedPaths, setRemovedPaths] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const tempProductId = initialProduct?.id ?? `new-${Date.now()}`;

  function handleNameChange(value: string) {
    setName(value);
    if (!initialProduct) {
      setSlug(generateSlug(value));
    }
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await onSubmit(
        {
          category_id: categoryId,
          name: name.trim(),
          slug: slug.trim() || generateSlug(name),
          description: description.trim(),
          ingredients: ingredients.trim(),
          video_url: videoUrl.trim() || null,
          price: Number(price) || 0,
          is_active: isActive,
          is_featured: isFeatured,
          sort_order: Number(sortOrder) || 0,
        },
        images,
        removedPaths,
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể lưu sản phẩm.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6 rounded-3xl border border-cream-200 bg-white p-6 shadow-xs sm:p-8"
    >
      {error && (
        <div className="rounded-2xl border border-red-200 bg-red-50 p-3.5 text-xs font-medium text-red-700">
          {error}
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-earth-800">
            Tên sản phẩm *
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => handleNameChange(e.target.value)}
            placeholder="Ví dụ: Chè dưỡng nhan"
            className="mt-1.5 h-11 w-full rounded-xl border border-cream-200 bg-cream-50 px-3.5 text-sm focus:border-herbal-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-earth-800">
            Đường dẫn (Slug) *
          </label>
          <input
            type="text"
            required
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="che-duong-nhan"
            className="mt-1.5 h-11 w-full rounded-xl border border-cream-200 bg-cream-50 px-3.5 text-sm focus:border-herbal-500 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-earth-800">Danh mục</label>
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-xl border border-cream-200 bg-cream-50 px-3.5 text-sm focus:border-herbal-500 focus:outline-none"
          >
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-semibold text-earth-800">
            Giá bán (VNĐ) *
          </label>
          <input
            type="number"
            min={0}
            step={1000}
            required
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-xl border border-cream-200 bg-cream-50 px-3.5 text-sm focus:border-herbal-500 focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-earth-800">Mô tả sản phẩm</label>
        <textarea
          rows={3}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Mô tả hương vị, công dụng của sản phẩm..."
          className="mt-1.5 w-full rounded-xl border border-cream-200 bg-cream-50 p-3.5 text-sm focus:border-herbal-500 focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-earth-800">Thành phần</label>
        <textarea
          rows={2}
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
          placeholder="Ví dụ: Tuyết yến, nhựa đào, kỷ tử, táo đỏ, hạt sen..."
          className="mt-1.5 w-full rounded-xl border border-cream-200 bg-cream-50 p-3.5 text-sm focus:border-herbal-500 focus:outline-none"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold text-earth-800">
          Link video giới thiệu (không bắt buộc)
        </label>
        <input
          type="url"
          value={videoUrl}
          onChange={(e) => setVideoUrl(e.target.value)}
          placeholder="Dán link YouTube / YouTube Shorts / TikTok / Facebook Reels..."
          className="mt-1.5 h-11 w-full rounded-xl border border-cream-200 bg-cream-50 px-3.5 text-sm focus:border-herbal-500 focus:outline-none"
        />
        <p className="mt-1 text-[11px] text-herbal-900/55">
          Gắn link giúp video tải nhanh và không tốn dung lượng miễn phí của Supabase.
        </p>
      </div>

      <ImageUploader
        productId={tempProductId}
        images={images}
        onChange={setImages}
        onRemoveStoragePath={(path) => setRemovedPaths((prev) => [...prev, path])}
      />

      <div className="grid gap-4 border-t border-cream-200 pt-5 sm:grid-cols-3">
        <label className="flex items-center gap-2.5 text-sm font-medium text-earth-800 cursor-pointer">
          <input
            type="checkbox"
            checked={isActive}
            onChange={(e) => setIsActive(e.target.checked)}
            className="h-4 w-4 accent-herbal-600"
          />
          Hiển thị trên website
        </label>

        <label className="flex items-center gap-2.5 text-sm font-medium text-earth-800 cursor-pointer">
          <input
            type="checkbox"
            checked={isFeatured}
            onChange={(e) => setIsFeatured(e.target.checked)}
            className="h-4 w-4 accent-herbal-600"
          />
          Sản phẩm nổi bật
        </label>

        <div className="flex items-center gap-2">
          <label className="text-xs font-semibold text-earth-800">Thứ tự:</label>
          <input
            type="number"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            className="h-9 w-20 rounded-lg border border-cream-200 bg-cream-50 px-2.5 text-sm"
          />
        </div>
      </div>

      <div className="flex justify-end pt-2">
        <Button type="submit" disabled={submitting} size="lg">
          <Save className="h-4 w-4" />
          {submitting
            ? 'Đang lưu...'
            : initialProduct
              ? 'Cập nhật sản phẩm'
              : 'Tạo sản phẩm'}
        </Button>
      </div>
    </form>
  );
}
