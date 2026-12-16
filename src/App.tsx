import { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bot,
  Check,
  Copy,
  FileSpreadsheet,
  FileText,
  Layers,
  Mail,
  Menu,
  MessageSquare,
  Phone,
  Workflow,
  X,
} from 'lucide-react';
import {
  ABOUT_CONTENT,
  BUSINESS_REPORT_CASE_STUDY,
  HERO_PILLARS,
  PROCESS_STEPS,
  PROFILE_CONFIG,
  PROJECTS,
  SERVICES,
  TOOLS_WORKFLOW,
  type ProjectFilterGroup,
  type ProjectItem,
} from './data/portfolioData';
import { ProjectVisualPreview } from './components/ProjectPreviews';
import { CaseStudyModal } from './components/CaseStudyModal';
import { InquiryModal } from './components/InquiryModal';
import { BusinessReportViewer } from './components/BusinessReportViewer';

const FILTER_OPTIONS: { id: ProjectFilterGroup; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'documents', label: 'Documents & PDFs' },
  { id: 'data', label: 'Data & Admin' },
  { id: 'research', label: 'Research' },
  { id: 'automation', label: 'Automation' },
];

function ServiceImage({
  src,
  alt,
  title,
}: {
  src: string;
  alt: string;
  title: string;
}) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div className="w-full h-full bg-[#1C1E22] flex flex-col items-center justify-center p-6 text-center border-b border-[#2B2E34]">
        <Layers className="w-6 h-6 text-[#C9A45C] mb-2" aria-hidden="true" />
        <p className="font-serif text-sm text-[#F7F5F0]">{title}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
    />
  );
}

