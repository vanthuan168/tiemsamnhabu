import { Leaf } from 'lucide-react';

export function Loading({ text = 'Đang tải...' }: { text?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-herbal-700">
      <div className="flex h-12 w-12 animate-pulse items-center justify-center rounded-full bg-cream-200">
        <Leaf className="h-6 w-6 text-herbal-600" />
      </div>
      <p className="text-sm font-medium">{text}</p>
    </div>
  );
}
