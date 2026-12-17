import { cn } from '@/lib/utils';

/**
 * Subtle warm alabaster dot-grid accent background for executive hero sections.
 */
export function DotGridBackground({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute inset-x-0 top-0 h-[420px] overflow-hidden -z-10',
        className,
      )}
    >
      <div
        className="absolute inset-0 opacity-75"
        style={{
          backgroundImage:
            'radial-gradient(circle at 1px 1px, rgba(240, 100, 35, 0.14) 1px, transparent 0)',
          backgroundSize: '24px 24px',
          maskImage:
            'radial-gradient(ellipse 75% 75% at 50% 10%, #000 18%, transparent 78%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 75% 75% at 50% 10%, #000 18%, transparent 78%)',
        }}
      />
      <div
        className="absolute inset-x-0 top-0 h-64"
        style={{
          background:
            'radial-gradient(ellipse 65% 80% at 50% -15%, rgba(255, 244, 236, 0.92), transparent 72%)',
        }}
      />
    </div>
  );
}
