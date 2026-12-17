import * as React from 'react';
import { cn } from '@/lib/utils';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: 'elevated' | 'soft' | 'stone' | 'outline';
}

const CARD_TONE: Record<NonNullable<CardProps['tone']>, string> = {
  elevated: 'bg-elevated border border-border',
  soft: 'bg-primary-soft border border-primary-soft-border',
  stone: 'bg-surface border border-border',
  outline: 'bg-transparent border border-border',
};

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, tone = 'elevated', ...props }, ref) => (
    <div
      ref={ref}
      data-slot="card"
      className={cn('flex flex-col rounded-card', CARD_TONE[tone], className)}
      {...props}
    />
  ),
);
Card.displayName = 'Card';

export const CardHeader = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div
    data-slot="card-header"
    className={cn('flex items-start justify-between gap-3', className)}
    {...props}
  />
);

export const CardEyebrow = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) => (
  <span
    data-slot="card-eyebrow"
    className={cn(
      'inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.09em] text-accent-text',
      className,
    )}
    {...props}
  />
);

export const CardTitle = ({
  className,
  as: Tag = 'h3',
  ...props
}: React.HTMLAttributes<HTMLHeadingElement> & {
  as?: 'h2' | 'h3' | 'h4' | 'p';
}) => (
  <Tag
    data-slot="card-title"
    className={cn(
      'font-heading text-lg font-medium leading-snug tracking-[-0.015em] text-ink',
      className,
    )}
    {...props}
  />
);

export const CardDescription = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) => (
  <p
    data-slot="card-description"
    className={cn('text-sm leading-relaxed text-muted', className)}
    {...props}
  />
);

export const CardContent = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) => (
  <div data-slot="card-content" className={cn('flex-1', className)} {...props} />
);
