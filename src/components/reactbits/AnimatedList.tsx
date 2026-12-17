import * as React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { cn } from '@/lib/utils';

/**
 * ReactBits-inspired AnimatedList primitive:
 * Smoothly springs incoming seminar leads into view with subtle stagger and exit.
 */
export function AnimatedList({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn('flex flex-col', className)}>
      <AnimatePresence initial={false} mode="popLayout">
        {children}
      </AnimatePresence>
    </div>
  );
}

export function AnimatedListItem({
  children,
  index = 0,
  highlight = false,
  className,
}: {
  children: React.ReactNode;
  index?: number;
  highlight?: boolean;
  className?: string;
}) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: highlight ? -12 : 8, scale: highlight ? 0.985 : 1 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -6, scale: 0.99 }}
      transition={{
        duration: 0.28,
        delay: Math.min(index * 0.03, 0.24),
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
