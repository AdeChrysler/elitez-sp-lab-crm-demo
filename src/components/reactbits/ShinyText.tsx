import * as React from 'react';
import { cn } from '@/lib/utils';

/**
 * ReactBits-inspired ShinyText primitive tuned for light white & orange backgrounds.
 */
export function ShinyText({
  text,
  speedSeconds = 4.2,
  className,
}: {
  text: string;
  speedSeconds?: number;
  className?: string;
}) {
  return (
    <span
      className={cn('rb-shiny-text inline-block text-transparent', className)}
      style={
        {
          '--shiny-duration': `${speedSeconds}s`,
          backgroundImage:
            'linear-gradient(110deg, #C94910 25%, #FF8A4C 48%, #F06423 58%, #C94910 80%)',
        } as React.CSSProperties
      }
    >
      {text}
    </span>
  );
}
