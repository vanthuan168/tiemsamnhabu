import { Link, NavLink } from 'react-router-dom';
import { ExternalLink, LayoutDashboard, Leaf, LogOut, Package } from 'lucide-react';
import { STORE_INFO } from '@/lib/constants';
import { cn } from '@/lib/utils';

interface AdminSidebarProps {
  userEmail: string;
  onLogout: () => void;
}

const menuItems = [
  { to: '/admin', label: 'Tổng quan', icon: LayoutDashboard, end: true },
  { to: '/admin/products', label: 'Quản lý sản phẩm', icon: Package, end: false },
];

export function AdminSidebar({ userEmail, onLogout }: AdminSidebarProps) {
  return (
    <aside className="flex w-full flex-col border-b border-cream-200 bg-white lg:w-64 lg:shrink-0 lg:border-b-0 lg:border-r">
      <div className="flex h-16 items-center gap-2.5 border-b border-cream-200 px-5">
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-herbal-600 text-white">
          <Leaf className="h-5 w-5" />
        </div>
        <div className="leading-tight">
          <p
            className="text-base font-bold text-herbal-700"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {STORE_INFO.name}
          </p>
          <p className="text-[11px] font-medium text-herbal-900/55">Trang quản trị</p>
        </div>
      </div>

      <nav className="flex gap-1 overflow-x-auto p-3 lg:flex-1 lg:flex-col">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'inline-flex items-center gap-2.5 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-herbal-600 text-white shadow-xs'
                    : 'text-herbal-900/75 hover:bg-cream-100 hover:text-earth-800',
                )
              }
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </NavLink>
          );
        })}

        <Link
          to="/"
          target="_blank"
          className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-xl px-3.5 py-2.5 text-sm font-medium text-herbal-900/75 hover:bg-cream-100 hover:text-earth-800 lg:mt-2"
        >
          <ExternalLink className="h-4 w-4" />
          Xem website
        </Link>
      </nav>

      <div className="hidden border-t border-cream-200 p-4 lg:block">
        <p className="truncate text-xs font-medium text-herbal-900/60">{userEmail}</p>
        <button
          type="button"
          onClick={onLogout}
          className="mt-2.5 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-cream-200 bg-cream-50 px-3 py-2 text-xs font-semibold text-earth-800 transition-colors hover:bg-red-50 hover:text-red-700 cursor-pointer"
        >
          <LogOut className="h-3.5 w-3.5" />
          Đăng xuất
        </button>
      </div>
    </aside>
  );
}
