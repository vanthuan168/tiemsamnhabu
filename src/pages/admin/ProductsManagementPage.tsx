import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Eye, EyeOff, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { Loading } from '@/components/common/Loading';
import { formatPrice } from '@/lib/utils';
import {
  deleteProduct,
  getAllProductsForAdmin,
  getThumbnailUrl,
  toggleProductActive,
} from '@/services/productService';
import type { Product } from '@/types/product';

export function ProductsManagementPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [busyId, setBusyId] = useState<string | null>(null);

  async function loadProducts() {
    setLoading(true);
    try {
      const data = await getAllProductsForAdmin();
      setProducts(data);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProducts();
  }, []);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) => p.name.toLowerCase().includes(q));
  }, [products, search]);

  async function handleToggleActive(product: Product) {
    setBusyId(product.id);
    try {
      await toggleProductActive(product.id, !product.is_active);
      setProducts((prev) =>
        prev.map((p) =>
          p.id === product.id ? { ...p, is_active: !product.is_active } : p,
        ),
      );
    } finally {
      setBusyId(null);
    }
  }

  async function handleDelete(product: Product) {
    const confirmed = window.confirm(
      `Bạn có chắc muốn xóa "${product.name}"? Các ảnh liên quan cũng sẽ bị xóa.`,
    );
    if (!confirmed) return;

    setBusyId(product.id);
    try {
      await deleteProduct(product);
      setProducts((prev) => prev.filter((p) => p.id !== product.id));
    } finally {
      setBusyId(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1
            className="text-2xl font-bold text-earth-800 sm:text-3xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Quản lý sản phẩm
          </h1>
          <p className="mt-1 text-sm text-herbal-900/65">
            Thêm mới, chỉnh sửa giá, ẩn/hiện hoặc xóa sản phẩm.
          </p>
        </div>

        <Link
          to="/admin/products/new"
          className="inline-flex h-11 items-center gap-2 rounded-full bg-herbal-600 px-5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-herbal-700"
        >
          <Plus className="h-4 w-4" />
          Thêm sản phẩm
        </Link>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-herbal-900/45" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Tìm theo tên sản phẩm..."
          className="h-10 w-full rounded-full border border-cream-200 bg-white pl-10 pr-4 text-sm focus:border-herbal-500 focus:outline-none"
        />
      </div>

      {loading ? (
        <Loading text="Đang tải danh sách sản phẩm..." />
      ) : (
        <div className="overflow-hidden rounded-3xl border border-cream-200 bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-cream-200 bg-cream-100/70 text-xs uppercase text-earth-700">
                <tr>
                  <th className="px-5 py-3.5 font-semibold">Hình ảnh</th>
                  <th className="px-5 py-3.5 font-semibold">Tên sản phẩm</th>
                  <th className="px-5 py-3.5 font-semibold">Giá bán</th>
                  <th className="px-5 py-3.5 font-semibold">Trạng thái</th>
                  <th className="px-5 py-3.5 text-right font-semibold">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-cream-100">
                {filtered.map((product) => (
                  <tr key={product.id} className="hover:bg-cream-50/70">
                    <td className="px-5 py-3">
                      <img
                        src={getThumbnailUrl(product)}
                        alt={product.name}
                        className="h-12 w-12 rounded-xl object-cover ring-1 ring-cream-200"
                      />
                    </td>
                    <td className="px-5 py-3">
                      <p className="font-semibold text-earth-800">{product.name}</p>
                      <p className="text-xs text-herbal-900/55">/{product.slug}</p>
                    </td>
                    <td className="px-5 py-3 font-semibold text-amber-deep">
                      {formatPrice(product.price)}
                    </td>
                    <td className="px-5 py-3">
                      <button
                        type="button"
                        disabled={busyId === product.id}
                        onClick={() => handleToggleActive(product)}
                        className={
                          product.is_active
                            ? 'inline-flex items-center gap-1.5 rounded-full bg-herbal-100 px-3 py-1 text-xs font-semibold text-herbal-700 hover:bg-herbal-200 cursor-pointer'
                            : 'inline-flex items-center gap-1.5 rounded-full bg-cream-200 px-3 py-1 text-xs font-semibold text-herbal-900/65 hover:bg-cream-300 cursor-pointer'
                        }
                      >
                        {product.is_active ? (
                          <>
                            <Eye className="h-3.5 w-3.5" /> Hiện
                          </>
                        ) : (
                          <>
                            <EyeOff className="h-3.5 w-3.5" /> Ẩn
                          </>
                        )}
                      </button>
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          to={`/admin/products/${product.id}/edit`}
                          className="inline-flex h-8 items-center gap-1 rounded-lg border border-cream-200 bg-cream-50 px-3 text-xs font-semibold text-earth-800 hover:bg-cream-200"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Sửa
                        </Link>
                        <button
                          type="button"
                          disabled={busyId === product.id}
                          onClick={() => handleDelete(product)}
                          className="inline-flex h-8 items-center gap-1 rounded-lg border border-red-200 bg-red-50 px-3 text-xs font-semibold text-red-700 hover:bg-red-100 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Xóa
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}

                {filtered.length === 0 && (
                  <tr>
                    <td
                      colSpan={5}
                      className="px-5 py-10 text-center text-sm text-herbal-900/60"
                    >
                      Không tìm thấy sản phẩm nào.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
