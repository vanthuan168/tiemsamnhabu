import { useState } from 'react';
import { cn } from '@/lib/utils';
import type { ProductImage } from '@/types/product';

interface ProductGalleryProps {
  images: ProductImage[];
  productName: string;
}

export function ProductGallery({ images, productName }: ProductGalleryProps) {
  const sorted = [...images].sort((a, b) => {
    if (a.is_thumbnail !== b.is_thumbnail) return a.is_thumbnail ? -1 : 1;
    return a.sort_order - b.sort_order;
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const current = sorted[selectedIndex] ?? {
    id: 'fallback',
    image_url: '/images/menu-nha-bu.jpg',
  };

  return (
    <div className="space-y-3">
      <div className="overflow-hidden rounded-3xl border border-cream-200 bg-cream-100 shadow-xs">
        <img
          src={current.image_url}
          alt={productName}
          className="aspect-square w-full object-cover"
        />
      </div>

      {sorted.length > 1 && (
        <div className="flex gap-3 overflow-x-auto pb-1">
          {sorted.map((img, idx) => (
            <button
              key={img.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={cn(
                'relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 transition-all cursor-pointer',
                idx === selectedIndex
                  ? 'border-herbal-600 ring-2 ring-herbal-500/20'
                  : 'border-cream-200 opacity-75 hover:opacity-100',
              )}
            >
              <img
                src={img.image_url}
                alt={`${productName} - ảnh ${idx + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
