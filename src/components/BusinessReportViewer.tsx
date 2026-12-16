import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, FileText, Printer, X } from 'lucide-react';
import { BUSINESS_REPORT_CASE_STUDY } from '../data/portfolioData';

interface BusinessReportViewerProps {
  isOpen: boolean;
  onClose: () => void;
  onInquire: (topic: string) => void;
}

const REPORT_SECTIONS = [
  { id: 'report-sec-1', num: '01', label: 'Executive Summary' },
  { id: 'report-sec-2', num: '02', label: 'Background & Scope' },
  { id: 'report-sec-3', num: '03', label: 'Analysis & Findings' },
  { id: 'report-sec-4', num: '04', label: 'Identified Challenges' },
  { id: 'report-sec-5', num: '05', label: 'Practical Recommendations' },
  { id: 'report-sec-6', num: '06', label: 'Limitations & Assumptions' },
  { id: 'report-sec-7', num: '07', label: 'Conclusion' },
];

export function BusinessReportViewer({
  isOpen,
  onClose,
  onInquire,
}: BusinessReportViewerProps) {
  const [activeSection, setActiveSection] = useState('report-sec-1');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const jumpToSection = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-[#0B0C0D]/85 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="business-report-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl h-[92vh] flex flex-col bg-[#FAF9F6] text-[#141517] rounded-2xl border border-[#D8D2C5] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Report Toolbar */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-8 py-4 bg-[#F2EFE8] border-b border-[#E0DBD0] shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <FileText className="w-4 h-4 text-[#9A7836] shrink-0" aria-hidden="true" />
            <span className="text-xs font-mono text-[#52555C] truncate">
              {BUSINESS_REPORT_CASE_STUDY.classification}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[#D5CFC2] bg-white text-xs font-medium text-[#141517] hover:bg-[#EFECE4] transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-[#9A7836]" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close business report"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#D5CFC2] bg-white text-[#141517] hover:bg-[#141517] hover:text-[#F7F5F0] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Report Body Layout */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12">
            {/* Sticky Section Index */}
            <aside className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-[#E0DBD0] bg-[#F5F2EB] p-5 sm:p-6">
              <div className="lg:sticky lg:top-6 space-y-4">
                <p className="text-[11px] font-mono uppercase tracking-wider text-[#9A7836]">
                  Report Contents
                </p>
                <nav aria-label="Report sections" className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-1.5">
                  {REPORT_SECTIONS.map((sec) => {
                    const isActive = activeSection === sec.id;
                    return (
                      <button
                        key={sec.id}
                        type="button"
                        onClick={() => jumpToSection(sec.id)}
                        className={`text-left px-2.5 py-2 rounded-md text-xs transition-colors flex items-center gap-2 cursor-pointer ${
                          isActive
                            ? 'bg-[#141517] text-[#F7F5F0] font-medium'
                            : 'text-[#52555C] hover:bg-[#E9E4D8] hover:text-[#141517]'
                        }`}
                      >
                        <span
                          className={`font-mono text-[10px] ${
                            isActive ? 'text-[#C9A45C]' : 'text-[#9A7836]'
                          }`}
                        >
                          {sec.num}
                        </span>
                        <span className="truncate">{sec.label}</span>
                      </button>
                    );
                  })}
                </nav>

                <div className="hidden lg:block pt-4 border-t border-[#E0DBD0] space-y-2 text-[11px] text-[#52555C]">
                  <p className="font-medium text-[#141517]">Document Status</p>
                  <p className="leading-relaxed">
                    Independent demonstration report prepared strictly from documented portfolio artifacts.
                  </p>
                </div>
              </div>
            </aside>

            {/* Full Formatted 7-Section Report Content */}
            <article className="lg:col-span-9 p-6 sm:p-10 space-y-10">
              {/* Report Cover Header */}
              <header className="pb-8 border-b border-[#D8D2C5] space-y-4">
                <p className="text-xs font-mono text-[#9A7836] uppercase tracking-wider">
                  {BUSINESS_REPORT_CASE_STUDY.classification}
                </p>
                <h2
                  id="business-report-title"
                  className="font-serif text-3xl sm:text-4xl font-medium text-[#0B0C0D] tracking-tight leading-tight"
                >
                  {BUSINESS_REPORT_CASE_STUDY.reportTitle}
                </h2>
                <p className="text-sm sm:text-base text-[#52555C] leading-relaxed max-w-2xl">
                  {BUSINESS_REPORT_CASE_STUDY.reportSubtitle}
                </p>

                <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs border-t border-[#ECE7DC]">
                  <div>
                    <span className="text-[#52555C] block mb-0.5">Prepared By</span>
                    <span className="font-medium text-[#141517]">
                      {BUSINESS_REPORT_CASE_STUDY.preparedBy}
                    </span>
                  </div>
                  <div>
                    <span className="text-[#52555C] block mb-0.5">Evidence Basis</span>
                    <span className="font-medium text-[#141517]">
                      {BUSINESS_REPORT_CASE_STUDY.evidenceBasis}
                    </span>
                  </div>
                </div>
              </header>

              {/* 1. Executive Summary */}
              <section id="report-sec-1" className="scroll-mt-6 space-y-4">
                <div className="flex items-baseline gap-3">
                  <span className="text-xs font-mono text-[#9A7836]">01</span>
                  <h3 className="font-serif text-2xl font-medium text-[#0B0C0D]">
                    Executive Summary
                  </h3>
                </div>
                <div className="space-y-3 text-sm sm:text-[15px] text-[#373A40] leading-relaxed">
                  {BUSINESS_REPORT_CASE_STUDY.executiveSummary.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
              </section>

              {/* 2. Background and Scope */}
              <section id="report-sec-2" className="scroll-mt-6 pt-8 border-t border-[#E0DBD0] space-y-4">
                <div className="flex items-baseline gap-3">
                  <span className="text-xs font-mono text-[#9A7836]">02</span>
                  <h3 className="font-serif text-2xl font-medium text-[#0B0C0D]">
                    Background and Scope
                  </h3>
                </div>
                <p className="text-sm sm:text-[15px] text-[#373A40] leading-relaxed">
                  {BUSINESS_REPORT_CASE_STUDY.backgroundAndScope.purpose}
                </p>
                <div className="p-5 rounded-xl bg-[#F2EFE8] border border-[#E0DBD0] space-y-2.5">
                  <p className="text-xs font-mono uppercase tracking-wider text-[#9A7836]">
                    Included Source Artifacts &amp; Workflows
                  </p>
                  <ul className="space-y-2 text-sm text-[#141517]">
                    {BUSINESS_REPORT_CASE_STUDY.backgroundAndScope.scopeItems.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check className="w-4 h-4 text-[#9A7836] shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="text-xs text-[#52555C] leading-relaxed">
                  {BUSINESS_REPORT_CASE_STUDY.backgroundAndScope.evidenceNote}
                </p>
              </section>

              {/* 3. Analysis and Findings */}
              <section id="report-sec-3" className="scroll-mt-6 pt-8 border-t border-[#E0DBD0] space-y-4">
                <div className="flex items-baseline gap-3">
                  <span className="text-xs font-mono text-[#9A7836]">03</span>
                  <h3 className="font-serif text-2xl font-medium text-[#0B0C0D]">
                    Analysis and Findings
                  </h3>
                </div>
                <p className="text-sm sm:text-[15px] text-[#373A40] leading-relaxed">
                  {BUSINESS_REPORT_CASE_STUDY.analysisAndFindings.intro}
                </p>

                <div className="overflow-x-auto border border-[#D8D2C5] rounded-xl bg-white">
                  <table className="w-full text-left border-collapse text-xs sm:text-[13px]">
                    <thead>
                      <tr className="bg-[#F2EFE8] border-b border-[#D8D2C5] text-[#141517] font-semibold">
                        <th className="p-3.5 w-[22%]">Operational Area</th>
                        <th className="p-3.5 w-[22%]">Source Artifact</th>
                        <th className="p-3.5 w-[28%]">Observed Gap</th>
                        <th className="p-3.5 w-[28%]">Structured Standard</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#ECE7DC]">
                      {BUSINESS_REPORT_CASE_STUDY.analysisAndFindings.matrix.map((row) => (
                        <tr key={row.area} className="align-top">
                          <td className="p-3.5 font-medium text-[#141517]">{row.area}</td>
                          <td className="p-3.5 text-[#52555C]">{row.sourceArtifact}</td>
                          <td className="p-3.5 text-[#373A40] leading-relaxed">{row.observedGap}</td>
                          <td className="p-3.5 text-[#141517] leading-relaxed">{row.structuredStandard}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* 4. Identified Challenges */}
              <section id="report-sec-4" className="scroll-mt-6 pt-8 border-t border-[#E0DBD0] space-y-4">
                <div className="flex items-baseline gap-3">
                  <span className="text-xs font-mono text-[#9A7836]">04</span>
                  <h3 className="font-serif text-2xl font-medium text-[#0B0C0D]">
                    Identified Challenges
                  </h3>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {BUSINESS_REPORT_CASE_STUDY.identifiedChallenges.map((ch) => (
                    <div
                      key={ch.id}
                      className="p-5 rounded-xl bg-white border border-[#E0DBD0] space-y-2"
                    >
                      <div className="flex items-center justify-between text-xs font-mono text-[#9A7836]">
                        <span>{ch.id}</span>
                        <span className="text-[#52555C] font-sans text-[11px]">{ch.evidenceSource}</span>
                      </div>
                      <h4 className="text-sm font-semibold text-[#141517] leading-snug">
                        {ch.title}
                      </h4>
                      <p className="text-xs sm:text-[13px] text-[#373A40] leading-relaxed">
                        {ch.operationalImpact}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 5. Practical Recommendations */}
              <section id="report-sec-5" className="scroll-mt-6 pt-8 border-t border-[#E0DBD0] space-y-4">
                <div className="flex items-baseline gap-3">
                  <span className="text-xs font-mono text-[#9A7836]">05</span>
                  <h3 className="font-serif text-2xl font-medium text-[#0B0C0D]">
                    Practical Recommendations
                  </h3>
                </div>
                <div className="space-y-4">
                  {BUSINESS_REPORT_CASE_STUDY.practicalRecommendations.map((rec) => (
                    <div
                      key={rec.id}
                      className="p-5 sm:p-6 rounded-xl bg-white border border-[#E0DBD0] space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-mono text-[#9A7836]">
                          {rec.id} · {rec.challengeRef}
                        </span>
                        <span className="text-[#52555C]">Tools: {rec.toolsRequired}</span>
                      </div>
                      <h4 className="font-serif text-lg font-medium text-[#0B0C0D]">
                        {rec.actionTitle}
                      </h4>
                      <ul className="space-y-1.5 text-sm text-[#373A40] leading-relaxed">
                        {rec.implementationSteps.map((step, i) => (
                          <li key={i} className="flex items-start gap-2.5">
                            <span className="font-mono text-xs text-[#9A7836] mt-0.5">
                              {i + 1}.
                            </span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="pt-2 border-t border-[#ECE7DC] text-xs text-[#52555C]">
                        <span className="font-medium text-[#141517]">Quality Verification: </span>
                        {rec.reviewCheck}
                      </p>
                    </div>
                  ))}
                </div>
              </section>

              {/* 6. Limitations and Assumptions */}
              <section id="report-sec-6" className="scroll-mt-6 pt-8 border-t border-[#E0DBD0] space-y-4">
                <div className="flex items-baseline gap-3">
                  <span className="text-xs font-mono text-[#9A7836]">06</span>
                  <h3 className="font-serif text-2xl font-medium text-[#0B0C0D]">
                    Limitations and Assumptions
                  </h3>
                </div>
                <ul className="space-y-3 p-5 rounded-xl bg-[#F2EFE8] border border-[#E0DBD0] text-sm text-[#373A40] leading-relaxed">
                  {BUSINESS_REPORT_CASE_STUDY.limitationsAndAssumptions.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="text-[#9A7836] font-mono text-xs mt-1">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* 7. Conclusion */}
              <section id="report-sec-7" className="scroll-mt-6 pt-8 border-t border-[#E0DBD0] space-y-4">
                <div className="flex items-baseline gap-3">
                  <span className="text-xs font-mono text-[#9A7836]">07</span>
                  <h3 className="font-serif text-2xl font-medium text-[#0B0C0D]">Conclusion</h3>
                </div>
                <div className="space-y-3 text-sm sm:text-[15px] text-[#373A40] leading-relaxed">
                  {BUSINESS_REPORT_CASE_STUDY.conclusion.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                <div className="pt-6 mt-6 border-t border-[#D8D2C5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <p className="text-xs sm:text-sm text-[#52555C]">
                    Would you like a similar review or structured report prepared for your documents?
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onInquire('Business PDF Analysis & Professional Report');
                    }}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#141517] text-[#F7F5F0] text-sm font-medium hover:bg-[#2A2D32] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Discuss a Similar Report</span>
                    <ArrowUpRight className="w-4 h-4 text-[#C9A45C]" aria-hidden="true" />
                  </button>
                </div>
              </section>
            </article>
          </div>
        </div>
      </div>
    </div>
  );
}
