import * as React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Sheet({
  open,
  onClose,
  title,
  description,
  children,
  footer,
  className,
}: {
  open: boolean;
  onClose: () => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  children: React.ReactNode;
  footer?: React.ReactNode;
  className?: string;
}) {
  React.useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={onClose}
            className="fixed inset-0 bg-ink/35 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 36 }}
            className={cn(
              'relative z-10 flex h-full w-full max-w-[540px] flex-col bg-elevated sm:rounded-l-[24px] border-l border-border shadow-[0_24px_64px_-24px_rgba(20,19,18,0.28)] overflow-hidden',
              className,
            )}
          >
            {/* Signature Elitez top orange accent edge inside drawer */}
            <div className="h-[3px] w-full shrink-0 bg-accent" />

            <div className="flex items-start justify-between gap-4 border-b border-border px-5 sm:px-6 py-4">
              <div className="min-w-0">
                <div className="font-heading text-lg font-medium tracking-[-0.015em] text-ink">
                  {title}
                </div>
                {description && (
                  <div className="mt-0.5 text-sm text-muted">{description}</div>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close lead details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border bg-canvas text-ink-2 transition-colors hover:bg-surface hover:text-ink cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="thin-scrollbar flex-1 overflow-y-auto px-5 sm:px-6 py-5">
              {children}
            </div>

            {footer && (
              <div className="shrink-0 border-t border-border bg-canvas/90 px-5 sm:px-6 py-4">
                {footer}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
