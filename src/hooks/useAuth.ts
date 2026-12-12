import { useEffect, useState } from 'react';
import {
  getCurrentAdmin,
  signInAdmin,
  signOutAdmin,
  type AuthUser,
} from '@/services/authService';

export function useAuth() {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    getCurrentAdmin()
      .then((admin) => {
        if (active) setUser(admin);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  async function login(email: string, password: string) {
    const admin = await signInAdmin(email, password);
    setUser(admin);
    return admin;
  }

  async function logout() {
    await signOutAdmin();
    setUser(null);
  }

  return { user, loading, login, logout };
}
