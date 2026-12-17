export type LabPath = 'path-1-webpage' | 'path-2-agent';

export type PipelineStage =
  | 'New Lead'
  | 'Link Sent'
  | 'WhatsApp Replied'
  | 'Demo Booked';

export const PIPELINE_STAGES: PipelineStage[] = [
  'New Lead',
  'Link Sent',
  'WhatsApp Replied',
  'Demo Booked',
];

export const BOTTLENECK_OPTIONS = [
  'Finance & Invoicing',
  'Customer Enquiries',
  'Staff Ops & SOPs',
  'Sales & Lead Follow-up',
  'Building AI Employees',
] as const;

export type BottleneckOption = (typeof BOTTLENECK_OPTIONS)[number];

export interface CountryCodeOption {
  code: string;
  country: string;
  short: string;
  placeholder: string;
}

export const COUNTRY_CODES: CountryCodeOption[] = [
  { code: '+65', country: 'Singapore', short: 'SG', placeholder: '9123 4567' },
  { code: '+60', country: 'Malaysia', short: 'MY', placeholder: '12 345 6789' },
  { code: '+62', country: 'Indonesia', short: 'ID', placeholder: '812 3456 7890' },
  { code: '+63', country: 'Philippines', short: 'PH', placeholder: '917 123 4567' },
  { code: '+66', country: 'Thailand', short: 'TH', placeholder: '81 234 5678' },
  { code: '+852', country: 'Hong Kong', short: 'HK', placeholder: '9123 4567' },
  { code: '+44', country: 'United Kingdom', short: 'UK', placeholder: '7700 900123' },
  { code: '+1', country: 'United States', short: 'US', placeholder: '415 555 0199' },
];

export interface StationPreset {
  id: string;
  stationNumber: string;
  path: LabPath;
  pathShortLabel: string;
  pathFullLabel: string;
  pillLabel: string;
  buildTitle: string;
  buildSummary: string;
  defaultUrl: string;
  deployDuration: string;
  hostingWindow: string;
  previewHighlights: string[];
  stackTags: string[];
}

export interface SeminarLead {
  id: string;
  fullName: string;
  company: string;
  role: string;
  industry: string;
  countryCode: string;
  whatsappNumber: string;
  workEmail: string;
  stationNumber: string;
  path: LabPath;
  buildTitle: string;
  buildSummary: string;
  liveUrl: string;
  deployDuration: string;
  bottlenecks: string[];
  stage: PipelineStage;
  capturedAt: string;
  whatsappDispatchedAt: string;
  emailDispatchedAt: string;
  pdpaConsentGranted: true;
  pdpaConsentAt: string;
  lawfulSource: string;
  notes: string;
  isNewlyCaptured?: boolean;
}
