import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Leaf, Menu, MessageCircle, X } from 'lucide-react';
import { STORE_INFO } from '@/lib/constants';
import { cn } from '@/lib/utils';

const navLinks = [
  { to: '/', label: 'Trang chủ' },
  { to: '/products', label: 'Sản phẩm' },
  { to: '/#gioi-thieu', label: 'Giới thiệu', isAnchor: true },
  { to: '/contact', label: 'Liên hệ' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-cream-200/80 bg-cream-50/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-cream-200 to-cream-300 ring-1 ring-earth-600/20 shadow-xs transition-transform group-hover:scale-105">
            <Leaf className="h-5 w-5 text-herbal-600" />
          </div>
          <div className="leading-tight">
            <span
              className="block text-lg font-bold tracking-tight text-herbal-700"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {STORE_INFO.name}
            </span>
            <span className="hidden text-[11px] font-medium text-earth-600 sm:block">
              Chè dưỡng nhan &amp; Nước sâm thảo mộc
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((item) =>
            item.isAnchor ? (
              <a
                key={item.to}
                href={item.to}
                className="rounded-full px-4 py-2 text-sm font-medium text-herbal-900/80 transition-colors hover:bg-cream-200/60 hover:text-herbal-700"
              >
                {item.label}
              </a>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  cn(
                    'rounded-full px-4 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-cream-200 text-earth-800 font-semibold'
                      : 'text-herbal-900/80 hover:bg-cream-200/60 hover:text-herbal-700',
                  )
                }
              >
                {item.label}
              </NavLink>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <a
            href={STORE_INFO.zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-10 items-center gap-2 rounded-full bg-herbal-600 px-5 text-sm font-semibold text-white shadow-xs transition-all hover:bg-herbal-700"
          >
            <MessageCircle className="h-4 w-4" />
            Đặt qua Zalo
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-herbal-900 hover:bg-cream-200/70 md:hidden"
          aria-label="Mở menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-cream-200 bg-cream-50 px-4 pb-4 pt-2 md:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((item) =>
              item.isAnchor ? (
                <a
                  key={item.to}
                  href={item.to}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-2.5 text-sm font-medium text-herbal-900 hover:bg-cream-200/60"
                >
                  {item.label}
                </a>
              ) : (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'rounded-xl px-4 py-2.5 text-sm font-medium',
                      isActive
                        ? 'bg-cream-200 text-earth-800 font-semibold'
                        : 'text-herbal-900 hover:bg-cream-200/60',
                    )
                  }
                >
                  {item.label}
                </NavLink>
              ),
            )}
            <a
              href={STORE_INFO.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex h-11 items-center justify-center gap-2 rounded-full bg-herbal-600 px-5 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" />
              Đặt hàng qua Zalo
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
