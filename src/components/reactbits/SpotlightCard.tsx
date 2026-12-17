import * as React from 'react';
import { cn } from '@/lib/utils';

/**
 * ReactBits-inspired SpotlightCard calibrated for Elitez White & Orange:
 * Crisp pure white surface with a refined warm orange radial cursor spotlight
 * and soft warm border highlight on pointer hover.
 */
export function SpotlightCard({
  children,
  className,
  spotlightColor = 'rgba(240, 100, 35, 0.11)',
  tone = 'elevated',
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  tone?: 'elevated' | 'soft';
  onClick?: () => void;
}) {
  const containerRef = React.useRef<HTMLDivElement>(null);
  const [pos, setPos] = React.useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = React.useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setOpacity(1)}
      onMouseLeave={() => setOpacity(0)}
      onClick={onClick}
      className={cn(
        'group/spotlight relative overflow-hidden rounded-card border transition-[border-color,box-shadow] duration-200',
        tone === 'soft'
          ? 'bg-primary-soft border-primary-soft-border hover:border-accent/45'
          : 'bg-elevated border-border hover:border-primary-soft-border hover:shadow-[0_12px_32px_-20px_rgba(240,100,35,0.28)]',
        className,
      )}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity,
          background: `radial-gradient(380px circle at ${pos.x}px ${pos.y}px, ${spotlightColor}, transparent 68%)`,
        }}
      />
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </div>
  );
}
