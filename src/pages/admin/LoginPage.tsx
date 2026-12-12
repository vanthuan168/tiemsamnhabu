import { useState, type FormEvent } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { ArrowLeft, Leaf, Lock } from 'lucide-react';
import { Button } from '@/components/common/Button';
import { useAuth } from '@/hooks/useAuth';
import { STORE_INFO } from '@/lib/constants';
import { isSupabaseConfigured } from '@/lib/supabase';

export function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (user) {
    return <Navigate to="/admin" replace />;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login(email.trim(), password);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Đăng nhập thất bại.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-cream-100 to-cream-50 px-4 py-12">
      <div className="w-full max-w-md rounded-3xl border border-cream-200 bg-white p-8 shadow-sm">
        <div className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-herbal-600 text-white">
            <Leaf className="h-6 w-6" />
          </div>
          <h1
            className="mt-4 text-2xl font-bold text-earth-800"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Đăng nhập Quản trị
          </h1>
          <p className="mt-1 text-sm text-herbal-900/65">{STORE_INFO.name}</p>
        </div>

        {!isSupabaseConfigured && (
          <div className="mt-5 rounded-2xl bg-cream-100 p-3.5 text-xs text-earth-800">
            <strong>Chế độ Demo:</strong> Nhập bất kỳ email và mật khẩu (≥ 4 ký tự) để trải nghiệm
            Admin Dashboard.
          </div>
        )}

        {error && (
          <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-3.5 text-xs font-medium text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="email" className="block text-xs font-semibold text-earth-800">
              Email Admin
            </label>
            <input
              id="email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@tiemsamnhabu.vn"
              className="mt-1.5 h-11 w-full rounded-xl border border-cream-200 bg-cream-50 px-3.5 text-sm focus:border-herbal-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-xs font-semibold text-earth-800">
              Mật khẩu
            </label>
            <input
              id="password"
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-1.5 h-11 w-full rounded-xl border border-cream-200 bg-cream-50 px-3.5 text-sm focus:border-herbal-500 focus:outline-none"
            />
          </div>

          <Button type="submit" disabled={submitting} className="mt-2 w-full">
            <Lock className="h-4 w-4" />
            {submitting ? 'Đang đăng nhập...' : 'Đăng nhập'}
          </Button>
        </form>

        <div className="mt-6 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-herbal-700 hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Quay về trang chủ
          </Link>
        </div>
      </div>
    </div>
  );
}
