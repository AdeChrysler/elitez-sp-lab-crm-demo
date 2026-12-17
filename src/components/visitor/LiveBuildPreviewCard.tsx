import * as React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  ArrowRight,
  Bot,
  Check,
  Clock,
  Copy,
  ExternalLink,
  Globe,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SpotlightCard } from '@/components/reactbits/SpotlightCard';
import { Badge } from '@/components/ui/badge';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { STATION_PRESETS } from '@/data/seedLeads';
import type { StationPreset } from '@/types/lead';

export function LiveBuildPreviewCard({
  selectedStationKey,
  onSelectStation,
  liveUrl,
  companyPreviewName,
}: {
  selectedStationKey: 'station-02' | 'station-04';
  onSelectStation: (key: 'station-02' | 'station-04') => void;
  liveUrl: string;
  companyPreviewName: string;
}) {
  const preset: StationPreset = STATION_PRESETS[selectedStationKey];
  const [copiedUrl, setCopiedUrl] = React.useState(false);

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(liveUrl);
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 1800);
    } catch {
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 1800);
    }
  };

  const displayCompany = companyPreviewName.trim() || (
    preset.path === 'path-1-webpage' ? 'Horizon Freight & Logistics' : 'SwiftClinic Operations'
  );

  return (
    <SpotlightCard className="p-5 sm:p-6">
      <div className="flex flex-col gap-5">
        {/* Station Path Selector */}
        <div className="flex flex-col gap-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.09em] text-accent-text">
              Active Lab Station
            </span>
            <Badge tone="success" size="sm">
              <span className="h-1.5 w-1.5 rounded-full bg-success" />
              Deployed in {preset.deployDuration} · Live for {preset.hostingWindow}
            </Badge>
          </div>

          <SegmentedControl<'station-02' | 'station-04'>
            ariaLabel="Preview Lab Station Path"
            layoutId="station-switcher-pill"
            size="sm"
            value={selectedStationKey}
            onChange={onSelectStation}
            className="w-full grid grid-cols-2"
            options={[
              {
                value: 'station-02',
                label: 'Stn 02 · Web Page',
                icon: <Globe className="size-3.5 text-accent shrink-0" aria-hidden />,
              },
              {
                value: 'station-04',
                label: 'Stn 04 · AI Agent',
                icon: <Bot className="size-3.5 text-accent shrink-0" aria-hidden />,
              },
            ]}
          />

          <p className="text-xs text-muted">
            Showing <span className="font-medium text-ink">{preset.pillLabel}</span> — switch
            stations to preview either visitor track.
          </p>
        </div>

        {/* Visual Mini-Browser Preview of What They Built */}
        <div className="overflow-hidden rounded-inner border border-border bg-canvas">
          {/* Browser chrome bar */}
          <div className="flex items-center justify-between gap-2 border-b border-border bg-surface/80 px-3 py-2">
            <div className="flex items-center gap-1.5 shrink-0" aria-hidden>
              <span className="h-2.5 w-2.5 rounded-full bg-[#E6DDD4]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#E6DDD4]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#E6DDD4]" />
            </div>
            <div className="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-full border border-border bg-elevated px-2.5 py-0.5 text-[11px] font-mono text-ink-2">
              <ShieldCheck className="size-3 shrink-0 text-success" aria-hidden />
              <span className="truncate">{liveUrl.replace('https://', '')}</span>
            </div>
            <button
              type="button"
              onClick={handleCopyUrl}
              title="Copy live URL"
              className="inline-flex h-6 items-center gap-1 rounded-full border border-border bg-elevated px-2 text-[11px] font-medium text-ink-2 transition-colors hover:bg-primary-soft hover:text-accent-text cursor-pointer shrink-0"
            >
              {copiedUrl ? (
                <>
                  <Check className="size-3 text-success" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="size-3" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Preview Canvas Body */}
          <div className="p-4">
            {preset.path === 'path-1-webpage' ? (
              <div className="rounded-[12px] border border-primary-soft-border/90 bg-elevated p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.07em] text-accent-text">
                    <Sparkles className="size-3" aria-hidden />
                    {displayCompany}
                  </span>
                  <span className="rounded-full bg-primary-soft px-2 py-0.5 text-[10px] font-medium text-accent-text">
                    Path 1 · 5-Min Build
                  </span>
                </div>
                <p className="mt-2 font-heading text-[16px] font-medium leading-snug text-ink">
                  {preset.buildTitle}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  {preset.buildSummary}
                </p>
                <div className="mt-3 grid grid-cols-3 gap-2">
                  {['Instant Quote', 'SG GST Ready', 'WhatsApp CTA'].map((pill) => (
                    <div
                      key={pill}
                      className="rounded-[10px] border border-border bg-canvas px-2 py-1.5 text-center text-[11px] font-medium text-ink-2"
                    >
                      {pill}
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="rounded-[12px] border border-primary-soft-border/90 bg-elevated p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.07em] text-accent-text">
                    <Layers className="size-3" aria-hidden />
                    {displayCompany}
                  </span>
                  <span className="rounded-full bg-primary-soft px-2 py-0.5 text-[10px] font-medium text-accent-text">
                    Path 2 · AI Agent
                  </span>
                </div>
                <p className="mt-2 font-heading text-[16px] font-medium leading-snug text-ink">
                  {preset.buildTitle}
                </p>
                {/* Mini workflow diagram echoing Derrick PDF architecture */}
                <div className="mt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                  <div className="flex-1 rounded-[10px] border border-border bg-canvas px-2.5 py-2 text-[11px]">
                    <div className="font-semibold text-ink">1. Trigger</div>
                    <div className="text-muted">WhatsApp / PDF</div>
                  </div>
                  <ArrowRight className="size-3.5 text-accent self-center rotate-90 sm:rotate-0 shrink-0" />
                  <div className="flex-1 rounded-[10px] border border-primary-soft-border bg-primary-soft px-2.5 py-2 text-[11px]">
                    <div className="font-semibold text-accent-text">2. AI Triage</div>
                    <div className="text-ink-2">Extract &amp; classify</div>
                  </div>
                  <ArrowRight className="size-3.5 text-accent self-center rotate-90 sm:rotate-0 shrink-0" />
                  <div className="flex-1 rounded-[10px] border border-border bg-canvas px-2.5 py-2 text-[11px]">
                    <div className="font-semibold text-ink">3. Approve</div>
                    <div className="text-muted">Sheet + Reply</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Scannable QR Code + Live Cloudflare Link Card */}
        <div className="flex flex-col sm:flex-row items-center gap-4 rounded-inner border border-primary-soft-border bg-primary-soft/75 p-4">
          <div className="relative shrink-0 rounded-[14px] border border-primary-soft-border bg-elevated p-2.5 shadow-[0_4px_14px_-8px_rgba(240,100,35,0.3)]">
            <QRCodeSVG
              value={liveUrl}
              size={104}
              bgColor="#FFFFFF"
              fgColor="#141312"
              level="M"
              includeMargin={false}
            />
          </div>
          <div className="w-full min-w-0 flex-1 text-center sm:text-left">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-accent-text">
              <Clock className="size-3.5" aria-hidden />
              Scan on Your Phone Now
            </div>
            <p className="mt-1 text-sm font-medium text-ink">
              Your Cloudflare Pages deployment is live
            </p>
            <a
              href={liveUrl}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => e.preventDefault()}
              title="Simulated SP Lab Cloudflare deployment URL"
              className="mt-1 inline-flex w-full max-w-full items-center justify-center sm:justify-start gap-1 font-mono text-[11px] sm:text-xs text-accent-text underline decoration-accent/40 underline-offset-3 hover:decoration-accent"
            >
              <span className="truncate">{liveUrl}</span>
              <ExternalLink className="size-3 shrink-0" aria-hidden />
            </a>
            <p className="mt-1.5 text-xs leading-relaxed text-muted">
              Complete the claim form to receive this permanent WhatsApp &amp; Email handoff before
              the 72-hour sandbox expires.
            </p>
          </div>
        </div>

        {/* Key build highlights */}
        <ul className="space-y-2 border-t border-border pt-4">
          {preset.previewHighlights.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-[13px] text-ink-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-[2px] bg-accent" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </SpotlightCard>
  );
}
