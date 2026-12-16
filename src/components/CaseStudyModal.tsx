import { useEffect } from 'react';
import { X, ArrowUpRight, FileText } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';
import { ProjectVisualPreview } from './ProjectPreviews';

interface CaseStudyModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onInquire: (projectTitle: string) => void;
  onOpenFullReport?: () => void;
}

export function CaseStudyModal({
  project,
  onClose,
  onInquire,
  onOpenFullReport,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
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
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B0C0D]/80 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#F7F5F0] text-[#141517] rounded-2xl border border-[#E0DBD0] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#F7F5F0]/95 backdrop-blur-xs border-b border-[#E0DBD0]">
          <div className="flex items-center gap-2 text-xs text-[#52555C] min-w-0">
            <span className="font-mono text-[#9A7836] shrink-0">{project.index}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{project.category}</span>
            <span aria-hidden="true" className="hidden sm:inline">·</span>
            <span className="hidden sm:inline text-[#52555C]">{project.sampleNotice}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#D5CFC2] text-[#141517] hover:bg-[#141517] hover:text-[#F7F5F0] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-8">
          <div>
            <p className="text-xs text-[#9A7836] font-medium mb-2 sm:hidden">
              {project.sampleNotice}
            </p>
            <h3
              id="case-study-title"
              className="font-serif text-2xl sm:text-3xl font-medium text-[#141517] tracking-tight"
            >
              {project.title}
            </h3>
          </div>

          <div className="bg-[#EFECE4] p-4 sm:p-6 rounded-xl border border-[#E0DBD0]">
            <ProjectVisualPreview kind={project.previewKind} interactive={true} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="space-y-2">
              <h4 className="text-xs font-mono tracking-wide uppercase text-[#9A7836]">
                The Task or Problem
              </h4>
              <p className="text-sm sm:text-[15px] text-[#373A40] leading-relaxed">
                {project.taskOrProblem}
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-mono tracking-wide uppercase text-[#9A7836]">
                What I Did
              </h4>
              <p className="text-sm sm:text-[15px] text-[#373A40] leading-relaxed">
                {project.whatIDid}
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-mono tracking-wide uppercase text-[#9A7836]">
                Tools Used
              </h4>
              <p className="text-sm sm:text-[15px] text-[#141517] font-medium leading-relaxed">
                {project.toolsUsed.join(' · ')}
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-mono tracking-wide uppercase text-[#9A7836]">
                The Final Deliverable
              </h4>
              <p className="text-sm sm:text-[15px] text-[#373A40] leading-relaxed">
                {project.finalDeliverable}
              </p>
            </div>
          </div>

          <div className="pt-6 border-t border-[#E0DBD0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-[#52555C]">
              Need similar structure or careful review for your own files?
            </p>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              {project.id === 'business-pdf-analysis' && onOpenFullReport && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenFullReport();
                  }}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#141517] text-[#141517] text-sm font-medium hover:bg-[#EFECE4] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-[#9A7836]" aria-hidden="true" />
                  <span>Read Full 7-Section Report</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onInquire(project.title);
                }}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#141517] text-[#F7F5F0] text-sm font-medium hover:bg-[#2A2D32] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Discuss a Similar Task</span>
                <ArrowUpRight className="w-4 h-4 text-[#C9A45C]" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
