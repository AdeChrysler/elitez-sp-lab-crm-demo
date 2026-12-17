import { LayoutDashboard, Sparkles } from 'lucide-react';
import { SegmentedControl } from '@/components/ui/segmented-control';

export type ActiveView = 'visitor' | 'crm';

export function Navbar({
  activeView,
  onChangeView,
  totalLeads,
}: {
  activeView: ActiveView;
  onChangeView: (view: ActiveView) => void;
  totalLeads: number;
}) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-elevated/92 backdrop-blur-md">
      {/* Top 3px signature Elitez orange strip on mobile/tablet where left bar hides */}
      <div className="h-[3px] w-full bg-accent lg:hidden" />

      <div className="mx-auto flex max-w-[1220px] flex-col gap-3 px-4 py-3 sm:px-6 md:flex-row md:items-center md:justify-between md:py-3.5">
        {/* Brand Lockup */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] bg-accent text-white shadow-[0_4px_12px_-4px_rgba(240,100,35,0.55)]"
              aria-hidden
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
                <path
                  d="M6 5h12v3H9.5v2.8h7.2v2.9H9.5V16H18v3H6V5z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-heading text-[16px] font-semibold tracking-[-0.02em] text-ink">
                  Elitez
                </span>
                <span className="text-line-strong" aria-hidden>
                  ×
                </span>
                <span className="truncate font-heading text-[15px] font-medium tracking-[-0.01em] text-ink-2">
                  Singapore Polytechnic
                </span>
              </div>
              <p className="truncate text-[11px] font-medium tracking-[0.03em] text-muted">
                AI Automation Lab · Lead &amp; Seminar Funnel
              </p>
            </div>
          </div>

          <span className="inline-flex md:hidden items-center gap-1.5 rounded-full border border-primary-soft-border bg-primary-soft px-2.5 py-1 text-[11px] font-medium text-accent-text shrink-0">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            Live Demo
          </span>
        </div>

        {/* Center/Right View Switcher */}
        <div className="flex items-center justify-between gap-3 md:justify-end">
          <SegmentedControl<ActiveView>
            ariaLabel="Switch between Visitor Claim Flow and Elitez Seminar CRM"
            layoutId="main-nav-pill"
            value={activeView}
            onChange={onChangeView}
            className="w-full justify-between md:w-auto"
            options={[
              {
                value: 'visitor',
                label: 'Visitor Claim Flow',
                icon: <Sparkles className="size-3.5 text-accent" aria-hidden />,
              },
              {
                value: 'crm',
                label: 'Elitez Seminar CRM',
                icon: <LayoutDashboard className="size-3.5 text-ink-2" aria-hidden />,
                count: totalLeads,
              },
            ]}
          />

          <span className="hidden lg:inline-flex items-center gap-1.5 rounded-full border border-primary-soft-border bg-primary-soft px-3 py-1.5 text-xs font-medium text-accent-text shrink-0">
            <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
            Cohort 14 Live
          </span>
        </div>
      </div>
    </header>
  );
}
