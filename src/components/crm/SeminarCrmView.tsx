import * as React from 'react';
import {
  Bot,
  CalendarCheck2,
  CheckCircle2,
  Download,
  Globe,
  Kanban,
  Mail,
  MessageCircle,
  Rocket,
  RotateCcw,
  Search,
  Send,
  Sparkles,
  Table2,
  Users,
  X,
} from 'lucide-react';
import { AnimatedList, AnimatedListItem } from '@/components/reactbits/AnimatedList';
import { BlurText } from '@/components/reactbits/BlurText';
import { CountUp } from '@/components/reactbits/CountUp';
import { DotGridBackground } from '@/components/reactbits/DotGridBackground';
import { ShinyText } from '@/components/reactbits/ShinyText';
import { SpotlightCard } from '@/components/reactbits/SpotlightCard';
import { Badge, StageChip } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { LeadDetailDrawer } from '@/components/crm/LeadDetailDrawer';
import { cn, formatSgtTimeOnly, getInitials } from '@/lib/utils';
import {
  PIPELINE_STAGES,
  type LabPath,
  type PipelineStage,
  type SeminarLead,
} from '@/types/lead';

type PathFilter = 'all' | LabPath;
type StageFilter = 'all' | PipelineStage;
type CrmDisplayMode = 'table' | 'pipeline';

