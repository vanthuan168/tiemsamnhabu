import { isSupabaseConfigured, supabase } from '@/lib/supabase';

export interface AuthUser {
  id: string;
  email: string;
  isAdmin: boolean;
}

const DEMO_ADMIN_KEY = 'tiemsam_demo_admin';

export async function signInAdmin(email: string, password: string): Promise<AuthUser> {
  if (!isSupabaseConfigured || !supabase) {
    // Demo mode when Supabase env is not configured yet
    if (email && password.length >= 4) {
      const demoUser: AuthUser = { id: 'demo-admin', email, isAdmin: true };
      localStorage.setItem(DEMO_ADMIN_KEY, JSON.stringify(demoUser));
      return demoUser;
    }
    throw new Error('Vui lòng nhập email và mật khẩu (tối thiểu 4 ký tự).');
  }

  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error || !data.user) {
    throw new Error(error?.message || 'Đăng nhập thất bại. Vui lòng kiểm tra lại thông tin.');
  }

  const { data: adminRow } = await supabase
    .from('admins')
    .select('id')
    .eq('user_id', data.user.id)
    .maybeSingle();

  if (!adminRow) {
    await supabase.auth.signOut();
    throw new Error('Tài khoản này không có quyền quản trị Admin.');
  }

  return {
    id: data.user.id,
    email: data.user.email ?? email,
    isAdmin: true,
  };
}

export async function signOutAdmin(): Promise<void> {
  localStorage.removeItem(DEMO_ADMIN_KEY);
  if (isSupabaseConfigured && supabase) {
    await supabase.auth.signOut();
  }
}

export async function getCurrentAdmin(): Promise<AuthUser | null> {
  if (!isSupabaseConfigured || !supabase) {
    const raw = localStorage.getItem(DEMO_ADMIN_KEY);
    if (!raw) return null;
    try {
      return JSON.parse(raw) as AuthUser;
    } catch {
      return null;
    }
  }

  const { data } = await supabase.auth.getUser();
  if (!data.user) return null;

  const { data: adminRow } = await supabase
    .from('admins')
    .select('id')
    .eq('user_id', data.user.id)
    .maybeSingle();

  if (!adminRow) return null;

  return {
    id: data.user.id,
    email: data.user.email ?? '',
    isAdmin: true,
  };
}
