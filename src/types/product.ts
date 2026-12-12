import type { Category } from './category';

export interface ProductImage {
  id: string;
  product_id: string;
  image_url: string;
  storage_path: string;
  is_thumbnail: boolean;
  sort_order: number;
}

export interface Product {
  id: string;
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
  created_at: string;
  updated_at: string;
  category?: Category;
  images: ProductImage[];
}
