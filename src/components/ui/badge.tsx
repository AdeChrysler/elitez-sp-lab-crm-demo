import * as React from 'react';
import type { LucideIcon } from 'lucide-react';
import {
  AlertTriangle,
  CheckCircle2,
  CircleDot,
  Info,
  XCircle,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { PIPELINE_STAGES, type PipelineStage } from '@/types/lead';

export type BadgeTone = 'neutral' | 'orange' | 'info' | 'success' | 'warning' | 'danger';

const BADGE_TONE_CLASSES: Record<BadgeTone, string> = {
  neutral: 'bg-neutral-bg text-neutral-fg border-transparent',
  orange: 'bg-primary-soft text-accent-text border-primary-soft-border',
  info: 'bg-info-bg text-info-text border-[#D6E6FF]',
  success: 'bg-success-bg text-success-text border-[#C6F1DE]',
  warning: 'bg-warning-bg text-warning-text border-primary-soft-border',
  danger: 'bg-danger-bg text-danger-text border-[#FECACA]',
};

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  size?: 'sm' | 'md';
}

export function Badge({
  tone = 'neutral',
  size = 'md',
  className,
  ...props
}: BadgeProps) {
  return (
    <span
      data-slot="badge"
      data-tone={tone}
      className={cn(
        'inline-flex w-fit shrink-0 items-center justify-center gap-1.5 rounded-full border font-medium whitespace-nowrap',
        size === 'md' ? 'h-6 px-2.5 text-xs' : 'h-5 px-2 text-[11px]',
        BADGE_TONE_CLASSES[tone],
        className,
      )}
      {...props}
    />
  );
}

const DEFAULT_ICONS: Record<BadgeTone, LucideIcon> = {
  neutral: CircleDot,
  orange: CircleDot,
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  danger: XCircle,
};

export function StatusBadge({
  tone,
  label,
  icon,
  size = 'md',
  className,
}: {
  tone: BadgeTone;
  label: string;
  icon?: LucideIcon | null;
  size?: 'sm' | 'md';
  className?: string;
}) {
  const Icon = icon === undefined ? DEFAULT_ICONS[tone] : icon;
  return (
    <Badge tone={tone} size={size} className={className}>
      {Icon ? <Icon className={size === 'md' ? 'size-3.5' : 'size-3'} aria-hidden /> : null}
      <span>{label}</span>
    </Badge>
  );
}

/**
 * Meridian Design System v4.5 `Custom / Stage chip`:
 * Stone/tinted pill with ordered 8×4 progress pips; all pips turn green at the final stage.
 */
export function StageChip({
  stage,
  className,
}: {
  stage: PipelineStage;
  className?: string;
}) {
  const index = PIPELINE_STAGES.indexOf(stage);
  const isFinal = index === PIPELINE_STAGES.length - 1;

  return (
    <span
      data-slot="stage-chip"
      className={cn(
        'inline-flex items-center gap-2 rounded-full px-2.5 py-1 text-xs font-medium',
        isFinal
          ? 'bg-success-bg text-success-text border border-[#C6F1DE]'
          : stage === 'WhatsApp Replied'
            ? 'bg-primary-soft text-accent-text border border-primary-soft-border'
            : 'bg-surface text-ink border border-border',
        className,
      )}
    >
      <span className="inline-flex items-center gap-[3px]" aria-hidden>
        {PIPELINE_STAGES.map((s, i) => {
          const filled = i <= index;
          return (
            <span
              key={s}
              className={cn(
                'h-[4px] w-[8px] rounded-full transition-colors',
                isFinal
                  ? 'bg-success'
                  : filled
                    ? stage === 'WhatsApp Replied'
                      ? 'bg-accent'
                      : 'bg-ink'
                    : 'bg-line-strong',
              )}
            />
          );
        })}
      </span>
      <span className="whitespace-nowrap">{stage}</span>
    </span>
  );
}
