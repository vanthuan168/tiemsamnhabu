import { useEffect, useState } from 'react';
import { getActiveCategories } from '@/services/categoryService';
import { getActiveProducts } from '@/services/productService';
import type { Category } from '@/types/category';
import type { Product } from '@/types/product';

export function useProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        setLoading(true);
        const [prods, cats] = await Promise.all([
          getActiveProducts(),
          getActiveCategories(),
        ]);
        if (active) {
          setProducts(prods);
          setCategories(cats);
          setError(null);
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : 'Không thể tải dữ liệu sản phẩm.');
        }
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  return { products, categories, loading, error };
}
