import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Gift, Leaf, MessageCircle, Truck } from 'lucide-react';
import { Loading } from '@/components/common/Loading';
import { ProductGallery } from '@/components/product/ProductGallery';
import { ProductVideo } from '@/components/product/ProductVideo';
import { buildZaloOrderLink, STORE_INFO } from '@/lib/constants';
import { formatPrice } from '@/lib/utils';
import { getProductBySlug } from '@/services/productService';
import type { Product } from '@/types/product';

export function ProductDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      if (!slug) return;
      setLoading(true);
      try {
        const data = await getProductBySlug(slug);
        if (active) setProduct(data);
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return <Loading text="Đang tải thông tin sản phẩm..." />;
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1
          className="text-2xl font-bold text-earth-800"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Không tìm thấy sản phẩm
        </h1>
        <p className="mt-2 text-sm text-herbal-900/70">
          Sản phẩm này có thể đã tạm ẩn hoặc đường dẫn không tồn tại.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-herbal-600 px-6 text-sm font-semibold text-white hover:bg-herbal-700"
        >
          <ArrowLeft className="h-4 w-4" />
          Quay lại thực đơn
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <Link
        to="/products"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-herbal-700 hover:text-herbal-600"
      >
        <ArrowLeft className="h-4 w-4" />
        Quay lại danh sách sản phẩm
      </Link>

      <div className="grid gap-10 lg:grid-cols-2">
        <ProductGallery images={product.images} productName={product.name} />

        <div className="flex flex-col space-y-6">
          <div>
            {product.category && (
              <span className="inline-flex items-center rounded-full bg-cream-200 px-3.5 py-1 text-xs font-semibold text-earth-800">
                {product.category.name}
              </span>
            )}
            <h1
              className="mt-3 text-3xl font-bold text-earth-800 sm:text-4xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {product.name}
            </h1>
            <p className="mt-3 text-3xl font-bold text-amber-deep">
              {formatPrice(product.price)}
            </p>
          </div>

          <div className="space-y-2 border-t border-cream-200 pt-5">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-herbal-700">
              Mô tả sản phẩm
            </h2>
            <p className="text-sm leading-relaxed text-herbal-900/80 sm:text-base">
              {product.description}
            </p>
          </div>

          {product.ingredients && (
            <div className="rounded-2xl border border-cream-200 bg-cream-100/60 p-5">
              <h2 className="flex items-center gap-2 text-sm font-semibold text-earth-800">
                <Leaf className="h-4 w-4 text-herbal-600" />
                Thành phần tự nhiên
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-herbal-900/80">
                {product.ingredients}
              </p>
            </div>
          )}

          <div className="space-y-3 pt-2">
            <a
              href={buildZaloOrderLink(product.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-13 w-full items-center justify-center gap-2.5 rounded-full bg-[#0068FF] px-6 text-base font-semibold text-white shadow-sm transition-all hover:bg-[#0055D4]"
            >
              <MessageCircle className="h-5 w-5" />
              Đặt hàng qua Zalo ngay
            </a>
            <p className="text-center text-xs text-herbal-900/60">
              Nhắn tin trực tiếp với {STORE_INFO.name} để chốt số lượng và địa chỉ giao hàng.
            </p>
          </div>

          <div className="grid gap-3 border-t border-cream-200 pt-5 sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-2xl bg-white p-4 ring-1 ring-cream-200">
              <Gift className="mt-0.5 h-5 w-5 shrink-0 text-amber-brand" />
              <div>
                <p className="text-xs font-bold text-earth-800">{STORE_INFO.promotion}</p>
                <p className="mt-0.5 text-xs text-herbal-900/65">
                  Áp dụng mọi đơn đặt hàng
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 rounded-2xl bg-white p-4 ring-1 ring-cream-200">
              <Truck className="mt-0.5 h-5 w-5 shrink-0 text-herbal-600" />
              <div>
                <p className="text-xs font-bold text-earth-800">Freeship dưới 5km</p>
                <p className="mt-0.5 text-xs text-herbal-900/65">
                  Trên 5km: 15k • Trên 15km: 25k
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {product.video_url && (
        <ProductVideo url={product.video_url} title={product.name} />
      )}
    </div>
  );
}
