import { Navigate, Outlet, useNavigate } from 'react-router-dom';
import { AdminSidebar } from '@/components/admin/AdminSidebar';
import { Loading } from '@/components/common/Loading';
import { useAuth } from '@/hooks/useAuth';
import { isSupabaseConfigured } from '@/lib/supabase';

export function AdminLayout() {
  const { user, loading, logout } = useAuth();
  const navigate = useNavigate();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream-50">
        <Loading text="Đang kiểm tra phiên đăng nhập..." />
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }

  async function handleLogout() {
    await logout();
    navigate('/admin/login', { replace: true });
  }

  return (
    <div className="flex min-h-screen flex-col bg-cream-50 text-herbal-950 lg:flex-row">
      <AdminSidebar userEmail={user.email} onLogout={handleLogout} />
      <main className="flex-1 p-4 sm:p-6 lg:p-8">
        {!isSupabaseConfigured && (
          <div className="mb-5 rounded-2xl border border-amber-brand/30 bg-cream-100 px-4 py-3 text-xs text-earth-800">
            <strong>Chế độ Demo:</strong> Chưa cấu hình Supabase trong <code>.env.local</code>.
            Mọi thay đổi hiện được lưu tạm trên trình duyệt.
          </div>
        )}
        <Outlet />
      </main>
    </div>
  );
}
