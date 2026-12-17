import * as React from 'react';
import { Navbar, type ActiveView } from '@/components/Navbar';
import { SeminarCrmView } from '@/components/crm/SeminarCrmView';
import { VisitorClaimView } from '@/components/visitor/VisitorClaimView';
import { SEED_LEADS } from '@/data/seedLeads';
import type { PipelineStage, SeminarLead } from '@/types/lead';

const STORAGE_KEY = 'elitez_sp_lab_leads_v1';

function loadInitialLeads(): SeminarLead[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return SEED_LEADS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0 && parsed[0]?.id && parsed[0]?.fullName) {
      return parsed as SeminarLead[];
    }
  } catch {
    // Fallback cleanly to pre-seeded demo data
  }
  return SEED_LEADS;
}

export function App() {
  const [activeView, setActiveView] = React.useState<ActiveView>(() => {
    if (typeof window !== 'undefined' && window.location.hash === '#crm') {
      return 'crm';
    }
    return 'visitor';
  });
  const [leads, setLeads] = React.useState<SeminarLead[]>(loadInitialLeads);
  const [highlightedLeadId, setHighlightedLeadId] = React.useState<string | null>(null);

  React.useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(leads));
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }, [leads]);

  const handleChangeView = (view: ActiveView) => {
    setActiveView(view);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', view === 'crm' ? '#crm' : '#claim');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmitLead = (newLead: SeminarLead) => {
    setLeads((prev) => [newLead, ...prev]);
    setHighlightedLeadId(newLead.id);
  };

  const handleViewLeadInCrm = (leadId: string) => {
    setHighlightedLeadId(leadId);
    handleChangeView('crm');
  };

  const handleSimulateDemoReply = (leadId: string) => {
    setLeads((prev) =>
      prev.map((item) =>
        item.id === leadId
          ? {
              ...item,
              stage: 'WhatsApp Replied',
              notes: `${item.notes} Visitor replied "DEMO" on WhatsApp requesting a 15-min workflow audit.`,
            }
          : item,
      ),
    );
  };

  const handleUpdateStage = (leadId: string, stage: PipelineStage) => {
    setLeads((prev) =>
      prev.map((item) => (item.id === leadId ? { ...item, stage } : item)),
    );
  };

  const handleUpdateNotes = (leadId: string, notes: string) => {
    setLeads((prev) =>
      prev.map((item) => (item.id === leadId ? { ...item, notes } : item)),
    );
  };

  const handleResetDemoData = () => {
    setLeads(SEED_LEADS);
    setHighlightedLeadId(null);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <div className="relative min-h-dvh bg-canvas text-ink">
      {/* Signature Elitez Vertical Orange Accent Edge (echoing Elitez Executive Deck) */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-y-0 left-0 z-50 hidden w-[5px] bg-accent lg:block"
      />

      <div className="lg:pl-[5px]">
        <Navbar
          activeView={activeView}
          onChangeView={handleChangeView}
          totalLeads={leads.length}
        />

        <main>
          {activeView === 'visitor' ? (
            <VisitorClaimView
              onSubmitLead={handleSubmitLead}
              onViewLeadInCrm={handleViewLeadInCrm}
              onSimulateDemoReply={handleSimulateDemoReply}
            />
          ) : (
            <SeminarCrmView
              leads={leads}
              highlightedLeadId={highlightedLeadId}
              onClearHighlight={() => setHighlightedLeadId(null)}
              onUpdateStage={handleUpdateStage}
              onUpdateNotes={handleUpdateNotes}
              onResetDemoData={handleResetDemoData}
            />
          )}
        </main>

        <footer className="border-t border-border bg-elevated/70 py-5">
          <div className="mx-auto flex max-w-[1220px] flex-col gap-2 px-4 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <div>
              <span className="font-medium text-ink">Elitez × Singapore Polytechnic</span> · AI
              Automation Lab Lead-Capture &amp; Seminar CRM Prototype
            </div>
            <div>Pre-seeded records are fictional SG SME demo data · PDPA 2012 compliant workflow</div>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
