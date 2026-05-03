'use client';

import { useEffect, useState, useCallback } from 'react';
import { createClient } from '@/lib/supabase/client';
import { authApi } from '@/lib/api';
import type { User } from '@/types';

export function useAuth() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const supabase = createClient();

  const loadProfile = useCallback(async () => {
    try {
      const profile = await authApi.profile();
      setUser(profile);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (token) {
      loadProfile();
    } else {
      setLoading(false);
    }

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (session?.access_token) {
          localStorage.setItem('access_token', session.access_token);
          await loadProfile();
        } else {
          localStorage.removeItem('access_token');
          setUser(null);
          setLoading(false);
        }
      },
    );

    return () => subscription.unsubscribe();
  }, [loadProfile, supabase.auth]);

  const logout = useCallback(async () => {
    await supabase.auth.signOut();
    localStorage.removeItem('access_token');
    setUser(null);
  }, [supabase.auth]);

  return { user, loading, logout, isAdmin: user?.role === 'admin', isTrainer: user?.role === 'trainer' };
}
