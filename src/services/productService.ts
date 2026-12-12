import { MOCK_PRODUCTS } from '@/data/mockData';
import { isSupabaseConfigured, supabase } from '@/lib/supabase';
import { deleteStorageImages } from '@/services/imageService';
import type { Product, ProductImage } from '@/types/product';

export interface ProductInput {
  category_id: string;
  name: string;
  slug: string;
  description: string;
  ingredients: string;
  video_url?: string | null;
  price: number;
  is_active: boolean;
  is_featured: boolean;
  sort_order: number;
}

export interface ProductImageInput {
  id?: string;
  image_url: string;
  storage_path: string;
  is_thumbnail: boolean;
  sort_order: number;
}

// In-memory store for Demo Mode (when Supabase is not configured yet)
let demoProducts: Product[] = [...MOCK_PRODUCTS];

export function generateSlug(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export async function getActiveProducts(): Promise<Product[]> {
  if (!isSupabaseConfigured || !supabase) {
    return demoProducts
      .filter((p) => p.is_active)
      .sort((a, b) => a.sort_order - b.sort_order);
  }

  const { data, error } = await supabase
    .from('products')
    .select('*, category:categories(*), images:product_images(*)')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });

  if (error) throw error;
  return (data ?? []) as Product[];
}

export async function getAllProductsForAdmin(): Promise<Product[]> {
  if (!isSupabaseConfigured || !supabase) {
    return [...demoProducts].sort((a, b) => a.sort_order - b.sort_order);
  }

  const { data, error } = await supabase
    .from('products')
    .select('*, category:categories(*), images:product_images(*)')
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });

  if (error) throw error;
  return (data ?? []) as Product[];
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  if (!isSupabaseConfigured || !supabase) {
    return demoProducts.find((p) => p.slug === slug && p.is_active) ?? null;
  }

  const { data, error } = await supabase
    .from('products')
    .select('*, category:categories(*), images:product_images(*)')
    .eq('slug', slug)
    .eq('is_active', true)
    .maybeSingle();

  if (error) throw error;
  return (data as Product) ?? null;
}

export async function getProductById(id: string): Promise<Product | null> {
  if (!isSupabaseConfigured || !supabase) {
    return demoProducts.find((p) => p.id === id) ?? null;
  }

  const { data, error } = await supabase
    .from('products')
    .select('*, category:categories(*), images:product_images(*)')
    .eq('id', id)
    .maybeSingle();

  if (error) throw error;
  return (data as Product) ?? null;
}

export async function createProduct(
  input: ProductInput,
  images: ProductImageInput[],
): Promise<Product> {
  if (!isSupabaseConfigured || !supabase) {
    const newId = `prod-${Date.now()}`;
    const now = new Date().toISOString();
    const created: Product = {
      id: newId,
      ...input,
      created_at: now,
      updated_at: now,
      images: images.map((img, idx) => ({
        id: `img-${Date.now()}-${idx}`,
        product_id: newId,
        image_url: img.image_url,
        storage_path: img.storage_path,
        is_thumbnail: img.is_thumbnail,
        sort_order: idx,
      })),
    };
    demoProducts = [created, ...demoProducts];
    return created;
  }

  const { data: product, error } = await supabase
    .from('products')
    .insert(input)
    .select()
    .single();

  if (error) throw error;

  if (images.length > 0) {
    const rows = images.map((img, idx) => ({
      product_id: product.id,
      image_url: img.image_url,
      storage_path: img.storage_path,
      is_thumbnail: img.is_thumbnail,
      sort_order: idx,
    }));
    const { error: imgError } = await supabase.from('product_images').insert(rows);
    if (imgError) throw imgError;
  }

  return (await getProductById(product.id)) as Product;
}

export async function updateProduct(
  id: string,
  input: ProductInput,
  images: ProductImageInput[],
  removedStoragePaths: string[] = [],
): Promise<Product> {
  if (removedStoragePaths.length > 0) {
    await deleteStorageImages(removedStoragePaths);
  }

  if (!isSupabaseConfigured || !supabase) {
    demoProducts = demoProducts.map((p) => {
      if (p.id !== id) return p;
      return {
        ...p,
        ...input,
        updated_at: new Date().toISOString(),
        images: images.map((img, idx) => ({
          id: img.id || `img-${Date.now()}-${idx}`,
          product_id: id,
          image_url: img.image_url,
          storage_path: img.storage_path,
          is_thumbnail: img.is_thumbnail,
          sort_order: idx,
        })),
      };
    });
    return (await getProductById(id)) as Product;
  }

  const { error } = await supabase.from('products').update(input).eq('id', id);
  if (error) throw error;

  // Sync product_images
  const { error: delError } = await supabase
    .from('product_images')
    .delete()
    .eq('product_id', id);
  if (delError) throw delError;

  if (images.length > 0) {
    const rows = images.map((img, idx) => ({
      product_id: id,
      image_url: img.image_url,
      storage_path: img.storage_path,
      is_thumbnail: img.is_thumbnail,
      sort_order: idx,
    }));
    const { error: insError } = await supabase.from('product_images').insert(rows);
    if (insError) throw insError;
  }

  return (await getProductById(id)) as Product;
}

export async function toggleProductActive(id: string, isActive: boolean): Promise<void> {
  if (!isSupabaseConfigured || !supabase) {
    demoProducts = demoProducts.map((p) =>
      p.id === id ? { ...p, is_active: isActive, updated_at: new Date().toISOString() } : p,
    );
    return;
  }

  const { error } = await supabase
    .from('products')
    .update({ is_active: isActive })
    .eq('id', id);
  if (error) throw error;
}

export async function deleteProduct(product: Product): Promise<void> {
  // Always delete Storage files first
  const paths = (product.images ?? []).map((img: ProductImage) => img.storage_path);
  await deleteStorageImages(paths);

  if (!isSupabaseConfigured || !supabase) {
    demoProducts = demoProducts.filter((p) => p.id !== product.id);
    return;
  }

  const { error } = await supabase.from('products').delete().eq('id', product.id);
  if (error) throw error;
}

export function getThumbnailUrl(product: Product): string {
  const thumb = product.images?.find((img) => img.is_thumbnail);
  if (thumb) return thumb.image_url;
  const sorted = [...(product.images ?? [])].sort((a, b) => a.sort_order - b.sort_order);
  return sorted[0]?.image_url ?? '/images/menu-nha-bu.jpg';
}
