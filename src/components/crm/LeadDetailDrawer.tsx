import * as React from 'react';
import {
  Bot,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  Globe,
  Mail,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { Badge, StageChip } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/input';
import { Sheet } from '@/components/ui/sheet';
import { formatSgtTimestamp, getInitials } from '@/lib/utils';
import { PIPELINE_STAGES, type PipelineStage, type SeminarLead } from '@/types/lead';

function buildWhatsAppFollowUp(lead: SeminarLead): string {
  const firstName = lead.fullName.replace(/^(Dr\.|Mr\.|Ms\.|Mrs\.)\s+/i, '').split(/\s+/)[0];
  const primaryPain = lead.bottlenecks[0] || 'operational workflows';
  const buildType =
    lead.path === 'path-1-webpage' ? '5-minute web page' : 'AI automation agent';

  return `Hi ${firstName}, great meeting you at the Elitez × Singapore Polytechnic AI Automation Lab today! Saw the ${buildType} you shipped for ${lead.company} (${lead.liveUrl}) — super sharp work.\n\nSince you mentioned ${primaryPain} as a priority, happy to share a quick 15-min walkthrough of how Elitez deploys private, Singapore-hosted AI workflows for SMEs like ${lead.company}. Would Tue or Thu afternoon work for a brief chat?`;
}

export function LeadDetailDrawer({
  lead,
  onClose,
  onStageChange,
  onNotesChange,
}: {
  lead: SeminarLead | null;
  onClose: () => void;
  onStageChange: (leadId: string, nextStage: PipelineStage) => void;
  onNotesChange: (leadId: string, notes: string) => void;
}) {
  const [copiedWa, setCopiedWa] = React.useState(false);
  const [copiedUrl, setCopiedUrl] = React.useState(false);
  const [savedNotice, setSavedNotice] = React.useState(false);

  React.useEffect(() => {
    setCopiedWa(false);
    setCopiedUrl(false);
    setSavedNotice(false);
  }, [lead?.id]);

  const followUpText = lead ? buildWhatsAppFollowUp(lead) : '';

  const handleCopyFollowUp = async () => {
    if (!followUpText) return;
    try {
      await navigator.clipboard.writeText(followUpText);
    } catch {
      // Clipboard fallback for non-HTTPS preview contexts
    }
    setCopiedWa(true);
    window.setTimeout(() => setCopiedWa(false), 2200);
  };

  const handleCopyUrl = async () => {
    if (!lead) return;
    try {
      await navigator.clipboard.writeText(lead.liveUrl);
    } catch {
      // Clipboard fallback
    }
    setCopiedUrl(true);
    window.setTimeout(() => setCopiedUrl(false), 1800);
  };

  const handleNoteInput = (nextNotes: string) => {
    if (!lead) return;
    onNotesChange(lead.id, nextNotes);
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1600);
  };

  return (
    <Sheet
      open={Boolean(lead)}
      onClose={onClose}
      title={
        lead ? (
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-primary-soft-border bg-primary-soft font-heading text-sm font-semibold text-accent-text">
              {getInitials(lead.fullName)}
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="truncate">{lead.fullName}</span>
                {lead.isNewlyCaptured && (
                  <Badge tone="orange" size="sm">
                    <Sparkles className="size-3" />
                    Just Captured
                  </Badge>
                )}
              </div>
              <p className="truncate text-xs font-normal text-muted">
                {lead.role} · {lead.company}
              </p>
            </div>
          </div>
        ) : null
      }
      footer={
        lead ? (
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <Button
              type="button"
              variant="primary"
              size="lg"
              onClick={handleCopyFollowUp}
              className="flex-1"
            >
              {copiedWa ? (
                <>
                  <Check className="size-4" />
                  <span>Copied WhatsApp Follow-Up!</span>
                </>
              ) : (
                <>
                  <Copy className="size-4" />
                  <span>Copy WhatsApp Follow-Up Message</span>
                </>
              )}
            </Button>
            <Button type="button" variant="outline" size="md" onClick={onClose}>
              Done
            </Button>
          </div>
        ) : null
      }
    >
      {lead && (
        <div className="space-y-5">
          {/* Pipeline Stage Interactive Switcher */}
          <div className="rounded-inner border border-border bg-canvas p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                Pipeline Stage
              </span>
              <StageChip stage={lead.stage} />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
              {PIPELINE_STAGES.map((stage) => {
                const active = lead.stage === stage;
                return (
                  <button
                    key={stage}
                    type="button"
                    onClick={() => onStageChange(lead.id, stage)}
                    className={`rounded-full border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? 'border-accent bg-accent text-white'
                        : 'border-line-strong bg-elevated text-ink-2 hover:bg-surface'
                    }`}
                  >
                    {stage}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Visitor Contact Profile */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <div className="rounded-inner border border-border bg-elevated p-3.5">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.07em] text-muted">
                <Phone className="size-3 text-accent" />
                WhatsApp
              </div>
              <div className="mt-1 font-mono text-sm font-medium text-ink">
                {lead.countryCode} {lead.whatsappNumber}
              </div>
            </div>
            <div className="rounded-inner border border-border bg-elevated p-3.5">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.07em] text-muted">
                <Mail className="size-3 text-accent" />
                Work Email
              </div>
              <div className="mt-1 truncate text-sm font-medium text-ink">{lead.workEmail}</div>
            </div>
            <div className="rounded-inner border border-border bg-elevated p-3.5">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.07em] text-muted">
                <Building2 className="size-3 text-accent" />
                Industry &amp; Org
              </div>
              <div className="mt-1 text-sm font-medium text-ink">
                {lead.industry} · {lead.company}
              </div>
            </div>
            <div className="rounded-inner border border-border bg-elevated p-3.5">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.07em] text-muted">
                <Clock className="size-3 text-accent" />
                Captured At
              </div>
              <div className="mt-1 font-mono text-xs font-medium text-ink">
                {formatSgtTimestamp(lead.capturedAt)}
              </div>
            </div>
          </div>

          {/* What They Built at SP Lab */}
          <div className="rounded-inner border border-primary-soft-border bg-primary-soft/75 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-accent-text">
                {lead.path === 'path-1-webpage' ? (
                  <Globe className="size-3.5" />
                ) : (
                  <Bot className="size-3.5" />
                )}
                <span>
                  {lead.stationNumber} ·{' '}
                  {lead.path === 'path-1-webpage'
                    ? 'Path 1: 5-Min Web Page'
                    : 'Path 2: Automation Agent'}
                </span>
              </div>
              <Badge tone="success" size="sm">
                Shipped in {lead.deployDuration}
              </Badge>
            </div>
            <div className="mt-2 font-heading text-base font-medium text-ink">
              {lead.buildTitle}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-ink-2">{lead.buildSummary}</p>

            <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-primary-soft-border bg-elevated px-3 py-2">
              <span className="truncate font-mono text-xs text-accent-text">{lead.liveUrl}</span>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyUrl}
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-canvas px-2.5 py-1 text-[11px] font-medium text-ink-2 hover:bg-surface cursor-pointer"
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
                <a
                  href={lead.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.preventDefault()}
                  title="Simulated SP Lab Cloudflare URL"
                  className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-border bg-canvas text-ink-2 hover:text-accent"
                >
                  <ExternalLink className="size-3" />
                </a>
              </div>
            </div>
          </div>

          {/* WhatsApp & Email Dispatch Delivery Badges */}
          <div className="space-y-2">
            <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
              Automated Dispatch Delivery
            </div>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <div className="flex items-start gap-2.5 rounded-inner border border-[#C6F1DE] bg-success-bg/70 p-3">
                <MessageCircle className="mt-0.5 size-4 shrink-0 text-success-text" />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-success-text">
                    <CheckCircle2 className="size-3.5" />
                    WhatsApp Delivered
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] text-ink-2">
                    {formatSgtTimestamp(lead.whatsappDispatchedAt)}
                  </div>
                </div>
              </div>
              <div className="flex items-start gap-2.5 rounded-inner border border-[#C6F1DE] bg-success-bg/70 p-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-success-text" />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-success-text">
                    <CheckCircle2 className="size-3.5" />
                    Email Dispatched
                  </div>
                  <div className="mt-0.5 font-mono text-[11px] text-ink-2">
                    {formatSgtTimestamp(lead.emailDispatchedAt)}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Singapore PDPA 2012 Compliance Record */}
          <div className="rounded-inner border border-border bg-surface/75 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
                <ShieldCheck className="size-4 text-accent" />
                <span>Singapore PDPA 2012 Consent Verified</span>
              </div>
              <Badge tone="orange" size="sm">
                {lead.lawfulSource}
              </Badge>
            </div>
            <div className="mt-2 grid grid-cols-1 gap-1 text-xs text-ink-2">
              <div>
                <span className="text-muted">Consent Timestamp:</span>{' '}
                <span className="font-mono font-medium text-ink">
                  {formatSgtTimestamp(lead.pdpaConsentAt)}
                </span>
              </div>
              <div>
                <span className="text-muted">Scope:</span> WhatsApp + Email deployment link &amp;
                Elitez AI automation follow-up.
              </div>
            </div>
          </div>

          {/* Pain-Point Tags */}
          <div>
            <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
              Business Bottlenecks Shared
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {lead.bottlenecks.map((tag) => (
                <Badge key={tag} tone="orange">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          {/* Quick Notes Input (Saved to localStorage) */}
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label
                htmlFor="lead-quick-notes"
                className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted"
              >
                Sales Follow-Up Notes
              </label>
              <span className="text-[11px] font-medium text-success-text">
                {savedNotice ? 'Saved to browser' : 'Auto-saved locally'}
              </span>
            </div>
            <Textarea
              id="lead-quick-notes"
              rows={3}
              value={lead.notes}
              onChange={(e) => handleNoteInput(e.target.value)}
              placeholder="Add seminar conversation context, decision-maker notes, or grant eligibility..."
            />
          </div>

          {/* Ready-to-Copy WhatsApp Follow-Up Template Preview */}
          <div className="rounded-inner border border-border bg-canvas p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                1-Click WhatsApp Follow-Up Draft
              </span>
              <span className="text-[11px] text-accent-text font-medium">Personalised</span>
            </div>
            <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-ink-2">
              {followUpText}
            </p>
          </div>
        </div>
      )}
    </Sheet>
  );
}
