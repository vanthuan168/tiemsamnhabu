import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { formatPrice } from '@/lib/utils';
import { getThumbnailUrl } from '@/services/productService';
import type { Product } from '@/types/product';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const thumb = getThumbnailUrl(product);

  return (
    <Link
      to={`/products/${product.slug}`}
      className="group flex flex-col overflow-hidden rounded-3xl border border-cream-200 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-cream-300 hover:shadow-md"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-cream-100">
        <img
          src={thumb}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.is_featured && (
          <span className="absolute left-3 top-3 inline-flex items-center gap-1 rounded-full bg-cream-50/95 px-3 py-1 text-[11px] font-semibold text-earth-700 shadow-xs backdrop-blur-xs">
            <Sparkles className="h-3 w-3 text-amber-brand" />
            Bán chạy
          </span>
        )}
        {product.category && (
          <span className="absolute bottom-3 left-3 rounded-full bg-herbal-900/75 px-3 py-1 text-[11px] font-medium text-cream-100 backdrop-blur-xs">
            {product.category.name}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3
          className="text-lg font-bold text-earth-800 transition-colors group-hover:text-herbal-700"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          {product.name}
        </h3>
        <p className="mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed text-herbal-900/70">
          {product.description}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-cream-100 pt-3.5">
          <div>
            <span className="text-xs text-herbal-900/50">Giá chỉ</span>
            <p className="text-lg font-bold text-amber-deep">{formatPrice(product.price)}</p>
          </div>
          <span className="inline-flex h-9 items-center gap-1 rounded-full bg-cream-100 px-3.5 text-xs font-semibold text-earth-800 transition-colors group-hover:bg-herbal-600 group-hover:text-white">
            Xem chi tiết
            <ArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </Link>
  );
}
