import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { ProductForm } from '@/components/admin/ProductForm';
import { Loading } from '@/components/common/Loading';
import { getActiveCategories } from '@/services/categoryService';
import {
  createProduct,
  getProductById,
  updateProduct,
  type ProductImageInput,
  type ProductInput,
} from '@/services/productService';
import type { Category } from '@/types/category';
import type { Product } from '@/types/product';

export function ProductFormPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [categories, setCategories] = useState<Category[]>([]);
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      setLoading(true);
      try {
        const [cats, prod] = await Promise.all([
          getActiveCategories(),
          id ? getProductById(id) : Promise.resolve(null),
        ]);
        if (active) {
          setCategories(cats);
          setProduct(prod);
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [id]);

  async function handleSubmit(
    input: ProductInput,
    images: ProductImageInput[],
    removedStoragePaths: string[],
  ) {
    if (isEdit && id) {
      await updateProduct(id, input, images, removedStoragePaths);
    } else {
      await createProduct(input, images);
    }
    navigate('/admin/products');
  }

  if (loading) return <Loading text="Đang tải biểu mẫu..." />;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <Link
          to="/admin/products"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-herbal-700 hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Quay lại danh sách sản phẩm
        </Link>
        <h1
          className="mt-2 text-2xl font-bold text-earth-800 sm:text-3xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {isEdit ? `Chỉnh sửa: ${product?.name ?? ''}` : 'Thêm sản phẩm mới'}
        </h1>
      </div>

      <ProductForm
        categories={categories}
        initialProduct={product}
        onSubmit={handleSubmit}
      />
    </div>
  );
}
