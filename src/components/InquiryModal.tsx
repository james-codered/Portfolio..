import { useEffect, useState } from 'react';
import { X, Copy, Check, Mail } from 'lucide-react';
import { PROFILE_CONFIG, SERVICES } from '../data/portfolioData';

interface InquiryModalProps {
  isOpen: boolean;
  initialTopic?: string;
  onClose: () => void;
}

export function InquiryModal({ isOpen, initialTopic = '', onClose }: InquiryModalProps) {
  const [name, setName] = useState('');
  const [serviceType, setServiceType] = useState(initialTopic || SERVICES[0].title);
  const [details, setDetails] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialTopic) {
      setServiceType(initialTopic);
    }
  }, [initialTopic]);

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

  const formattedBrief = [
    `Hello James,`,
    ``,
    `Task Category: ${serviceType}`,
    name.trim() ? `From: ${name.trim()}` : `From: [Your Name]`,
    ``,
    `Task Details:`,
    details.trim() || `[Describe the document, spreadsheet, research, or administrative task you need completed.]`,
  ].join('\n');

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedBrief);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const mailtoHref = `mailto:${PROFILE_CONFIG.contact.email}?subject=${encodeURIComponent(
    `Task Inquiry: ${serviceType}`
  )}&body=${encodeURIComponent(formattedBrief)}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B0C0D]/80 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="inquiry-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-xl max-h-[90vh] overflow-y-auto bg-[#F7F5F0] text-[#141517] rounded-2xl border border-[#E0DBD0] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-[#E0DBD0]">
          <div>
            <p className="text-xs font-mono text-[#9A7836] uppercase tracking-wider">
              Task Brief Builder
            </p>
            <h3 id="inquiry-modal-title" className="font-serif text-xl font-medium text-[#141517]">
              Let&apos;s Work Together
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close inquiry modal"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#D5CFC2] text-[#141517] hover:bg-[#141517] hover:text-[#F7F5F0] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <p className="text-sm text-[#52555C] leading-relaxed">
            Outline what you need done below. You can copy the structured brief to paste into a message on Contra, LinkedIn, or email.
          </p>

          <div className="space-y-4">
            <div>
              <label htmlFor="inquiry-name" className="block text-xs font-medium text-[#141517] mb-1.5">
                Your Name
              </label>
              <input
                id="inquiry-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your name"
                className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#D5CFC2] text-sm text-[#141517] placeholder:text-[#8B8E94] focus:outline-none focus:border-[#141517]"
              />
            </div>

            <div>
              <label htmlFor="inquiry-service" className="block text-xs font-medium text-[#141517] mb-1.5">
                Service or Task Area
              </label>
              <select
                id="inquiry-service"
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#D5CFC2] text-sm text-[#141517] focus:outline-none focus:border-[#141517]"
              >
                {SERVICES.map((service) => (
                  <option key={service.id} value={service.title}>
                    {service.title}
                  </option>
                ))}
                <option value="Practical Workflow Automation">Practical Workflow Automation</option>
                <option value="General Digital Support">General Digital Support</option>
              </select>
            </div>

            <div>
              <label htmlFor="inquiry-details" className="block text-xs font-medium text-[#141517] mb-1.5">
                What would you like completed?
              </label>
              <textarea
                id="inquiry-details"
                rows={4}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Share the files, format, or outcome you are looking for..."
                className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-[#D5CFC2] text-sm text-[#141517] placeholder:text-[#8B8E94] focus:outline-none focus:border-[#141517] resize-y"
              />
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={handleCopyBrief}
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#141517] text-[#F7F5F0] text-sm font-medium hover:bg-[#2A2D32] transition-colors cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-[#C9A45C]" aria-hidden="true" />
                  <span>Brief Copied to Clipboard</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#C9A45C]" aria-hidden="true" />
                  <span>Copy Task Brief</span>
                </>
              )}
            </button>

            {PROFILE_CONFIG.contact.emailConfigured ? (
              <a
                href={mailtoHref}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#141517] text-[#141517] text-sm font-medium hover:bg-[#EFECE4] transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Open Email App</span>
              </a>
            ) : (
              <a
                href="#contact"
                onClick={onClose}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[#D5CFC2] text-[#141517] text-sm font-medium hover:bg-[#EFECE4] transition-colors"
              >
                <span>View Contact Details</span>
              </a>
            )}
          </div>

          <p className="text-xs text-[#52555C] pt-2 border-t border-[#E0DBD0]">
            Direct contact: <span className="font-medium text-[#141517]">{PROFILE_CONFIG.contact.email}</span> · Phone / WhatsApp:{' '}
            <span className="font-mono text-[#141517]">{PROFILE_CONFIG.contact.whatsapp}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
