import * as React from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BadgeCheck,
  CheckCheck,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MessageCircle,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { SpotlightCard } from '@/components/reactbits/SpotlightCard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { formatSgtTimeOnly, formatSgtTimestamp } from '@/lib/utils';
import type { SeminarLead } from '@/types/lead';

export function DispatchConfirmation({
  lead,
  onViewInCrm,
  onClaimAnother,
  onSimulateDemoReply,
}: {
  lead: SeminarLead;
  onViewInCrm: () => void;
  onClaimAnother: () => void;
  onSimulateDemoReply: (leadId: string) => void;
}) {
  const [demoReplied, setDemoReplied] = React.useState(
    lead.stage === 'WhatsApp Replied' || lead.stage === 'Demo Booked',
  );
  const firstName = lead.fullName.trim().split(/\s+/)[0] || 'there';
  const timeLabel = formatSgtTimeOnly(lead.whatsappDispatchedAt);

  const handleQuickReplyDemo = () => {
    setDemoReplied(true);
    onSimulateDemoReply(lead.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
      className="space-y-6"
    >
      {/* Celebratory White & Orange Confirmation Banner */}
      <SpotlightCard tone="soft" className="p-5 sm:p-7">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col sm:flex-row items-start gap-3.5 sm:gap-4 min-w-0">
            <div className="flex h-11 w-11 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-2xl bg-accent text-white shadow-[0_8px_22px_-6px_rgba(240,100,35,0.5)]">
              <CheckCircle2 className="size-6" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.09em] text-accent-text">
                  Instant Dispatch Complete
                </span>
                <Badge tone="success" size="sm" className="h-auto max-w-full py-0.5 whitespace-normal">
                  <ShieldCheck className="size-3 shrink-0" />
                  <span>PDPA 2012 Logged · {formatSgtTimestamp(lead.pdpaConsentAt)}</span>
                </Badge>
              </div>
              <h2 className="mt-1.5 font-heading text-2xl sm:text-[28px] font-medium tracking-[-0.025em] text-ink">
                Your live link is on its way, {firstName}.
              </h2>
              <p className="mt-1 text-sm text-ink-2">
                Sent to{' '}
                <span className="font-medium text-ink">
                  {lead.countryCode} {lead.whatsappNumber}
                </span>{' '}
                (WhatsApp) and{' '}
                <span className="font-medium text-ink">{lead.workEmail}</span>. Lead synced
                directly into the Elitez Seminar CRM.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
            <Button variant="primary" size="lg" onClick={onViewInCrm}>
              <span>View This Lead in Elitez CRM</span>
              <ArrowRight className="size-4" />
            </Button>
            <Button variant="outline" size="md" onClick={onClaimAnother}>
              <RotateCcw className="size-3.5" />
              <span>Claim Another Build</span>
            </Button>
          </div>
        </div>
      </SpotlightCard>

      {/* Side-by-Side Realistic WhatsApp & Email Dispatch Previews */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* 1. Realistic WhatsApp Bot Message Preview */}
        <SpotlightCard className="flex flex-col overflow-hidden">
          <div className="flex items-center justify-between gap-2 border-b border-border bg-elevated px-5 py-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ECFDF5] text-[#059669]">
                <MessageCircle className="size-4" />
              </div>
              <div>
                <div className="text-sm font-semibold text-ink">
                  WhatsApp Bot Dispatch Preview
                </div>
                <div className="text-xs text-muted">
                  Delivered to {lead.countryCode} {lead.whatsappNumber}
                </div>
              </div>
            </div>
            <Badge tone="success" size="sm">
              Delivered
            </Badge>
          </div>

          {/* WhatsApp Phone Frame */}
          <div className="flex-1 bg-[#F4F1EA] p-4 sm:p-5">
            <div className="mx-auto max-w-[440px] overflow-hidden rounded-[20px] border border-border bg-[#EFEAE2] shadow-[0_8px_24px_-16px_rgba(20,19,18,0.2)]">
              {/* WA Chat Top Bar */}
              <div className="flex items-center justify-between bg-[#075E54] px-4 py-3 text-white">
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent font-heading text-sm font-bold text-white">
                    E
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1 text-sm font-semibold leading-tight">
                      <span className="truncate">Elitez AI Lab Bot</span>
                      <BadgeCheck className="size-3.5 shrink-0 text-[#34D399]" />
                    </div>
                    <div className="text-[11px] text-white/75">
                      Official Business Account · SP Lab
                    </div>
                  </div>
                </div>
                <span className="text-[11px] text-white/75 shrink-0">Today</span>
              </div>

              {/* WA Chat Thread */}
              <div className="space-y-3 p-3.5 sm:p-4">
                <div className="mx-auto w-fit rounded-full bg-white/80 px-2.5 py-0.5 text-[10px] font-medium text-muted shadow-xs">
                  SP AI Automation Lab · {lead.stationNumber}
                </div>

                {/* Incoming Bot Bubble */}
                <div className="max-w-[94%] rounded-2xl rounded-tl-sm bg-white p-3.5 text-[13px] leading-relaxed text-ink shadow-xs">
                  <p>
                    Hi <span className="font-semibold">{firstName}</span> 👋 Great building with you
                    at the <span className="font-semibold">Elitez × Singapore Polytechnic</span> AI
                    Automation Lab!
                  </p>
                  <p className="mt-2">
                    Your live{' '}
                    <span className="font-semibold">
                      {lead.path === 'path-1-webpage' ? '5-Min Web Page' : 'AI Automation Agent'}
                    </span>{' '}
                    for <span className="font-semibold">{lead.company}</span> is ready to share with
                    your team:
                  </p>

                  {/* Clickable Link Preview Card inside WhatsApp */}
                  <div className="mt-2.5 overflow-hidden rounded-xl border border-primary-soft-border bg-primary-soft/75 p-2.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-accent-text">
                      <Sparkles className="size-3" />
                      <span>{lead.buildTitle}</span>
                    </div>
                    <div className="mt-1 flex items-center gap-1 font-mono text-[11px] text-ink underline decoration-accent/50 break-all">
                      <span>{lead.liveUrl}</span>
                      <ExternalLink className="size-3 shrink-0 text-accent" />
                    </div>
                    <div className="mt-1 text-[10px] text-muted">
                      Cloudflare Pages · Hosted live for 72 hours
                    </div>
                  </div>

                  <p className="mt-2.5 text-ink-2">
                    Want to see how Elitez automates{' '}
                    <span className="font-medium text-ink">
                      {lead.bottlenecks[0] || 'your team workflows'}
                    </span>{' '}
                    with your real systems?{' '}
                    <span className="font-semibold text-accent-text">
                      Reply DEMO to book a 15-min workflow audit
                    </span>{' '}
                    with our Singapore engineering team.
                  </p>

                  <div className="mt-2 flex items-center justify-end gap-1 text-[10px] text-muted">
                    <span>{timeLabel}</span>
                    <CheckCheck className="size-3.5 text-[#0284C7]" />
                  </div>
                </div>

                {/* Interactive Quick Reply simulation for Derrick */}
                {demoReplied ? (
                  <motion.div
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="ml-auto max-w-[78%] rounded-2xl rounded-tr-sm bg-[#DCF8C6] px-3.5 py-2 text-[13px] text-ink shadow-xs"
                  >
                    <p className="font-medium">DEMO — keen to explore for {lead.company}!</p>
                    <div className="mt-1 flex items-center justify-end gap-1 text-[10px] text-muted">
                      <span>Just now · CRM updated to WhatsApp Replied</span>
                      <CheckCheck className="size-3.5 text-[#0284C7]" />
                    </div>
                  </motion.div>
                ) : (
                  <div className="flex items-center justify-between gap-2 rounded-xl border border-dashed border-line-strong bg-white/75 px-3 py-2">
                    <span className="text-[11px] text-muted">
                      Try visitor reply to see live CRM stage update:
                    </span>
                    <button
                      type="button"
                      onClick={handleQuickReplyDemo}
                      className="rounded-full bg-[#075E54] px-3 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[#064E46] cursor-pointer shrink-0"
                    >
                      Reply &ldquo;DEMO&rdquo;
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </SpotlightCard>

        {/* 2. Realistic Email Dispatch Preview */}
        <SpotlightCard className="flex flex-col overflow-hidden">
          <div className="flex items-center justify-between gap-2 border-b border-border bg-elevated px-5 py-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-soft text-accent-text">
                <Mail className="size-4" />
              </div>
              <div>
                <div className="text-sm font-semibold text-ink">Email Dispatch Preview</div>
                <div className="text-xs text-muted">Delivered to {lead.workEmail}</div>
              </div>
            </div>
            <Badge tone="success" size="sm">
              Sent
            </Badge>
          </div>

          <div className="flex-1 bg-canvas p-4 sm:p-5">
            <div className="overflow-hidden rounded-[20px] border border-border bg-elevated shadow-[0_8px_24px_-16px_rgba(20,19,18,0.14)]">
              {/* Branded Elitez Orange Email Top Bar */}
              <div className="h-1.5 w-full bg-accent" />

              {/* Email Headers */}
              <div className="border-b border-border bg-surface/50 px-4 py-3 text-xs space-y-1">
                <div className="flex gap-2">
                  <span className="w-14 shrink-0 text-muted">From</span>
                  <span className="font-medium text-ink truncate">
                    Elitez AI Automation Lab &lt;lab@elitez.ai&gt;
                  </span>
                </div>
                <div className="flex gap-2">
                  <span className="w-14 shrink-0 text-muted">To</span>
                  <span className="text-ink-2 truncate">
                    {lead.fullName} &lt;{lead.workEmail}&gt;
                  </span>
                </div>
                <div className="flex gap-2">
                  <span className="w-14 shrink-0 text-muted">Subject</span>
                  <span className="font-medium text-ink">
                    Your live SP Lab build is ready — {lead.company}
                  </span>
                </div>
              </div>

              {/* Email Body */}
              <div className="p-5 text-[13px] leading-relaxed text-ink-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-accent font-heading text-xs font-bold text-white">
                      E
                    </span>
                    <span className="font-heading text-sm font-semibold text-ink">
                      Elitez × Singapore Polytechnic
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-muted">{lead.stationNumber}</span>
                </div>

                <p className="mt-4 text-ink">Hi {firstName},</p>
                <p className="mt-2">
                  Thank you for joining today&apos;s hands-on AI Automation Lab session. Below is
                  your live deployment link and build summary for{' '}
                  <span className="font-medium text-ink">{lead.company}</span>.
                </p>

                {/* Highlighted Build Box */}
                <div className="mt-4 rounded-2xl border border-primary-soft-border bg-primary-soft p-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-accent-text">
                      {lead.path === 'path-1-webpage'
                        ? 'Path 1 · 5-Min Web Page'
                        : 'Path 2 · Automation Agent'}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-ink-2">
                      <Clock className="size-3 text-accent" />
                      Live for 72h
                    </span>
                  </div>
                  <div className="mt-1.5 font-heading text-base font-medium text-ink">
                    {lead.buildTitle}
                  </div>
                  <p className="mt-1 text-xs text-ink-2">{lead.buildSummary}</p>

                  <div className="mt-3 flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3.5 py-1.5 text-xs font-medium text-white">
                      Open Live Deployment
                      <ExternalLink className="size-3" />
                    </span>
                    <span className="font-mono text-[11px] text-accent-text break-all">
                      {lead.liveUrl}
                    </span>
                  </div>
                </div>

                {/* Focus Areas Logged */}
                {lead.bottlenecks.length > 0 && (
                  <div className="mt-4">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
                      Focus Areas You Shared
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {lead.bottlenecks.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-border bg-surface px-2.5 py-0.5 text-[11px] font-medium text-ink-2"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-4 border-t border-border pt-3 text-[11px] text-muted">
                  Sandbox deployments remain online for 72 hours. You consented under Singapore PDPA
                  2012 on {formatSgtTimestamp(lead.pdpaConsentAt)} to receive this link and Elitez
                  follow-ups. Reply UNSUBSCRIBE anytime.
                </div>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </div>
    </motion.div>
  );
}
