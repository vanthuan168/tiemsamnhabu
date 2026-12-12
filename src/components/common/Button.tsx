import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-herbal-500 disabled:pointer-events-none disabled:opacity-50 cursor-pointer',
  {
    variants: {
      variant: {
        primary:
          'bg-herbal-600 text-white shadow-sm hover:bg-herbal-700 active:scale-[0.99]',
        amber:
          'bg-amber-brand text-white shadow-sm hover:bg-amber-deep active:scale-[0.99]',
        zalo:
          'bg-[#0068FF] text-white shadow-sm hover:bg-[#0055D4] active:scale-[0.99]',
        outline:
          'border border-earth-600/30 bg-white text-earth-800 hover:bg-cream-100',
        ghost: 'text-herbal-900 hover:bg-cream-200/60',
      },
      size: {
        sm: 'h-9 px-4 text-xs',
        md: 'h-11 px-6 text-sm',
        lg: 'h-12 px-7 text-base',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <button
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}