function escapeCsvCell(value: string): string {
  if (/[",\n\r]/.test(value)) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

export function SeminarCrmView({
  leads,
  highlightedLeadId,
  onClearHighlight,
  onUpdateStage,
  onUpdateNotes,
  onResetDemoData,
}: {
  leads: SeminarLead[];
  highlightedLeadId: string | null;
  onClearHighlight: () => void;
  onUpdateStage: (leadId: string, stage: PipelineStage) => void;
  onUpdateNotes: (leadId: string, notes: string) => void;
  onResetDemoData: () => void;
}) {
  const [displayMode, setDisplayMode] = React.useState<CrmDisplayMode>('table');
  const [pathFilter, setPathFilter] = React.useState<PathFilter>('all');
  const [stageFilter, setStageFilter] = React.useState<StageFilter>('all');
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedLeadId, setSelectedLeadId] = React.useState<string | null>(null);
  const [exportedFeedback, setExportedFeedback] = React.useState(false);

  const selectedLead = React.useMemo(
    () => leads.find((l) => l.id === selectedLeadId) ?? null,
    [leads, selectedLeadId],
  );

  const highlightedLead = React.useMemo(
    () => (highlightedLeadId ? leads.find((l) => l.id === highlightedLeadId) ?? null : null),
    [leads, highlightedLeadId],
  );

  // KPI metrics computed cleanly in code
  const totalVisitors = leads.length;
  const liveBuildsShipped = leads.length;
  const linksDispatched = leads.length;
  const demosBooked = leads.filter((l) => l.stage === 'Demo Booked').length;
  const bookingRate = totalVisitors > 0 ? Math.round((demosBooked / totalVisitors) * 100) : 0;

  const pathCounts = React.useMemo(
    () => ({
      all: leads.length,
      'path-1-webpage': leads.filter((l) => l.path === 'path-1-webpage').length,
      'path-2-agent': leads.filter((l) => l.path === 'path-2-agent').length,
    }),
    [leads],
  );

  const stageCounts = React.useMemo(() => {
    const map: Record<StageFilter, number> = {
      all: leads.length,
      'New Lead': 0,
      'Link Sent': 0,
      'WhatsApp Replied': 0,
      'Demo Booked': 0,
    };
    for (const l of leads) {
      map[l.stage] += 1;
    }
    return map;
  }, [leads]);

  const filteredLeads = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return leads.filter((lead) => {
      if (pathFilter !== 'all' && lead.path !== pathFilter) return false;
      if (stageFilter !== 'all' && lead.stage !== stageFilter) return false;
      if (!q) return true;
      return (
        lead.fullName.toLowerCase().includes(q) ||
        lead.company.toLowerCase().includes(q) ||
        lead.role.toLowerCase().includes(q) ||
        lead.industry.toLowerCase().includes(q) ||
        lead.buildTitle.toLowerCase().includes(q) ||
        lead.liveUrl.toLowerCase().includes(q) ||
        lead.bottlenecks.some((b) => b.toLowerCase().includes(q))
      );
    });
  }, [leads, pathFilter, stageFilter, searchQuery]);

  const handleExportCsv = () => {
    const headers = [
      'Lead ID',
      'Full Name',
      'Company',
      'Role',
      'Industry',
      'WhatsApp',
      'Work Email',
      'Station',
      'Lab Path',
      'Build Title',
      'Live URL',
      'Bottlenecks',
      'Pipeline Stage',
      'PDPA 2012 Consent Timestamp',
      'Lawful Source',
      'Notes',
    ];
    const rows = filteredLeads.map((l) => [
      l.id,
      l.fullName,
      l.company,
      l.role,
      l.industry,
      `${l.countryCode} ${l.whatsappNumber}`,
      l.workEmail,
      l.stationNumber,
      l.path === 'path-1-webpage' ? 'Path 1: Web Page' : 'Path 2: Automation Agent',
      l.buildTitle,
      l.liveUrl,
      l.bottlenecks.join('; '),
      l.stage,
      l.pdpaConsentAt,
      l.lawfulSource,
      l.notes,
    ]);

    const csv = [headers, ...rows]
      .map((row) => row.map((cell) => escapeCsvCell(String(cell))).join(','))
      .join('\n');

    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `elitez-sp-lab-leads-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    setExportedFeedback(true);
    window.setTimeout(() => setExportedFeedback(false), 2200);
  };

  const clearFilters = () => {
    setPathFilter('all');
    setStageFilter('all');
    setSearchQuery('');
  };

  const hasActiveFilters =
    pathFilter !== 'all' || stageFilter !== 'all' || searchQuery.trim().length > 0;

  return (
    <section className="relative pb-16 pt-6 sm:pt-10">
      <DotGridBackground className="h-[300px]" />

      <div className="mx-auto max-w-[1220px] px-4 sm:px-6 space-y-6">
        {/* Top Executive Header */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary-soft-border bg-primary-soft px-3 py-1 text-[11px] font-semibold">
              <Sparkles className="size-3 text-accent" aria-hidden />
              <ShinyText text="ELITEZ SALES & SEMINAR CRM · COHORT 14" />
            </div>

            <BlurText
              as="h1"
              className="mt-3 font-heading text-[30px] sm:text-[40px] font-medium leading-[1.08] tracking-[-0.03em] text-ink"
              segments={[
                { text: 'SP Lab' },
                { text: 'Seminar Pipeline', accent: true },
              ]}
            />

            <p className="mt-2 text-sm sm:text-[15px] text-muted">
              Real-time Singapore SME lead capture across Stations 01–06 with PDPA 2012 consent
              logging and automated WhatsApp + Email delivery.
            </p>
          </div>

          <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5 shrink-0">
            <Button type="button" variant="outline" size="md" onClick={onResetDemoData}>
              <RotateCcw className="size-3.5" />
              <span>Reset Demo Data</span>
            </Button>
            <Button type="button" variant="primary" size="md" onClick={handleExportCsv}>
              {exportedFeedback ? (
                <>
                  <CheckCircle2 className="size-4" />
                  <span>Exported {filteredLeads.length} Leads</span>
                </>
              ) : (
                <>
                  <Download className="size-4" />
                  <span>Export Leads CSV</span>
                </>
              )}
            </Button>
          </div>
        </div>

        {/* Highlight Banner when navigating directly from View 1 */}
        {highlightedLead && (
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-card border border-primary-soft-border bg-primary-soft px-5 py-3.5">
            <div className="flex items-center gap-3 min-w-0">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-white">
                <Sparkles className="size-4" />
              </span>
              <div className="min-w-0 text-sm">
                <span className="font-semibold text-ink">{highlightedLead.fullName}</span>{' '}
                <span className="text-ink-2">
                  ({highlightedLead.company}) was just captured from the Visitor Claim Flow and
                  pinned to the top of the pipeline.
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => setSelectedLeadId(highlightedLead.id)}
              >
                Inspect Lead Drawer
              </Button>
              <button
                type="button"
                aria-label="Dismiss notification"
                onClick={onClearHighlight}
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-muted hover:bg-elevated hover:text-ink cursor-pointer"
              >
                <X className="size-4" />
              </button>
            </div>
          </div>
        )}

        {/* Executive KPI Strip (ReactBits CountUp + SpotlightCard) */}
        <div className="grid grid-cols-2 gap-3.5 lg:grid-cols-4 lg:gap-4">
          <SpotlightCard className="p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted">Seminar Visitors Today</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-soft text-accent">
                <Users className="size-4" />
              </span>
            </div>
            <div className="mt-3 font-heading text-3xl sm:text-[34px] font-medium leading-none tracking-[-0.03em] text-ink">
              <CountUp to={totalVisitors} />
            </div>
            <p className="mt-2 text-xs text-muted">Round 14 · 20-pax lab session</p>
          </SpotlightCard>

          <SpotlightCard className="p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted">Live Builds Shipped</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-soft text-accent">
                <Rocket className="size-4" />
              </span>
            </div>
            <div className="mt-3 font-heading text-3xl sm:text-[34px] font-medium leading-none tracking-[-0.03em] text-ink">
              <CountUp to={liveBuildsShipped} />
            </div>
            <p className="mt-2 text-xs text-success-text font-medium">100% live in under 5 min</p>
          </SpotlightCard>

          <SpotlightCard className="p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted">WhatsApp &amp; Email Sent</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-success-bg text-success-text">
                <Send className="size-4" />
              </span>
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="font-heading text-3xl sm:text-[34px] font-medium leading-none tracking-[-0.03em] text-ink">
                <CountUp to={100} suffix="%" />
              </span>
              <span className="text-xs font-medium text-muted tabular-nums">
                ({linksDispatched}/{totalVisitors})
              </span>
            </div>
            <p className="mt-2 text-xs text-muted">Zero failed handoffs · PDPA logged</p>
          </SpotlightCard>

          <SpotlightCard tone="soft" className="p-4 sm:p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-accent-text">
                Sales Conversations Booked
              </span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-white">
                <CalendarCheck2 className="size-4" />
              </span>
            </div>
            <div className="mt-3 flex items-baseline gap-2">
              <span className="font-heading text-3xl sm:text-[34px] font-medium leading-none tracking-[-0.03em] text-ink">
                <CountUp to={demosBooked} />
              </span>
              <span className="rounded-full bg-elevated px-2 py-0.5 text-xs font-semibold text-accent-text tabular-nums">
                {bookingRate}% rate
              </span>
            </div>
            <p className="mt-2 text-xs text-ink-2">15-min workflow audits scheduled</p>
          </SpotlightCard>
        </div>

        {/* Filter & View Switcher Toolbar */}
        <div className="rounded-card border border-border bg-elevated p-4 sm:p-5 space-y-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            {/* Search Field */}
            <div className="relative flex-1 md:max-w-md">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted"
                aria-hidden
              />
              <Input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search visitor, company, industry, or bottleneck..."
                className="h-10 pl-10"
                aria-label="Search seminar leads"
              />
            </div>

            {/* Table | Pipeline Toggle */}
            <div className="flex items-center justify-between gap-3 md:justify-end">
              <span className="text-xs font-medium text-muted tabular-nums">
                Showing {filteredLeads.length} of {leads.length} leads
              </span>
              <SegmentedControl<CrmDisplayMode>
                ariaLabel="Toggle between Table and Pipeline views"
                layoutId="crm-mode-pill"
                size="sm"
                value={displayMode}
                onChange={setDisplayMode}
                options={[
                  {
                    value: 'table',
                    label: 'Table',
                    icon: <Table2 className="size-3.5" aria-hidden />,
                  },
                  {
                    value: 'pipeline',
                    label: 'Pipeline',
                    icon: <Kanban className="size-3.5" aria-hidden />,
                  },
                ]}
              />
            </div>
          </div>

          {/* Filter Chips Rows */}
          <div className="flex flex-col gap-2.5 border-t border-border pt-3.5 xl:flex-row xl:items-center xl:justify-between">
            {/* Path Filter */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                Lab Path
              </span>
              {(
                [
                  { id: 'all', label: 'All', count: pathCounts.all },
                  {
                    id: 'path-1-webpage',
                    label: 'Path 1: Web Page',
                    count: pathCounts['path-1-webpage'],
                  },
                  {
                    id: 'path-2-agent',
                    label: 'Path 2: Automation Agent',
                    count: pathCounts['path-2-agent'],
                  },
                ] as const
              ).map((item) => {
                const active = pathFilter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPathFilter(item.id)}
                    className={cn(
                      'inline-flex h-8 items-center gap-1.5 rounded-full border px-2.5 text-xs font-medium transition-colors cursor-pointer',
                      active
                        ? 'border-accent bg-accent text-white'
                        : 'border-line-strong bg-canvas text-ink-2 hover:bg-surface',
                    )}
                  >
                    <span>{item.label}</span>
                    <span
                      className={cn(
                        'rounded-full px-1.5 py-0.2 text-[10px] font-semibold tabular-nums',
                        active ? 'bg-white/22 text-white' : 'bg-surface-secondary text-ink-2',
                      )}
                    >
                      {item.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Stage Filter */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                Stage
              </span>
              {(['all', ...PIPELINE_STAGES] as const).map((stage) => {
                const active = stageFilter === stage;
                const label = stage === 'all' ? 'All' : stage;
                return (
                  <button
                    key={stage}
                    type="button"
                    onClick={() => setStageFilter(stage)}
                    className={cn(
                      'inline-flex h-8 items-center gap-1.5 rounded-full border px-2.5 text-xs font-medium transition-colors cursor-pointer',
                      active
                        ? 'border-ink bg-ink text-white'
                        : 'border-line-strong bg-canvas text-ink-2 hover:bg-surface',
                    )}
                  >
                    <span>{label}</span>
                    <span
                      className={cn(
                        'rounded-full px-1.5 text-[10px] font-semibold tabular-nums',
                        active ? 'bg-white/20 text-white' : 'bg-surface-secondary text-ink-2',
                      )}
                    >
                      {stageCounts[stage]}
                    </span>
                  </button>
                );
              })}

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="ml-1 text-xs font-medium text-accent-text underline underline-offset-2 hover:text-accent cursor-pointer"
                >
                  Clear
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Main Content: Empty State OR Table View OR Pipeline View */}
        {filteredLeads.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-card border border-border bg-elevated px-6 py-16 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-surface text-muted">
              <Search className="size-5" />
            </div>
            <h2 className="mt-4 font-heading text-xl font-medium text-ink">
              No matching seminar leads
            </h2>
            <p className="mt-1 max-w-sm text-sm text-muted">
              Your active search or filter combination hid every lead in this cohort.
            </p>
            <Button type="button" variant="outline" size="md" onClick={clearFilters} className="mt-4">
              Clear all filters
            </Button>
          </div>
        ) : displayMode === 'table' ? (
          <div className="overflow-hidden rounded-card border border-border bg-elevated">
            {/* Desktop Table Header (Meridian crisp editorial header with Elitez orange accent bar) */}
            <div className="hidden md:grid md:grid-cols-[minmax(220px,1.5fr)_minmax(155px,1fr)_minmax(195px,1.25fr)_minmax(160px,1fr)_minmax(170px,1fr)_96px] items-center gap-3 border-b border-border bg-surface/65 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
              <div>Visitor &amp; Company</div>
              <div>Station &amp; Path</div>
              <div>Live Build &amp; Pain Points</div>
              <div>Stage</div>
              <div>Move Stage</div>
              <div className="text-right">Delivery</div>
            </div>

            <AnimatedList className="divide-y divide-border">
              {filteredLeads.map((lead, idx) => {
                const isHighlighted =
                  lead.id === highlightedLeadId || Boolean(lead.isNewlyCaptured);
                return (
                  <AnimatedListItem
                    key={lead.id}
                    index={idx}
                    highlight={isHighlighted}
                  >
                    {/* Desktop Row */}
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => setSelectedLeadId(lead.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedLeadId(lead.id);
                        }
                      }}
                      className={cn(
                        'hidden md:grid md:grid-cols-[minmax(220px,1.5fr)_minmax(155px,1fr)_minmax(195px,1.25fr)_minmax(160px,1fr)_minmax(170px,1fr)_96px] items-center gap-3 px-5 py-3.5 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-accent',
                        isHighlighted
                          ? 'bg-primary-soft/65 hover:bg-primary-soft'
                          : 'hover:bg-surface/65',
                      )}
                    >
                      {/* Visitor & Company */}
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className={cn(
                            'flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-heading text-xs font-semibold',
                            isHighlighted
                              ? 'bg-accent text-white'
                              : 'border border-border bg-surface text-ink-2',
                          )}
                        >
                          {getInitials(lead.fullName)}
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="truncate text-sm font-semibold text-ink">
                              {lead.fullName}
                            </span>
                            {lead.isNewlyCaptured && (
                              <span className="shrink-0 rounded-full bg-accent px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wide text-white">
                                New
                              </span>
                            )}
                          </div>
                          <div className="truncate text-xs text-muted">
                            {lead.company} · {lead.role}
                          </div>
                        </div>
                      </div>

                      {/* Station & Path */}
                      <div className="min-w-0 space-y-1">
                        <Badge
                          tone={lead.path === 'path-1-webpage' ? 'orange' : 'info'}
                          size="sm"
                        >
                          {lead.path === 'path-1-webpage' ? (
                            <Globe className="size-3" />
                          ) : (
                            <Bot className="size-3" />
                          )}
                          <span>
                            {lead.path === 'path-1-webpage' ? 'Path 1: Web' : 'Path 2: Agent'}
                          </span>
                        </Badge>
                        <div className="font-mono text-[11px] text-muted">
                          {lead.stationNumber} · {lead.industry}
                        </div>
                      </div>

                      {/* Build & Pain Points */}
                      <div className="min-w-0 space-y-1">
                        <div className="truncate text-xs font-medium text-ink">
                          {lead.buildTitle}
                        </div>
                        <div className="flex flex-wrap gap-1">
                          {lead.bottlenecks.slice(0, 1).map((tag) => (
                            <span
                              key={tag}
                              className="truncate max-w-[165px] rounded-full bg-surface px-2 py-0.5 text-[10px] font-medium text-ink-2"
                            >
                              {tag}
                            </span>
                          ))}
                          {lead.bottlenecks.length > 1 && (
                            <span className="rounded-full bg-surface px-1.5 py-0.5 text-[10px] font-medium text-muted">
                              +{lead.bottlenecks.length - 1}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Stage Chip */}
                      <div>
                        <StageChip stage={lead.stage} />
                      </div>

                      {/* Interactive Stage Selector */}
                      <div
                        onClick={(e) => e.stopPropagation()}
                        onKeyDown={(e) => e.stopPropagation()}
                      >
                        <select
                          aria-label={`Change pipeline stage for ${lead.fullName}`}
                          value={lead.stage}
                          onChange={(e) =>
                            onUpdateStage(lead.id, e.target.value as PipelineStage)
                          }
                          className="h-8 w-full rounded-full border border-line-strong bg-elevated px-3 text-xs font-medium text-ink transition-colors hover:border-accent focus:border-accent focus:outline-none cursor-pointer"
                        >
                          {PIPELINE_STAGES.map((stage) => (
                            <option key={stage} value={stage}>
                              {stage}
                            </option>
                          ))}
                        </select>
                      </div>

                      {/* Delivery Status */}
                      <div className="flex flex-col items-end gap-1">
                        <div className="inline-flex items-center gap-1 text-[11px] font-medium text-success-text">
                          <MessageCircle className="size-3" />
                          <Mail className="size-3" />
                          <span>Sent</span>
                        </div>
                        <span className="font-mono text-[10px] text-muted">
                          {formatSgtTimeOnly(lead.capturedAt)}
                        </span>
                      </div>
                    </div>

                    {/* Mobile Responsive Card Row (<md) */}
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => setSelectedLeadId(lead.id)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setSelectedLeadId(lead.id);
                        }
                      }}
                      className={cn(
                        'block md:hidden p-4 space-y-3 transition-colors cursor-pointer',
                        isHighlighted ? 'bg-primary-soft/65' : 'bg-elevated hover:bg-surface/60',
                      )}
                    >
                      <div className="flex items-start justify-between gap-2.5">
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div
                            className={cn(
                              'flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-heading text-xs font-semibold',
                              isHighlighted
                                ? 'bg-accent text-white'
                                : 'border border-border bg-surface text-ink-2',
                            )}
                          >
                            {getInitials(lead.fullName)}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="truncate text-sm font-semibold text-ink">
                                {lead.fullName}
                              </span>
                              {lead.isNewlyCaptured && (
                                <span className="rounded-full bg-accent px-1.5 py-0.5 text-[9px] font-bold uppercase text-white">
                                  New
                                </span>
                              )}
                            </div>
                            <div className="truncate text-xs text-muted">
                              {lead.company} · {lead.industry}
                            </div>
                          </div>
                        </div>
                        <span className="font-mono text-[11px] text-muted shrink-0">
                          {formatSgtTimeOnly(lead.capturedAt)}
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <Badge
                          tone={lead.path === 'path-1-webpage' ? 'orange' : 'info'}
                          size="sm"
                        >
                          {lead.stationNumber} ·{' '}
                          {lead.path === 'path-1-webpage' ? 'Path 1: Web' : 'Path 2: Agent'}
                        </Badge>
                        <StageChip stage={lead.stage} />
                      </div>

                      <div className="text-xs font-medium text-ink-2">{lead.buildTitle}</div>

                      <div
                        className="flex items-center justify-between gap-2 pt-1 border-t border-border/70"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span className="inline-flex items-center gap-1 text-[11px] font-medium text-success-text">
                          <CheckCircle2 className="size-3" />
                          WA + Email Sent
                        </span>
                        <select
                          aria-label={`Change stage for ${lead.fullName}`}
                          value={lead.stage}
                          onChange={(e) =>
                            onUpdateStage(lead.id, e.target.value as PipelineStage)
                          }
                          className="h-8 rounded-full border border-line-strong bg-elevated px-3 text-xs font-medium text-ink"
                        >
                          {PIPELINE_STAGES.map((stage) => (
                            <option key={stage} value={stage}>
                              {stage}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </AnimatedListItem>
                );
              })}
            </AnimatedList>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border bg-canvas px-5 py-3 text-xs text-muted">
              <span>Click any seminar visitor row to inspect PDPA timestamp, notes &amp; 1-click WhatsApp follow-up.</span>
              <span className="font-mono text-[11px]">Fictional SG SME demo dataset + live claims</span>
            </div>
          </div>
        ) : (
          /* Pipeline Kanban View */
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
            {PIPELINE_STAGES.map((stage) => {
              const stageLeads = filteredLeads.filter((l) => l.stage === stage);
              const isBookedCol = stage === 'Demo Booked';
              const isRepliedCol = stage === 'WhatsApp Replied';

              return (
                <div
                  key={stage}
                  className={cn(
                    'flex flex-col rounded-card border p-3.5',
                    isBookedCol
                      ? 'border-[#C6F1DE] bg-[#F7FDFB]'
                      : isRepliedCol
                        ? 'border-primary-soft-border bg-primary-soft/45'
                        : 'border-border bg-surface/55',
                  )}
                >
                  {/* Column Header */}
                  <div className="mb-3 flex items-center justify-between px-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={cn(
                          'h-2 w-2 rounded-full',
                          isBookedCol
                            ? 'bg-success'
                            : isRepliedCol
                              ? 'bg-accent'
                              : stage === 'Link Sent'
                                ? 'bg-info'
                                : 'bg-muted-subtle',
                        )}
                      />
                      <h2 className="font-heading text-sm font-semibold text-ink">{stage}</h2>
                    </div>
                    <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-elevated px-1.5 text-[11px] font-semibold text-ink-2 border border-border tabular-nums">
                      {stageLeads.length}
                    </span>
                  </div>

                  {/* Cards Stack */}
                  <div className="flex flex-1 flex-col gap-2.5">
                    {stageLeads.length === 0 ? (
                      <div className="flex flex-1 min-h-24 items-center justify-center rounded-inner border border-dashed border-line-strong/80 px-3 py-6 text-center text-xs text-muted">
                        No leads in {stage}
                      </div>
                    ) : (
                      stageLeads.map((lead) => (
                        <div
                          key={lead.id}
                          role="button"
                          tabIndex={0}
                          onClick={() => setSelectedLeadId(lead.id)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              setSelectedLeadId(lead.id);
                            }
                          }}
                          className={cn(
                            'rounded-inner border bg-elevated p-3.5 text-left transition-all cursor-pointer hover:border-accent/55 hover:shadow-[0_8px_20px_-14px_rgba(240,100,35,0.35)]',
                            lead.isNewlyCaptured
                              ? 'border-accent/60 ring-2 ring-accent/15'
                              : 'border-border',
                          )}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-soft font-heading text-[11px] font-semibold text-accent-text">
                                {getInitials(lead.fullName)}
                              </div>
                              <div className="min-w-0">
                                <div className="truncate text-[13px] font-semibold text-ink">
                                  {lead.fullName}
                                </div>
                                <div className="truncate text-[11px] text-muted">
                                  {lead.company}
                                </div>
                              </div>
                            </div>
                            {lead.isNewlyCaptured && (
                              <span className="shrink-0 rounded-full bg-accent px-1.5 py-0.5 text-[9px] font-bold uppercase text-white">
                                New
                              </span>
                            )}
                          </div>

                          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                            <Badge
                              tone={lead.path === 'path-1-webpage' ? 'orange' : 'info'}
                              size="sm"
                            >
                              {lead.stationNumber} ·{' '}
                              {lead.path === 'path-1-webpage' ? 'Web Page' : 'AI Agent'}
                            </Badge>
                            <span className="text-[11px] text-muted">{lead.industry}</span>
                          </div>

                          <p className="mt-2 line-clamp-2 text-xs text-ink-2">
                            {lead.buildTitle}
                          </p>

                          <div
                            className="mt-3 flex items-center justify-between gap-2 border-t border-border/80 pt-2.5"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <span className="inline-flex items-center gap-1 text-[10px] font-medium text-success-text">
                              <CheckCircle2 className="size-3" />
                              WA + Email
                            </span>
                            <select
                              aria-label={`Move ${lead.fullName} to another stage`}
                              value={lead.stage}
                              onChange={(e) =>
                                onUpdateStage(lead.id, e.target.value as PipelineStage)
                              }
                              className="h-7 rounded-full border border-line-strong bg-canvas px-2.5 text-[11px] font-medium text-ink hover:border-accent focus:outline-none cursor-pointer"
                            >
                              {PIPELINE_STAGES.map((s) => (
                                <option key={s} value={s}>
                                  {s}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Slide-Over Lead Detail Drawer */}
      <LeadDetailDrawer
        lead={selectedLead}
        onClose={() => setSelectedLeadId(null)}
        onStageChange={onUpdateStage}
        onNotesChange={onUpdateNotes}
      />
    </section>
  );
}