function PortraitArea() {
  const [imgError, setImgError] = useState(false);
  const hasPhoto = Boolean(PROFILE_CONFIG.portraitImage) && !imgError;

  if (hasPhoto) {
    return (
      <div className="relative w-full h-full min-h-[380px] sm:min-h-[440px] lg:min-h-[480px] max-h-[560px] rounded-2xl overflow-hidden border border-[#2A2C30] bg-[#141517]">
        <img
          src={PROFILE_CONFIG.portraitImage}
          alt={PROFILE_CONFIG.portraitAlt}
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div className="relative w-full h-full min-h-[340px] lg:min-h-[460px] rounded-2xl bg-[#141517] border border-[#2A2C30] p-8 sm:p-10 flex flex-col justify-between overflow-hidden">
      <div className="flex items-center justify-between text-xs font-mono text-[#A1A5AE]">
        <span>PORTRAIT AREA</span>
        <span className="text-[#C9A45C]">AI-POWERED DIGITAL ASSISTANT</span>
      </div>

      <div className="my-auto py-8 flex flex-col items-center text-center">
        <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border border-[#C9A45C]/50 flex items-center justify-center bg-[#1B1D21]">
          <span className="font-serif text-4xl sm:text-5xl text-[#F7F5F0] tracking-tight">
            {PROFILE_CONFIG.monogram}
          </span>
        </div>
        <div className="w-12 h-px bg-[#C9A45C]/60 my-6" aria-hidden="true" />
        <p className="font-serif text-xl text-[#F7F5F0]">{PROFILE_CONFIG.name}</p>
        <p className="text-xs text-[#A1A5AE] mt-1.5 max-w-xs leading-relaxed">
          Dedicated portrait space. Add your own photograph anytime in{' '}
          <span className="font-mono text-[#D4D6DB]">portfolioData.ts</span>.
        </p>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-[#26282D] text-[11px] text-[#A1A5AE]">
        <span>Organized Workflows</span>
        <span>Human-Reviewed Quality</span>
      </div>
    </div>
  );
}

function getToolIcon(id: string) {
  switch (id) {
    case 'chatgpt':
    case 'claude':
      return Bot;
    case 'google-docs':
    case 'office-docs':
      return FileText;
    case 'google-sheets':
      return FileSpreadsheet;
    case 'pdf-tools':
      return BookOpen;
    case 'n8n':
      return Workflow;
    default:
      return Layers;
  }
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState<ProjectFilterGroup>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [reportOpen, setReportOpen] = useState(false);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryTopic, setInquiryTopic] = useState('');
  const [copiedContact, setCopiedContact] = useState<string | null>(null);

  const filteredProjects =
    activeFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.filterGroup === activeFilter);

  const openInquiry = (topic = '') => {
    setInquiryTopic(topic);
    setInquiryOpen(true);
    setMobileMenuOpen(false);
  };

  const handleCopyValue = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedContact(key);
      window.setTimeout(() => setCopiedContact(null), 2000);
    } catch {
      setCopiedContact(null);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#141517]">
      {/* Top Bar Contract: 3 exact zones */}
      <header className="sticky top-0 z-40 bg-[#F7F5F0]/95 backdrop-blur-xs border-b border-[#E0DBD0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-serif text-xl font-medium tracking-tight text-[#141517] whitespace-nowrap shrink-0"
          >
            {PROFILE_CONFIG.name}
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#52555C]"
          >
            <a
              href="#about"
              className="hover:text-[#141517] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              About
            </a>
            <a
              href="#services"
              className="hover:text-[#141517] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Services
            </a>
            <a
              href="#work"
              className="hover:text-[#141517] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Work
            </a>
            <a
              href="#process"
              className="hover:text-[#141517] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Process
            </a>
            <a
              href="#contact"
              className="hover:text-[#141517] underline-offset-4 hover:underline transition-colors whitespace-nowrap shrink-0"
            >
              Contact
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openInquiry()}
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-lg bg-[#141517] text-[#F7F5F0] text-xs font-medium hover:bg-[#2A2D32] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Hire Me
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#D5CFC2] text-[#141517] hover:bg-[#EFECE4] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#E0DBD0] bg-[#F7F5F0] px-4 py-4 space-y-2">
            {[
              { href: '#about', label: 'About' },
              { href: '#services', label: 'Services' },
              { href: '#work', label: 'Work' },
              { href: '#process', label: 'Process' },
              { href: '#contact', label: 'Contact' },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2.5 px-2 text-sm font-medium text-[#141517] hover:bg-[#EFECE4] rounded-md transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-2">
              <button
                type="button"
                onClick={() => openInquiry()}
                className="w-full py-2.5 px-4 rounded-lg bg-[#141517] text-[#F7F5F0] text-sm font-medium hover:bg-[#2A2D32] transition-colors cursor-pointer"
              >
                Hire Me
              </button>
            </div>
          </div>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* A. Hero Section */}
        <section className="pt-12 pb-16 sm:pt-16 sm:pb-24 px-4 sm:px-6 lg:px-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-center">
                <p className="text-xs sm:text-sm font-medium text-[#9A7836] tracking-wide mb-4">
                  {PROFILE_CONFIG.name} · {PROFILE_CONFIG.title}
                </p>

                <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] font-medium text-[#0B0C0D] leading-[1.1] tracking-tight mb-6">
                  {PROFILE_CONFIG.headline}
                </h1>

                <p className="text-base sm:text-[17px] text-[#3E4148] leading-relaxed max-w-2xl mb-8">
                  {PROFILE_CONFIG.shortIntro}
                </p>

                <div className="flex flex-wrap items-center gap-4">
                  <a
                    href="#work"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#141517] text-[#F7F5F0] text-sm font-medium hover:bg-[#2A2D32] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>View My Work</span>
                    <ArrowRight className="w-4 h-4 text-[#C9A45C]" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => openInquiry()}
                    className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-[#141517] text-[#141517] text-sm font-medium hover:bg-[#EFECE4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Hire Me
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <PortraitArea />
              </div>
            </div>

            {/* 4-Column Pillars Strip below Hero Split */}
            <div className="mt-14 pt-8 border-t border-[#E0DBD0] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
              {HERO_PILLARS.map((pillar) => (
                <div key={pillar.label}>
                  <p className="text-sm font-semibold text-[#141517]">{pillar.label}</p>
                  <p className="text-xs sm:text-sm text-[#52555C] mt-1 leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* B. About Me Section */}
        <section id="about" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#EFECE4] border-y border-[#E0DBD0]">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-mono text-[#9A7836] tracking-wider uppercase mb-3">
                01. About Me
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#0B0C0D] tracking-tight leading-tight">
                Dependable digital help without the friction.
              </h2>
            </div>

            <div className="lg:col-span-8 space-y-6">
              <p className="text-lg sm:text-xl font-medium text-[#141517] leading-snug">
                {ABOUT_CONTENT.lead}
              </p>

              <div className="space-y-4 text-[15px] sm:text-base text-[#3E4148] leading-relaxed">
                {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="pt-6 mt-6 border-t border-[#D8D2C5] grid grid-cols-1 sm:grid-cols-3 gap-6">
                {ABOUT_CONTENT.principles.map((item) => (
                  <div key={item.title}>
                    <h3 className="text-sm font-semibold text-[#141517] mb-1.5">{item.title}</h3>
                    <p className="text-xs sm:text-sm text-[#52555C] leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* C. Services Section */}
        <section id="services" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#141517] text-[#F7F5F0]">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
              <div className="max-w-2xl">
                <p className="text-xs font-mono text-[#C9A45C] tracking-wider uppercase mb-3">
                  02. Services
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#F7F5F0] tracking-tight">
                  Practical support across six focused areas.
                </h2>
              </div>
              <p className="text-sm text-[#A1A5AE] max-w-sm leading-relaxed">
                Every task combines modern AI efficiency with thorough personal review before delivery.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map((service) => (
                <article
                  key={service.id}
                  className="group bg-[#1B1D21] border border-[#2B2E34] rounded-2xl overflow-hidden flex flex-col justify-between transition-colors hover:border-[#C9A45C]/50"
                >
                  <div>
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#0B0C0D]">
                      <ServiceImage
                        src={service.image}
                        alt={service.imageAlt}
                        title={service.title}
                      />
                    </div>

                    <div className="p-6">
                      <p className="text-xs font-mono text-[#C9A45C] mb-2">{service.index}</p>
                      <h3 className="font-serif text-xl font-medium text-[#F7F5F0] mb-2.5">
                        {service.title}
                      </h3>
                      <p className="text-sm text-[#B7BAC2] leading-relaxed mb-5">
                        {service.description}
                      </p>

                      <ul className="space-y-1.5 pt-4 border-t border-[#2B2E34] text-xs text-[#D4D6DB]">
                        {service.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <span className="text-[#C9A45C] mt-0.5" aria-hidden="true">
                              —
                            </span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2">
                    <button
                      type="button"
                      onClick={() => openInquiry(service.title)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C9A45C] hover:text-[#F7F5F0] transition-colors cursor-pointer"
                    >
                      <span>Request This Service</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* D. Featured Work / Portfolio Section */}
        <section id="work" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#F7F5F0]">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
              <div className="max-w-2xl">
                <p className="text-xs font-mono text-[#9A7836] tracking-wider uppercase mb-3">
                  03. Featured Work
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#0B0C0D] tracking-tight">
                  Organized deliverables and practical examples.
                </h2>
                <p className="text-sm sm:text-[15px] text-[#52555C] mt-3 leading-relaxed">
                  Each example below illustrates the structure, formatting, and clarity you can expect. Demonstration samples are clearly labelled.
                </p>
              </div>

              {/* Interactive Filter Controls */}
              <div
                role="tablist"
                aria-label="Filter projects by category"
                className="flex flex-wrap items-center gap-1 p-1 bg-[#EFECE4] border border-[#E0DBD0] rounded-lg self-start lg:self-auto"
              >
                {FILTER_OPTIONS.map((tab) => {
                  const active = activeFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveFilter(tab.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        active
                          ? 'bg-[#141517] text-[#F7F5F0]'
                          : 'text-[#52555C] hover:text-[#141517]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Featured Independent Business Report Highlight */}
            <div className="mb-8 p-6 sm:p-8 rounded-2xl bg-[#EFECE4] border border-[#D8D2C5] flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="max-w-2xl space-y-2">
                <p className="text-xs font-mono text-[#9A7836] uppercase tracking-wider">
                  {BUSINESS_REPORT_CASE_STUDY.classification}
                </p>
                <h3 className="font-serif text-2xl sm:text-[1.75rem] font-medium text-[#0B0C0D]">
                  {BUSINESS_REPORT_CASE_STUDY.reportTitle}
                </h3>
                <p className="text-sm text-[#3E4148] leading-relaxed">
                  A full 7-section demonstration report covering Executive Summary, Background &amp; Scope, Analysis &amp; Findings, Identified Challenges, Practical Recommendations, Limitations &amp; Assumptions, and Conclusion—grounded strictly in the portfolio workflows below.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setReportOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#141517] text-[#F7F5F0] text-sm font-medium hover:bg-[#2A2D32] transition-colors whitespace-nowrap shrink-0 self-start lg:self-center cursor-pointer"
              >
                <FileText className="w-4 h-4 text-[#C9A45C]" aria-hidden="true" />
                <span>Read Full 7-Section Report</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="bg-white border border-[#E0DBD0] rounded-2xl p-5 sm:p-6 flex flex-col justify-between transition-colors hover:border-[#9A7836]/60"
                >
                  <div>
                    <div className="mb-5">
                      <ProjectVisualPreview kind={project.previewKind} interactive={false} />
                    </div>

                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#52555C] mb-2">
                      <span className="font-mono text-[#9A7836]">{project.index}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#141517]">{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.sampleNotice}</span>
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl font-medium text-[#0B0C0D] mb-3">
                      {project.title}
                    </h3>

                    <div className="space-y-3 text-sm text-[#3E4148] leading-relaxed">
                      <p>
                        <span className="font-semibold text-[#141517]">Task: </span>
                        {project.taskOrProblem}
                      </p>
                      <p>
                        <span className="font-semibold text-[#141517]">Approach: </span>
                        {project.whatIDid}
                      </p>
                      <p>
                        <span className="font-semibold text-[#141517]">Deliverable: </span>
                        {project.finalDeliverable}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#ECE7DC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-[#52555C]">
                      <span className="font-medium text-[#141517]">Tools: </span>
                      {project.toolsUsed.join(' · ')}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      {project.id === 'business-pdf-analysis' && (
                        <button
                          type="button"
                          onClick={() => setReportOpen(true)}
                          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#141517] text-[#141517] text-xs font-medium hover:bg-[#141517] hover:text-[#F7F5F0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Full Report</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#EFECE4] text-[#141517] text-xs font-medium hover:bg-[#141517] hover:text-[#F7F5F0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>Inspect Case Study</span>
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* F. My Working Process */}
        <section id="process" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#EFECE4] border-t border-[#E0DBD0]">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-mono text-[#9A7836] tracking-wider uppercase mb-3">
                04. Working Process
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#0B0C0D] tracking-tight">
                A clear, four-step way of working.
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {PROCESS_STEPS.map((step) => (
                <div key={step.index} className="pt-5 border-t border-[#C9C2B2]">
                  <p className="text-xs font-mono text-[#9A7836] mb-3">{step.index}</p>
                  <h3 className="font-serif text-xl font-medium text-[#0B0C0D] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#3E4148] leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* G. Tools & Workflow */}
        <section id="tools" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#F7F5F0] border-t border-[#E0DBD0]">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
              <div>
                <p className="text-xs font-mono text-[#9A7836] tracking-wider uppercase mb-2">
                  05. Tools &amp; Workflow
                </p>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#0B0C0D] tracking-tight">
                  Software used in day-to-day work.
                </h2>
              </div>
              <p className="text-xs text-[#52555C] max-w-md">
                Listed tools reflect everyday working familiarity and do not imply official partnerships or formal certifications.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {TOOLS_WORKFLOW.map((tool) => {
                const Icon = getToolIcon(tool.id);
                return (
                  <div
                    key={tool.id}
                    className="p-5 rounded-xl bg-white border border-[#E0DBD0] flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[11px] font-mono text-[#9A7836]">
                          {tool.category}
                        </span>
                        <Icon className="w-4 h-4 text-[#52555C]" aria-hidden="true" />
                      </div>
                      <h3 className="text-sm font-semibold text-[#141517] mb-1.5">{tool.name}</h3>
                      <p className="text-xs text-[#52555C] leading-relaxed">{tool.usage}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* E. Testimonials Section */}
        <section id="testimonials" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-[#EFECE4] border-t border-[#E0DBD0]">
          <div className="max-w-6xl mx-auto">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-mono text-[#9A7836] tracking-wider uppercase mb-3">
                06. Client Feedback
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#0B0C0D] tracking-tight">
                Testimonials
              </h2>
            </div>

            {PROFILE_CONFIG.testimonials.length === 0 ? (
              <div className="p-8 sm:p-10 rounded-2xl bg-[#F7F5F0] border border-[#D8D2C5] text-center max-w-3xl mx-auto">
                <MessageSquare
                  className="w-5 h-5 text-[#9A7836] mx-auto mb-3"
                  aria-hidden="true"
                />
                <p className="font-serif text-lg sm:text-xl text-[#141517] leading-relaxed">
                  Client testimonials will appear here as I complete more projects and receive feedback.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {PROFILE_CONFIG.testimonials.map((item) => (
                  <blockquote
                    key={item.id}
                    className="p-6 rounded-2xl bg-[#F7F5F0] border border-[#D8D2C5] flex flex-col justify-between"
                  >
                    <p className="font-serif text-base sm:text-lg text-[#141517] leading-relaxed mb-6">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                    <footer className="pt-4 border-t border-[#E0DBD0]">
                      <p className="text-sm font-semibold text-[#141517]">{item.authorName}</p>
                      <p className="text-xs text-[#52555C] mt-0.5">
                        {item.roleOrContext}
                        {item.projectType ? ` · ${item.projectType}` : ''}
                      </p>
                    </footer>
                  </blockquote>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* H. Contact Section */}
        <section id="contact" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-[#0B0C0D] text-[#F7F5F0]">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-7">
                <p className="text-xs font-mono text-[#C9A45C] tracking-wider uppercase mb-4">
                  07. Get in Touch
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-medium text-[#F7F5F0] leading-[1.15] tracking-tight mb-5">
                  Have a task that needs a reliable digital assistant?
                </h2>
                <p className="text-base text-[#B7BAC2] leading-relaxed max-w-xl mb-8">
                  Let&apos;s discuss what you need done. I&apos;ll help you find a practical way to get it completed.
                </p>

                <button
                  type="button"
                  onClick={() => openInquiry()}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#C9A45C] text-[#0B0C0D] text-sm font-semibold hover:bg-[#D8B878] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Let&apos;s Work Together</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <div className="lg:col-span-5 space-y-3.5">
                {/* Gmail / Email Contact */}
                <div className="p-4 sm:p-5 rounded-xl bg-[#141517] border border-[#26282D] flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-[#C9A45C] mb-1">Email (Gmail)</p>
                    <a
                      href={`mailto:${PROFILE_CONFIG.contact.email}`}
                      className="text-sm font-medium text-[#F7F5F0] hover:underline truncate block"
                    >
                      {PROFILE_CONFIG.contact.email}
                    </a>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={`mailto:${PROFILE_CONFIG.contact.email}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#2B2E34] text-xs text-[#D4D6DB] hover:border-[#C9A45C] hover:text-[#F7F5F0] transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Email</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyValue('email', PROFILE_CONFIG.contact.email)}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#2B2E34] text-xs text-[#D4D6DB] hover:border-[#C9A45C] hover:text-[#F7F5F0] transition-colors cursor-pointer"
                    >
                      {copiedContact === 'email' ? (
                        <Check className="w-3.5 h-3.5 text-[#C9A45C]" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{copiedContact === 'email' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>

                {/* Phone Number */}
                <div className="p-4 sm:p-5 rounded-xl bg-[#141517] border border-[#26282D] flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-[#C9A45C] mb-1">Phone</p>
                    <a
                      href={`tel:${PROFILE_CONFIG.contact.phone}`}
                      className="text-sm font-mono font-medium text-[#F7F5F0] hover:underline truncate block"
                    >
                      {PROFILE_CONFIG.contact.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={`tel:${PROFILE_CONFIG.contact.phone}`}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#2B2E34] text-xs text-[#D4D6DB] hover:border-[#C9A45C] hover:text-[#F7F5F0] transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Call</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => handleCopyValue('phone', PROFILE_CONFIG.contact.phone)}
                      aria-label="Copy phone number"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#2B2E34] text-xs text-[#D4D6DB] hover:border-[#C9A45C] hover:text-[#F7F5F0] transition-colors cursor-pointer"
                    >
                      {copiedContact === 'phone' ? (
                        <Check className="w-3.5 h-3.5 text-[#C9A45C]" aria-hidden="true" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{copiedContact === 'phone' ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="p-4 sm:p-5 rounded-xl bg-[#141517] border border-[#26282D] flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-[#C9A45C] mb-1">WhatsApp</p>
                    <p className="text-sm font-mono font-medium text-[#F7F5F0] truncate">
                      {PROFILE_CONFIG.contact.whatsapp}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopyValue('whatsapp', PROFILE_CONFIG.contact.whatsapp)}
                    aria-label="Copy WhatsApp number"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#2B2E34] text-xs text-[#D4D6DB] hover:border-[#C9A45C] hover:text-[#F7F5F0] transition-colors shrink-0 cursor-pointer"
                  >
                    {copiedContact === 'whatsapp' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#C9A45C]" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <MessageSquare className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Copy Number</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Contra Profile Placeholder */}
                <div className="p-5 rounded-xl bg-[#141517] border border-[#26282D] flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-[#C9A45C] mb-1">Contra Profile</p>
                    <p className="text-sm text-[#D4D6DB] truncate">
                      {PROFILE_CONFIG.contact.contraLabel}
                      {!PROFILE_CONFIG.contact.contraConfigured && (
                        <span className="text-xs text-[#8B8E94]"> (Placeholder)</span>
                      )}
                    </p>
                  </div>
                  {PROFILE_CONFIG.contact.contraConfigured ? (
                    <a
                      href={PROFILE_CONFIG.contact.contraUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#2B2E34] text-xs text-[#D4D6DB] hover:border-[#C9A45C] hover:text-[#F7F5F0] transition-colors shrink-0"
                    >
                      <span>Visit</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyValue('contra', PROFILE_CONFIG.contact.contraUrl)
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#2B2E34] text-xs text-[#D4D6DB] hover:border-[#C9A45C] hover:text-[#F7F5F0] transition-colors shrink-0 cursor-pointer"
                    >
                      {copiedContact === 'contra' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#C9A45C]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy URL</span>
                        </>
                      )}
                    </button>
                  )}
                </div>

                {/* LinkedIn Profile Placeholder */}
                <div className="p-5 rounded-xl bg-[#141517] border border-[#26282D] flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-[#C9A45C] mb-1">LinkedIn Profile</p>
                    <p className="text-sm text-[#D4D6DB] truncate">
                      {PROFILE_CONFIG.contact.linkedinLabel}
                      {!PROFILE_CONFIG.contact.linkedinConfigured && (
                        <span className="text-xs text-[#8B8E94]"> (Placeholder)</span>
                      )}
                    </p>
                  </div>
                  {PROFILE_CONFIG.contact.linkedinConfigured ? (
                    <a
                      href={PROFILE_CONFIG.contact.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#2B2E34] text-xs text-[#D4D6DB] hover:border-[#C9A45C] hover:text-[#F7F5F0] transition-colors shrink-0"
                    >
                      <span>Visit</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={() =>
                        handleCopyValue('linkedin', PROFILE_CONFIG.contact.linkedinUrl)
                      }
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#2B2E34] text-xs text-[#D4D6DB] hover:border-[#C9A45C] hover:text-[#F7F5F0] transition-colors shrink-0 cursor-pointer"
                    >
                      {copiedContact === 'linkedin' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#C9A45C]" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy URL</span>
                        </>
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#0B0C0D] text-[#A1A5AE] border-t border-[#1F2126] py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs">
          <div>
            <span className="font-serif text-sm text-[#F7F5F0]">{PROFILE_CONFIG.name}</span>
            <span className="mx-2" aria-hidden="true">
              ·
            </span>
            <span>{PROFILE_CONFIG.title}</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <a href="#about" className="hover:text-[#F7F5F0] transition-colors">
              About
            </a>
            <a href="#services" className="hover:text-[#F7F5F0] transition-colors">
              Services
            </a>
            <a href="#work" className="hover:text-[#F7F5F0] transition-colors">
              Work
            </a>
            <a href="#process" className="hover:text-[#F7F5F0] transition-colors">
              Process
            </a>
            <span>&copy; 2026 {PROFILE_CONFIG.name}</span>
          </div>
        </div>
      </footer>

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onInquire={(topic) => openInquiry(topic)}
        onOpenFullReport={() => setReportOpen(true)}
      />

      <BusinessReportViewer
        isOpen={reportOpen}
        onClose={() => setReportOpen(false)}
        onInquire={(topic) => openInquiry(topic)}
      />

      <InquiryModal
        isOpen={inquiryOpen}
        initialTopic={inquiryTopic}
        onClose={() => setInquiryOpen(false)}
      />
    </div>
  );
}
