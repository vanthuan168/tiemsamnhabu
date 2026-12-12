import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Gift,
  Leaf,
  MessageCircle,
  Sparkles,
  Truck,
} from 'lucide-react';
import { Loading } from '@/components/common/Loading';
import { ProductGrid } from '@/components/product/ProductGrid';
import { useProducts } from '@/hooks/useProducts';
import { STORE_INFO } from '@/lib/constants';

export function HomePage() {
  const { products, loading } = useProducts();
  const featuredProducts = products.filter((p) => p.is_featured).slice(0, 4);

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-gradient-to-b from-cream-100 via-cream-100/70 to-cream-50">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-cream-300/40 blur-3xl" />
        <div className="pointer-events-none absolute -left-24 bottom-0 h-72 w-72 rounded-full bg-herbal-100/70 blur-3xl" />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:py-20">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-earth-600/20 bg-white/80 px-4 py-1.5 text-xs font-semibold text-earth-700 shadow-xs backdrop-blur-xs">
              <Sparkles className="h-3.5 w-3.5 text-amber-brand" />
              Nấu thủ công mỗi ngày • 100% thảo mộc tự nhiên
            </div>

            <h1
              className="text-4xl font-bold leading-tight text-earth-800 sm:text-5xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Thanh mát mỗi ngày cùng{' '}
              <span className="text-herbal-600">{STORE_INFO.name}</span>
            </h1>

            <p className="max-w-lg text-base leading-relaxed text-herbal-900/75">
              Chè dưỡng nhan 12 vị hổ phách óng ả và nước sâm thảo mộc đậm vị truyền thống.
              Ngọt thanh tự nhiên từ đường phèn, giải nhiệt tức thì cho cả gia đình.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/products"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-herbal-600 px-7 text-sm font-semibold text-white shadow-sm transition-all hover:bg-herbal-700"
              >
                Xem thực đơn
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={STORE_INFO.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-earth-600/25 bg-white px-7 text-sm font-semibold text-earth-800 shadow-xs transition-all hover:bg-cream-100"
              >
                <MessageCircle className="h-4 w-4 text-herbal-600" />
                Đặt hàng qua Zalo
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-medium text-herbal-900/70">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-herbal-600" />
                Mua 10 chai tặng 1 chai
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-herbal-600" />
                Freeship dưới 5km
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] border-4 border-white bg-cream-200 shadow-xl">
              <img
                src="/images/menu-nha-bu.jpg"
                alt="Menu Tiệm Sâm Nhà Bu — Chè dưỡng nhan và Nước sâm"
                className="aspect-[4/4.6] w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 hidden rounded-2xl border border-cream-200 bg-white/95 p-4 shadow-lg backdrop-blur-xs sm:block">
              <p className="text-xs font-medium text-herbal-900/60">Giá chỉ từ</p>
              <p className="text-2xl font-bold text-amber-deep">12.000đ</p>
              <p className="text-[11px] font-medium text-herbal-600">Ướp lạnh giao tận nơi</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-herbal-600">
              Thực đơn Nhà Bu
            </span>
            <h2
              className="mt-1 text-3xl font-bold text-earth-800"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Sản phẩm nổi bật
            </h2>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-herbal-700 hover:text-herbal-600"
          >
            Xem tất cả sản phẩm
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading ? (
          <Loading text="Đang tải thực đơn..." />
        ) : (
          <ProductGrid products={featuredProducts} />
        )}
      </section>

      {/* Promotion Banner: Mua 10 tặng 1 */}
      <section className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-herbal-700 via-herbal-600 to-earth-700 p-8 text-white shadow-lg sm:p-12">
          <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-cream-300/20 blur-2xl" />
          <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="space-y-2.5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-cream-300/20 px-3.5 py-1 text-xs font-semibold text-cream-200 ring-1 ring-cream-200/30">
                <Gift className="h-3.5 w-3.5" />
                Ưu đãi đặc biệt
              </span>
              <h2
                className="text-3xl font-bold text-cream-100 sm:text-4xl"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {STORE_INFO.promotion}
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-cream-100/85 sm:text-base">
                Áp dụng cho tất cả các dòng Chè dưỡng nhan &amp; Nước sâm thảo mộc. Đặt chung cùng
                bạn bè, đồng nghiệp hoặc trữ tủ lạnh cho cả gia đình cực tiết kiệm!
              </p>
            </div>
            <a
              href={STORE_INFO.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-cream-200 px-7 text-sm font-bold text-earth-800 shadow-sm transition-all hover:bg-cream-300"
            >
              <MessageCircle className="h-4 w-4" />
              Nhắn Zalo đặt ngay
            </a>
          </div>
        </div>
      </section>

      {/* About Tiệm Sâm Nhà Bu */}
      <section id="gioi-thieu" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="overflow-hidden rounded-[2rem] border border-cream-200 bg-cream-100 shadow-md">
            <img
              src="/images/san-pham-tu-lanh.jpg"
              alt="Chè dưỡng nhan và nước sâm Nhà Bu bảo quản lạnh"
              className="aspect-[4/3.5] w-full object-cover"
            />
          </div>

          <div className="space-y-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-herbal-600">
              <Leaf className="h-3.5 w-3.5" />
              Câu chuyện thương hiệu
            </span>
            <h2
              className="text-3xl font-bold text-earth-800"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Về {STORE_INFO.name}
            </h2>
            <p className="text-sm leading-relaxed text-herbal-900/80 sm:text-base">
              Tại <strong>{STORE_INFO.name}</strong>, từng chai chè dưỡng nhan và nước sâm đều
              được tuyển chọn nguyên liệu kỹ lưỡng, nấu chậm giữ trọn hương vị thảo mộc tự nhiên,
              không chất bảo quản và không phẩm màu.
            </p>
            <p className="text-sm leading-relaxed text-herbal-900/80 sm:text-base">
              Sản phẩm được đóng chai sạch sẽ, ướp lạnh sâu để khi giao đến tay bạn luôn mát lành,
              ngon trọn vị như vừa nấu tại nhà.
            </p>
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="rounded-2xl border border-cream-200 bg-white p-4 text-center">
                <p className="text-xl font-bold text-herbal-700">100%</p>
                <p className="mt-0.5 text-xs text-herbal-900/65">Thảo mộc tự nhiên</p>
              </div>
              <div className="rounded-2xl border border-cream-200 bg-white p-4 text-center">
                <p className="text-xl font-bold text-amber-deep">Mới</p>
                <p className="mt-0.5 text-xs text-herbal-900/65">Nấu mỗi ngày</p>
              </div>
              <div className="rounded-2xl border border-cream-200 bg-white p-4 text-center">
                <p className="text-xl font-bold text-earth-700">10+1</p>
                <p className="mt-0.5 text-xs text-herbal-900/65">Mua 10 tặng 1</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shipping Policy */}
      <section className="border-t border-cream-200 bg-cream-100/60 py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-herbal-600">
              <Truck className="h-4 w-4" />
              Giao hàng tận nơi
            </span>
            <h2
              className="mt-1 text-3xl font-bold text-earth-800"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Chính sách giao hàng
            </h2>
            <p className="mt-2 text-sm text-herbal-900/70">
              Giao nhanh giữ lạnh, biểu phí rõ ràng theo khoảng cách.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {STORE_INFO.shippingPolicy.map((tier) => (
              <div
                key={tier.range}
                className={
                  tier.highlight
                    ? 'rounded-3xl border-2 border-herbal-500 bg-white p-6 text-center shadow-sm'
                    : 'rounded-3xl border border-cream-200 bg-white p-6 text-center shadow-xs'
                }
              >
                <p className="text-sm font-medium text-herbal-900/70">{tier.range}</p>
                <p
                  className={
                    tier.highlight
                      ? 'mt-2 text-2xl font-bold text-herbal-600'
                      : 'mt-2 text-2xl font-bold text-earth-800'
                  }
                >
                  {tier.fee}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
