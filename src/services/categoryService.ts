import { MOCK_CATEGORIES } from '@/data/mockData';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';
import type { Category } from '@/types/category';

export async function getActiveCategories(): Promise<Category[]> {
  if (!isSupabaseConfigured || !supabase) {
    return MOCK_CATEGORIES.filter((c) => c.is_active).sort(
      (a, b) => a.sort_order - b.sort_order,
    );
  }

  const { data, error } = await supabase
    .from('categories')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });

  if (error) throw error;
  return (data ?? []) as Category[];
}
