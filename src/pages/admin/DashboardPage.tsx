import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, Package, Plus, Sparkles } from 'lucide-react';
import { Loading } from '@/components/common/Loading';
import { formatPrice } from '@/lib/utils';
import { getAllProductsForAdmin, getThumbnailUrl } from '@/services/productService';
import type { Product } from '@/types/product';

export function DashboardPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAllProductsForAdmin()
      .then(setProducts)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loading text="Đang tải thống kê..." />;

  const totalCount = products.length;
  const activeCount = products.filter((p) => p.is_active).length;
  const hiddenCount = totalCount - activeCount;
  const recentProducts = [...products]
    .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
    .slice(0, 5);

  const stats = [
    {
      label: 'Tổng số sản phẩm',
      value: totalCount,
      icon: Package,
      color: 'bg-cream-200 text-earth-800',
    },
    {
      label: 'Đang hiển thị',
      value: activeCount,
      icon: Eye,
      color: 'bg-herbal-100 text-herbal-700',
    },
    {
      label: 'Đang ẩn',
      value: hiddenCount,
      icon: EyeOff,
      color: 'bg-amber-brand/15 text-amber-deep',
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1
            className="text-2xl font-bold text-earth-800 sm:text-3xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Tổng quan cửa hàng
          </h1>
          <p className="mt-1 text-sm text-herbal-900/65">
            Theo dõi nhanh trạng thái sản phẩm trên website.
          </p>
        </div>

        <Link
          to="/admin/products/new"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-herbal-600 px-5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-herbal-700"
        >
          <Plus className="h-4 w-4" />
          Thêm sản phẩm mới
        </Link>
      </div>

      {/* Stat Cards */}
      <div className="grid gap-4 sm:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="flex items-center gap-4 rounded-3xl border border-cream-200 bg-white p-5 shadow-xs"
            >
              <div
                className={`flex h-12 w-12 items-center justify-center rounded-2xl ${stat.color}`}
              >
                <Icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-medium text-herbal-900/60">{stat.label}</p>
                <p className="mt-0.5 text-2xl font-bold text-earth-800">{stat.value}</p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Products */}
      <div className="rounded-3xl border border-cream-200 bg-white p-6 shadow-xs">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-base font-bold text-earth-800">
            <Sparkles className="h-4 w-4 text-amber-brand" />
            Sản phẩm mới thêm
          </h2>
          <Link
            to="/admin/products"
            className="text-xs font-semibold text-herbal-700 hover:underline"
          >
            Quản lý tất cả →
          </Link>
        </div>

        <div className="divide-y divide-cream-100">
          {recentProducts.map((product) => (
            <div
              key={product.id}
              className="flex items-center justify-between gap-4 py-3"
            >
              <div className="flex items-center gap-3">
                <img
                  src={getThumbnailUrl(product)}
                  alt={product.name}
                  className="h-12 w-12 rounded-xl object-cover ring-1 ring-cream-200"
                />
                <div>
                  <p className="text-sm font-semibold text-earth-800">{product.name}</p>
                  <p className="text-xs font-medium text-amber-deep">
                    {formatPrice(product.price)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span
                  className={
                    product.is_active
                      ? 'rounded-full bg-herbal-100 px-3 py-1 text-xs font-semibold text-herbal-700'
                      : 'rounded-full bg-cream-200 px-3 py-1 text-xs font-semibold text-herbal-900/60'
                  }
                >
                  {product.is_active ? 'Hiện' : 'Ẩn'}
                </span>
                <Link
                  to={`/admin/products/${product.id}/edit`}
                  className="text-xs font-semibold text-herbal-700 hover:underline"
                >
                  Sửa
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
