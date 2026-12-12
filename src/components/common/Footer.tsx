import { Link } from 'react-router-dom';
import { Facebook, Leaf, MessageCircle, Phone } from 'lucide-react';
import { STORE_INFO } from '@/lib/constants';

export function Footer() {
  return (
    <footer className="border-t border-cream-200 bg-herbal-900 text-cream-100">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-cream-200 text-herbal-700">
                <Leaf className="h-5 w-5" />
              </div>
              <span
                className="text-xl font-bold text-cream-200"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {STORE_INFO.name}
              </span>
            </div>
            <p className="text-sm leading-relaxed text-cream-100/80">
              {STORE_INFO.tagline}. Nguyên liệu tự nhiên, nấu mới mỗi ngày, giao tận nơi nhanh chóng.
            </p>
            <div className="inline-flex items-center rounded-full bg-amber-brand/20 px-3.5 py-1 text-xs font-semibold text-cream-300 ring-1 ring-cream-300/30">
              Ưu đãi: {STORE_INFO.promotion}
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-cream-300">
              Điều hướng
            </h3>
            <ul className="space-y-2 text-sm text-cream-100/80">
              <li>
                <Link to="/" className="hover:text-cream-300 transition-colors">
                  Trang chủ
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-cream-300 transition-colors">
                  Thực đơn sản phẩm
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-cream-300 transition-colors">
                  Liên hệ &amp; Giao hàng
                </Link>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-cream-300">
              Đặt hàng &amp; Kết nối
            </h3>
            <div className="space-y-2.5 text-sm text-cream-100/85">
              <a
                href={STORE_INFO.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-cream-300 transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-cream-300" />
                Zalo: Đặt hàng nhanh
              </a>
              <a
                href={STORE_INFO.fanpageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-cream-300 transition-colors"
              >
                <Facebook className="h-4 w-4 text-cream-300" />
                Fanpage: {STORE_INFO.name}
              </a>
              <a
                href={`tel:${STORE_INFO.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2.5 hover:text-cream-300 transition-colors"
              >
                <Phone className="h-4 w-4 text-cream-300" />
                Hotline: {STORE_INFO.phone}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-cream-100/15 pt-6 text-xs text-cream-100/60 sm:flex-row">
          <p>© {new Date().getFullYear()} {STORE_INFO.name}. All rights reserved.</p>
          <p>Freeship dưới 5km • Trên 5km ship 15k • Trên 15km ship 25k</p>
        </div>
      </div>
    </footer>
  );
}
