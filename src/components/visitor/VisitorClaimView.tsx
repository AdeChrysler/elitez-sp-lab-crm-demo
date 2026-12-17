import * as React from 'react';
import {
  Check,
  ChevronDown,
  Send,
  ShieldCheck,
  Sparkles,
  Wand2,
} from 'lucide-react';
import { BlurText } from '@/components/reactbits/BlurText';
import { ClickSpark } from '@/components/reactbits/ClickSpark';
import { DotGridBackground } from '@/components/reactbits/DotGridBackground';
import { ShinyText } from '@/components/reactbits/ShinyText';
import { SpotlightCard } from '@/components/reactbits/SpotlightCard';
import { Button } from '@/components/ui/button';
import { FieldError, FieldLabel, Input, fieldShell } from '@/components/ui/input';
import { DispatchConfirmation } from '@/components/visitor/DispatchConfirmation';
import { LiveBuildPreviewCard } from '@/components/visitor/LiveBuildPreviewCard';
import { STATION_PRESETS } from '@/data/seedLeads';
import { cn, slugifyCompany } from '@/lib/utils';
import {
  BOTTLENECK_OPTIONS,
  COUNTRY_CODES,
  type SeminarLead,
} from '@/types/lead';

interface FormErrors {
  fullName?: string;
  company?: string;
  whatsappNumber?: string;
  workEmail?: string;
  pdpaConsent?: string;
}

