import * as React from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

export interface BlurTextSegment {
  text: string;
  accent?: boolean;
}

/**
 * ReactBits-inspired BlurText primitive using `motion`.
 * Animates words smoothly from soft blur into crisp focus on mount while keeping
 * accessible inline whitespace for copy/paste and screen readers.
 */
export function BlurText({
  segments,
  delayStep = 0.045,
  className,
  as: Tag = 'h1',
}: {
  segments: BlurTextSegment[];
  delayStep?: number;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
}) {
  const words = React.useMemo(() => {
    const list: { word: string; accent: boolean }[] = [];
    for (const seg of segments) {
      for (const word of seg.text.split(/\s+/).filter(Boolean)) {
        list.push({ word, accent: Boolean(seg.accent) });
      }
    }
    return list;
  }, [segments]);

  const fullText = React.useMemo(
    () => words.map((w) => w.word).join(' '),
    [words],
  );

  return (
    <Tag aria-label={fullText} className={cn('block', className)}>
      {words.map((item, index) => (
        <React.Fragment key={`${item.word}-${index}`}>
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0, y: 10, filter: 'blur(7px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{
              duration: 0.42,
              delay: index * delayStep,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={cn(
              'inline-block will-change-[transform,filter,opacity]',
              item.accent && 'text-accent',
            )}
          >
            {item.word}
          </motion.span>
          {index < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </Tag>
  );
}
