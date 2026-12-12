import { useMemo, useState } from 'react';
import { ArrowUpDown, Search } from 'lucide-react';
import { Loading } from '@/components/common/Loading';
import { ProductGrid } from '@/components/product/ProductGrid';
import { useProducts } from '@/hooks/useProducts';
import { cn } from '@/lib/utils';

type SortOption = 'default' | 'price-asc' | 'price-desc';

export function ProductsPage() {
  const { products, categories, loading, error } = useProducts();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('default');

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      const matchesCat =
        selectedCategory === 'all' || p.category_id === selectedCategory;
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [products, selectedCategory, searchQuery, sortBy]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="mb-8 space-y-2">
        <span className="text-xs font-semibold uppercase tracking-widest text-herbal-600">
          Thực đơn mỗi ngày
        </span>
        <h1
          className="text-3xl font-bold text-earth-800 sm:text-4xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Sản phẩm Tiệm Sâm Nhà Bu
        </h1>
        <p className="text-sm text-herbal-900/70">
          Chọn món yêu thích và nhắn Zalo để Nhà Bu giao lạnh tận nơi. Mua 10 chai tặng 1 chai!
        </p>
      </div>

      {/* Filters & Search */}
      <div className="mb-8 flex flex-col gap-4 rounded-3xl border border-cream-200 bg-white p-4 shadow-xs lg:flex-row lg:items-center lg:justify-between">
        {/* Categories */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={cn(
              'rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer',
              selectedCategory === 'all'
                ? 'bg-herbal-600 text-white'
                : 'bg-cream-100 text-earth-800 hover:bg-cream-200',
            )}
          >
            Tất cả
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              className={cn(
                'rounded-full px-4 py-2 text-xs font-semibold transition-colors cursor-pointer',
                selectedCategory === cat.id
                  ? 'bg-herbal-600 text-white'
                  : 'bg-cream-100 text-earth-800 hover:bg-cream-200',
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Search & Sort */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1 sm:w-64">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-herbal-900/45" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm chè dưỡng nhan, sâm..."
              className="h-10 w-full rounded-full border border-cream-200 bg-cream-50 pl-10 pr-4 text-sm text-herbal-950 placeholder:text-herbal-900/45 focus:border-herbal-500 focus:outline-none"
            />
          </div>

          <div className="relative flex items-center">
            <ArrowUpDown className="pointer-events-none absolute left-3.5 h-4 w-4 text-herbal-900/50" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sắp xếp theo giá"
              className="h-10 appearance-none rounded-full border border-cream-200 bg-cream-50 pl-9 pr-8 text-xs font-semibold text-earth-800 focus:border-herbal-500 focus:outline-none cursor-pointer"
            >
              <option value="default">Mặc định</option>
              <option value="price-asc">Giá: Thấp đến cao</option>
              <option value="price-desc">Giá: Cao đến thấp</option>
            </select>
          </div>
        </div>
      </div>

      {error && (
        <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <Loading text="Đang tải danh sách sản phẩm..." />
      ) : (
        <ProductGrid
          products={filteredProducts}
          emptyMessage="Không tìm thấy sản phẩm nào khớp với từ khóa của bạn."
        />
      )}
    </div>
  );
}
