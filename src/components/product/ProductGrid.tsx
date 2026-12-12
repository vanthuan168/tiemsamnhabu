import { ProductCard } from '@/components/product/ProductCard';
import type { Product } from '@/types/product';

interface ProductGridProps {
  products: Product[];
  emptyMessage?: string;
}

export function ProductGrid({
  products,
  emptyMessage = 'Hiện chưa có sản phẩm phù hợp.',
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-cream-300 bg-cream-100/50 px-6 py-14 text-center">
        <p className="text-sm font-medium text-earth-700">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
