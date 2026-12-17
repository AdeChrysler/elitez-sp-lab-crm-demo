import * as React from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
  icon?: React.ReactNode;
  count?: number;
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  layoutId,
  ariaLabel,
  size = 'md',
  className,
}: {
  options: SegmentedOption<T>[];
  value: T;
  onChange: (next: T) => void;
  layoutId: string;
  ariaLabel: string;
  size?: 'sm' | 'md';
  className?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn(
        'relative inline-flex items-center rounded-full bg-track p-1 border border-border/80',
        className,
      )}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            className={cn(
              'relative z-10 inline-flex min-w-0 items-center justify-center gap-1.5 rounded-full font-medium transition-colors cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
              size === 'sm'
                ? 'h-8 px-2.5 sm:px-3 text-[12px] sm:text-[13px]'
                : 'h-9 px-3 sm:px-4 text-[12.5px] sm:text-sm',
              active ? 'text-ink' : 'text-muted hover:text-ink',
            )}
          >
            {active && (
              <motion.span
                layoutId={layoutId}
                transition={{ type: 'spring', stiffness: 460, damping: 36 }}
                className="absolute inset-0 -z-10 rounded-full bg-elevated shadow-[0_1px_3px_rgba(20,19,18,0.08),0_0_0_1px_rgba(20,19,18,0.05)]"
              />
            )}
            {opt.icon}
            <span className="whitespace-nowrap">{opt.label}</span>
            {typeof opt.count === 'number' && (
              <span
                className={cn(
                  'inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-[11px] font-semibold tabular-nums leading-none',
                  active
                    ? 'bg-primary-soft text-accent-text'
                    : 'bg-surface-secondary text-ink-2',
                )}
              >
                {opt.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
