import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full border border-transparent font-medium transition-[color,background-color,border-color,transform,box-shadow] duration-150 active:scale-[0.97] motion-reduce:transition-none motion-reduce:active:scale-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50 cursor-pointer [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        primary:
          'bg-accent text-accent-fg shadow-[0_1px_2px_rgba(240,100,35,0.22),0_6px_16px_-6px_rgba(240,100,35,0.42)] hover:bg-accent-hover',
        ink: 'bg-ink text-white hover:bg-ink-2',
        outline:
          'border-line-strong bg-elevated text-ink shadow-[0_1px_2px_rgba(20,19,18,0.04)] hover:bg-surface',
        secondary:
          'border-primary-soft-border bg-primary-soft text-accent-text hover:bg-[#FFE9D9]',
        ghost: 'text-ink-2 hover:bg-surface hover:text-ink',
        destructive: 'bg-danger text-white hover:brightness-95',
      },
      size: {
        sm: 'h-8 px-3.5 text-[13px] [&_svg]:size-3.5',
        md: 'h-10 px-4 text-sm [&_svg]:size-4',
        lg: 'h-11 px-5 text-[15px] font-medium [&_svg]:size-4',
        icon: 'h-9 w-9 p-0 [&_svg]:size-4',
        'icon-sm': 'h-8 w-8 p-0 [&_svg]:size-4',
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
    VariantProps<typeof buttonVariants> {
  loading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, loading = false, disabled, children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        data-slot="button"
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        className={cn(buttonVariants({ variant, size }), className)}
        {...props}
      >
        {loading && <Loader2 className="animate-spin" aria-hidden />}
        {children}
      </button>
    );
  },
);
Button.displayName = 'Button';

export { buttonVariants };