export function VisitorClaimView({
  onSubmitLead,
  onViewLeadInCrm,
  onSimulateDemoReply,
}: {
  onSubmitLead: (lead: SeminarLead) => void;
  onViewLeadInCrm: (leadId: string) => void;
  onSimulateDemoReply: (leadId: string) => void;
}) {
  const [stationKey, setStationKey] = React.useState<'station-02' | 'station-04'>('station-02');
  const [fullName, setFullName] = React.useState('');
  const [company, setCompany] = React.useState('');
  const [role, setRole] = React.useState('');
  const [countryCode, setCountryCode] = React.useState('+65');
  const [whatsappNumber, setWhatsappNumber] = React.useState('');
  const [workEmail, setWorkEmail] = React.useState('');
  const [bottlenecks, setBottlenecks] = React.useState<string[]>(['Sales & Lead Follow-up']);
  const [pdpaConsent, setPdpaConsent] = React.useState(false);
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [submittedLead, setSubmittedLead] = React.useState<SeminarLead | null>(null);

  const preset = STATION_PRESETS[stationKey];
  const activeCountry =
    COUNTRY_CODES.find((c) => c.code === countryCode) ?? COUNTRY_CODES[0];

  const liveUrl = React.useMemo(() => {
    if (!company.trim()) return preset.defaultUrl;
    const slug = slugifyCompany(company);
    const suffix = stationKey === 'station-02' ? 's2' : 's4';
    return `https://${slug}-${suffix}.elitez-sp-lab.pages.dev`;
  }, [company, preset.defaultUrl, stationKey]);

  const toggleBottleneck = (option: string) => {
    setBottlenecks((prev) =>
      prev.includes(option) ? prev.filter((item) => item !== option) : [...prev, option],
    );
  };

  const handleQuickFill = () => {
    setFullName('Daniel Tan');
    setCompany('Merlion Precision Engineering Pte Ltd');
    setRole('Managing Director');
    setCountryCode('+65');
    setWhatsappNumber('9128 6430');
    setWorkEmail('daniel.tan@merlionprecision.sg');
    setBottlenecks(['Finance & Invoicing', 'Staff Ops & SOPs', 'Building AI Employees']);
    setPdpaConsent(true);
    setErrors({});
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!fullName.trim()) {
      next.fullName = 'Enter your full name so we can personalise your handoff link.';
    }
    if (!company.trim()) {
      next.company = 'Enter your company or organisation name.';
    }
    const digits = whatsappNumber.replace(/\D/g, '');
    if (digits.length < 7) {
      next.whatsappNumber = 'Enter a valid WhatsApp number (at least 7 digits) for instant link delivery.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(workEmail.trim())) {
      next.workEmail = 'Enter a valid work email address so we can send your 72-hour backup copy.';
    }
    if (!pdpaConsent) {
      next.pdpaConsent =
        'Singapore PDPA 2012 consent is required before we can dispatch your link via WhatsApp & Email.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    window.setTimeout(() => {
      const now = new Date();
      const consentIso = now.toISOString();
      const waIso = new Date(now.getTime() + 1800).toISOString();
      const emailIso = new Date(now.getTime() + 2600).toISOString();

      const newLead: SeminarLead = {
        id: `lead-live-${Date.now()}`,
        fullName: fullName.trim(),
        company: company.trim(),
        role: role.trim() || 'Business Leader',
        industry: 'SME Visitor',
        countryCode,
        whatsappNumber: whatsappNumber.trim(),
        workEmail: workEmail.trim(),
        stationNumber: preset.stationNumber,
        path: preset.path,
        buildTitle: preset.buildTitle,
        buildSummary: preset.buildSummary,
        liveUrl,
        deployDuration: preset.deployDuration,
        bottlenecks:
          bottlenecks.length > 0 ? bottlenecks : ['Building AI Employees'],
        stage: 'Link Sent',
        capturedAt: consentIso,
        whatsappDispatchedAt: waIso,
        emailDispatchedAt: emailIso,
        pdpaConsentGranted: true,
        pdpaConsentAt: consentIso,
        lawfulSource: 'SP Automation Lab Funnel',
        notes: `Captured live at ${preset.stationNumber} (${preset.pathShortLabel}). Instant WhatsApp + Email dispatch confirmed.`,
        isNewlyCaptured: true,
      };

      onSubmitLead(newLead);
      setSubmittedLead(newLead);
      setSubmitting(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 360);
  };

  const handleResetForm = () => {
    setSubmittedLead(null);
    setFullName('');
    setCompany('');
    setRole('');
    setWhatsappNumber('');
    setWorkEmail('');
    setBottlenecks(['Sales & Lead Follow-up']);
    setPdpaConsent(false);
    setErrors({});
  };

  return (
    <section className="relative pb-16 pt-6 sm:pt-10">
      <DotGridBackground />

      <div className="mx-auto max-w-[1220px] px-4 sm:px-6">
        {/* Hero Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary-soft-border bg-primary-soft px-3.5 py-1.5 text-xs font-semibold">
            <Sparkles className="size-3.5 text-accent" aria-hidden />
            <ShinyText text="ELITEZ × SINGAPORE POLYTECHNIC · AI AUTOMATION LAB" />
          </div>

          <BlurText
            as="h1"
            className="mt-4 font-heading text-[32px] sm:text-[42px] font-medium leading-[1.08] tracking-[-0.03em] text-ink"
            segments={[
              { text: 'Claim your live' },
              { text: 'SP Lab build', accent: true },
            ]}
          />

          <p className="mt-3 max-w-2xl text-[15px] sm:text-base leading-relaxed text-muted">
            You just shipped a working prototype in under 5 minutes. Enter your WhatsApp and work
            email below to receive your live Cloudflare link instantly and share it with your team.
          </p>
        </div>

        {/* Main Content: Either Confirmation Screen OR 2-Column Preview + Form */}
        <div className="mt-7 sm:mt-8">
          {submittedLead ? (
            <DispatchConfirmation
              lead={submittedLead}
              onViewInCrm={() => onViewLeadInCrm(submittedLead.id)}
              onClaimAnother={handleResetForm}
              onSimulateDemoReply={onSimulateDemoReply}
            />
          ) : (
            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-7">
              {/* Left Column: Live Build Preview & QR Code */}
              <div className="lg:col-span-5">
                <LiveBuildPreviewCard
                  selectedStationKey={stationKey}
                  onSelectStation={setStationKey}
                  liveUrl={liveUrl}
                  companyPreviewName={company}
                />
              </div>

              {/* Right Column: Lead Capture Form */}
              <div className="lg:col-span-7">
                <SpotlightCard className="p-5 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-5">
                    <div>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.09em] text-accent-text">
                        Instant WhatsApp &amp; Email Handoff
                      </span>
                      <h2 className="mt-1 font-heading text-xl sm:text-2xl font-medium tracking-[-0.02em] text-ink">
                        Where should we send your live link?
                      </h2>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={handleQuickFill}
                      title="Fill realistic sample SME visitor details for quick testing"
                    >
                      <Wand2 className="size-3.5 text-accent" />
                      <span>Quick Fill Sample</span>
                    </Button>
                  </div>

                  <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-5">
                    {/* Row 1: Full Name */}
                    <div>
                      <FieldLabel htmlFor="visitor-full-name">Full Name</FieldLabel>
                      <Input
                        id="visitor-full-name"
                        type="text"
                        autoComplete="name"
                        placeholder="e.g. Tan Wei Ming"
                        value={fullName}
                        invalid={Boolean(errors.fullName)}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          if (errors.fullName) setErrors((p) => ({ ...p, fullName: undefined }));
                        }}
                      />
                      <FieldError message={errors.fullName} />
                    </div>

                    {/* Row 2: Company & Role */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <FieldLabel htmlFor="visitor-company">Company / Organisation</FieldLabel>
                        <Input
                          id="visitor-company"
                          type="text"
                          autoComplete="organization"
                          placeholder="e.g. Horizon Freight Pte Ltd"
                          value={company}
                          invalid={Boolean(errors.company)}
                          onChange={(e) => {
                            setCompany(e.target.value);
                            if (errors.company) setErrors((p) => ({ ...p, company: undefined }));
                          }}
                        />
                        <FieldError message={errors.company} />
                      </div>
                      <div>
                        <FieldLabel htmlFor="visitor-role" optional>
                          Role / Title
                        </FieldLabel>
                        <Input
                          id="visitor-role"
                          type="text"
                          autoComplete="organization-title"
                          placeholder="e.g. Managing Director, Ops Manager"
                          value={role}
                          onChange={(e) => setRole(e.target.value)}
                        />
                      </div>
                    </div>

                    {/* Row 3: WhatsApp (+65 default InputGroup) & Work Email */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <FieldLabel htmlFor="visitor-whatsapp">WhatsApp Number</FieldLabel>
                        <div
                          data-invalid={Boolean(errors.whatsappNumber) || undefined}
                          className={cn(fieldShell, 'h-11')}
                        >
                          <div className="relative flex h-full items-center border-r border-border">
                            <select
                              aria-label="Country dialling code"
                              value={countryCode}
                              onChange={(e) => setCountryCode(e.target.value)}
                              className="h-full appearance-none bg-transparent pl-3 pr-7 text-sm font-medium text-ink focus:outline-none cursor-pointer"
                            >
                              {COUNTRY_CODES.map((c) => (
                                <option key={c.code} value={c.code}>
                                  {c.short} {c.code}
                                </option>
                              ))}
                            </select>
                            <ChevronDown
                              className="pointer-events-none absolute right-2 size-3.5 text-muted"
                              aria-hidden
                            />
                          </div>
                          <input
                            id="visitor-whatsapp"
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel-national"
                            placeholder={activeCountry.placeholder}
                            value={whatsappNumber}
                            onChange={(e) => {
                              setWhatsappNumber(e.target.value);
                              if (errors.whatsappNumber)
                                setErrors((p) => ({ ...p, whatsappNumber: undefined }));
                            }}
                            className="h-full min-w-0 flex-1 bg-transparent px-3 text-[15px] md:text-sm text-ink placeholder:text-muted-subtle focus:outline-none"
                          />
                        </div>
                        <FieldError message={errors.whatsappNumber} />
                      </div>

                      <div>
                        <FieldLabel htmlFor="visitor-email">Work Email</FieldLabel>
                        <Input
                          id="visitor-email"
                          type="email"
                          autoComplete="email"
                          placeholder="name@company.com.sg"
                          value={workEmail}
                          invalid={Boolean(errors.workEmail)}
                          onChange={(e) => {
                            setWorkEmail(e.target.value);
                            if (errors.workEmail) setErrors((p) => ({ ...p, workEmail: undefined }));
                          }}
                        />
                        <FieldError message={errors.workEmail} />
                      </div>
                    </div>

                    {/* Row 4: Business Bottleneck Multi-Select Chips */}
                    <div>
                      <div className="mb-2 flex items-baseline justify-between gap-2">
                        <span className="text-sm font-medium text-ink">
                          What brought you to the lab?{' '}
                          <span className="font-normal text-muted">(select all that apply)</span>
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {BOTTLENECK_OPTIONS.map((option) => {
                          const selected = bottlenecks.includes(option);
                          return (
                            <button
                              key={option}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => toggleBottleneck(option)}
                              className={cn(
                                'inline-flex min-h-9 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-all duration-150 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
                                selected
                                  ? 'border-accent bg-primary-soft text-accent-text shadow-[0_1px_2px_rgba(240,100,35,0.12)]'
                                  : 'border-line-strong bg-elevated text-ink-2 hover:border-accent/40 hover:bg-surface',
                              )}
                            >
                              {selected && <Check className="size-3.5 text-accent" aria-hidden />}
                              <span>{option}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Row 5: Mandatory Singapore PDPA 2012 Consent Checkbox */}
                    <div
                      className={cn(
                        'rounded-inner border p-4 transition-colors',
                        errors.pdpaConsent
                          ? 'border-danger bg-danger-bg/50'
                          : pdpaConsent
                            ? 'border-primary-soft-border bg-primary-soft/60'
                            : 'border-border bg-surface/65',
                      )}
                    >
                      <label className="flex items-start gap-3 cursor-pointer">
                        <span className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                          <input
                            id="visitor-pdpa"
                            type="checkbox"
                            checked={pdpaConsent}
                            onChange={(e) => {
                              setPdpaConsent(e.target.checked);
                              if (errors.pdpaConsent)
                                setErrors((p) => ({ ...p, pdpaConsent: undefined }));
                            }}
                            className="peer sr-only"
                          />
                          <span
                            className={cn(
                              'flex h-5 w-5 items-center justify-center rounded-[6px] border transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent',
                              pdpaConsent
                                ? 'border-accent bg-accent text-white'
                                : 'border-field-border bg-elevated',
                            )}
                          >
                            {pdpaConsent && <Check className="size-3.5 stroke-[2.75]" />}
                          </span>
                        </span>
                        <span className="text-[13px] leading-relaxed text-ink-2">
                          <span className="inline-flex items-center gap-1 font-semibold text-ink">
                            <ShieldCheck className="size-3.5 text-accent" aria-hidden />
                            Singapore PDPA 2012 Consent:
                          </span>{' '}
                          I consent to Elitez Pte Ltd sending my live SP AI Automation Lab
                          deployment link via WhatsApp &amp; Email, and contacting me regarding AI
                          automation and virtual employee solutions. My consent timestamp is
                          recorded and I may withdraw consent at any time.
                        </span>
                      </label>
                      <FieldError message={errors.pdpaConsent} />
                    </div>

                    {/* Primary CTA wrapped in ReactBits ClickSpark */}
                    <div className="pt-1">
                      <ClickSpark
                        sparkColor="#F06423"
                        sparkRadius={30}
                        sparkCount={12}
                        className="w-full"
                      >
                        <Button
                          type="submit"
                          variant="primary"
                          size="lg"
                          loading={submitting}
                          className="h-12 w-full px-4 text-[13.5px] sm:text-[15px] font-semibold"
                        >
                          <Send className="size-4 shrink-0" />
                          <span>Send My Live Link via WhatsApp &amp; Email</span>
                        </Button>
                      </ClickSpark>
                      <p className="mt-2.5 text-center text-xs text-muted">
                        Instant automated delivery · Zero third-party reselling · Data governed in
                        Singapore
                      </p>
                    </div>
                  </form>
                </SpotlightCard>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
