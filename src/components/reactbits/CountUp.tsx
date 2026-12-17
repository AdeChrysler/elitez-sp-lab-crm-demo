import * as React from 'react';
import { animate, useMotionValue, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/utils';

/**
 * ReactBits-inspired CountUp primitive with spring-eased tabular numerals.
 */
export function CountUp({
  to,
  from = 0,
  duration = 0.85,
  prefix = '',
  suffix = '',
  className,
}: {
  to: number;
  from?: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const prefersReduced = useReducedMotion();
  const motionVal = useMotionValue(from);
  const [display, setDisplay] = React.useState(prefersReduced ? to : from);

  React.useEffect(() => {
    if (prefersReduced) {
      setDisplay(to);
      return;
    }

    const controls = animate(motionVal, to, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        setDisplay(Math.round(latest));
      },
    });

    return () => controls.stop();
  }, [to, duration, motionVal, prefersReduced]);

  return (
    <span className={cn('tabular-nums', className)}>
      {prefix}
      {display.toLocaleString('en-SG')}
      {suffix}
    </span>
  );
}
