import { useState } from 'react';
import {
  ArrowRight,
  Check,
  FileSpreadsheet,
  FileText,
  Mail,
  Calculator,
  Search,
  CheckSquare,
  Workflow,
} from 'lucide-react';
import type { ProjectPreviewKind } from '../data/portfolioData';

interface PreviewProps {
  kind: ProjectPreviewKind;
  interactive?: boolean;
}

const SAMPLE_SPREADSHEET_ROWS = [
  {
    id: 'REC-104',
    vendor: 'Northbridge Paper Supply',
    category: 'Office Materials',
    date: '2026-10-04',
    qty: 12,
    unitCost: 24.5,
    status: 'Verified',
  },
  {
    id: 'REC-105',
    vendor: 'Harbor Print & Bindery',
    category: 'Client Reports',
    date: '2026-10-08',
    qty: 4,
    unitCost: 68.0,
    status: 'Verified',
  },
  {
    id: 'REC-106',
    vendor: 'Clearline Cloud Storage',
    category: 'Digital Tools',
    date: '2026-10-11',
    qty: 1,
    unitCost: 19.0,
    status: 'Pending Review',
  },
  {
    id: 'REC-107',
    vendor: 'Alder Desk Hardware',
    category: 'Equipment',
    date: '2026-10-14',
    qty: 3,
    unitCost: 42.0,
    status: 'Verified',
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Order Trigger',
    tool: 'Form / Webhook',
    detail: 'Receives customer item selection, unit quantities, and contact email.',
    payload: 'item_qty: 3 · unit_price: $45.00 · customer: order@example.com',
  },
  {
    step: '02',
    title: 'Calculate Totals',
    tool: 'n8n Function Step',
    detail: 'Computes line subtotals, applies delivery fee if applicable, and formats currency.',
    payload: 'subtotal: $135.00 · handling: $10.00 · total: $145.00',
  },
  {
    step: '03',
    title: 'Record in Sheets',
    tool: 'Google Sheets Append',
    detail: 'Writes a structured row with timestamp, order ID, items, and calculated total.',
    payload: 'Sheet: Orders_Log · Row Appended · Status: Logged',
  },
  {
    step: '04',
    title: 'Email Notification',
    tool: 'SMTP / Email Node',
    detail: 'Dispatches a clean summary notification containing the order reference and total.',
    payload: 'To: operations@example.com · Subject: Order #1042 Recorded ($145.00)',
  },
];

export function ProjectVisualPreview({ kind, interactive = false }: PreviewProps) {
  const [sortAsc, setSortAsc] = useState(true);
  const [activeWorkflowIdx, setActiveWorkflowIdx] = useState(0);

  if (kind === 'pdf-report') {
    return (
      <div className="bg-[#FAF9F6] border border-[#E0DBD0] rounded-lg p-5 text-[#141517] h-full flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-[#E0DBD0] pb-3 mb-4">
            <div className="flex items-center gap-2 text-xs font-mono text-[#52555C]">
              <FileText className="w-3.5 h-3.5 text-[#9A7836]" aria-hidden="true" />
              <span>BUSINESS_REVIEW_REPORT.PDF</span>
            </div>
            <span className="text-[11px] font-mono text-[#52555C]">PAGE 01 / 06</span>
          </div>
          <p className="text-[11px] tracking-wider uppercase text-[#9A7836] font-medium mb-1">
            Structured Review Summary
          </p>
          <h4 className="font-serif text-lg font-medium text-[#141517] mb-3">
            Supplied Business Document Analysis
          </h4>
          <div className="space-y-2.5 text-xs text-[#373A40] leading-relaxed">
            <div className="p-2.5 bg-[#F1EFE9] rounded border border-[#E5E0D5]">
              <p className="font-semibold text-[#141517] mb-0.5">1. Core Findings Overview</p>
              <p className="text-[#52555C]">
                Key operational sections extracted from source PDF and grouped into clear priority areas.
              </p>
            </div>
            <div className="p-2.5 bg-[#F1EFE9] rounded border border-[#E5E0D5]">
              <p className="font-semibold text-[#141517] mb-0.5">2. Documented Observations</p>
              <p className="text-[#52555C]">
                Cross-checked against original pages for factual consistency and clear executive reading.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-4 pt-3 border-t border-[#E0DBD0] flex items-center justify-between text-[11px] text-[#52555C]">
          <span>Format: Executive Review</span>
          <span>Verified against source PDF</span>
        </div>
      </div>
    );
  }

  if (kind === 'spreadsheet') {
    const rows = [...SAMPLE_SPREADSHEET_ROWS].sort((a, b) =>
      sortAsc ? a.qty * a.unitCost - b.qty * b.unitCost : b.qty * b.unitCost - a.qty * a.unitCost
    );

    return (
      <div className="bg-[#FAF9F6] border border-[#E0DBD0] rounded-lg p-4 text-[#141517] h-full flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-[#E0DBD0] pb-2.5 mb-3">
            <div className="flex items-center gap-2 text-xs font-mono text-[#52555C]">
              <FileSpreadsheet className="w-3.5 h-3.5 text-[#9A7836]" aria-hidden="true" />
              <span>OPERATIONS_LEDGER_SAMPLE.XLSX</span>
            </div>
            {interactive ? (
              <button
                type="button"
                onClick={() => setSortAsc((prev) => !prev)}
                className="text-[11px] font-medium text-[#141517] underline underline-offset-4 hover:text-[#9A7836] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Sort Total ({sortAsc ? 'Low–High' : 'High–Low'})
              </button>
            ) : (
              <span className="text-[11px] font-mono text-[#9A7836]">DEMO SAMPLE</span>
            )}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[11px]">
              <thead>
                <tr className="border-b border-[#D5CFC2] text-[#52555C] font-medium">
                  <th className="py-1.5 pr-2">ID</th>
                  <th className="py-1.5 pr-2">Vendor</th>
                  <th className="py-1.5 pr-2 text-right">Qty</th>
                  <th className="py-1.5 text-right">Total</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECE7DC] font-mono tabular-nums">
                {rows.map((row) => (
                  <tr key={row.id} className="hover:bg-[#F1EFE9] transition-colors">
                    <td className="py-2 pr-2 text-[#52555C]">{row.id}</td>
                    <td className="py-2 pr-2 font-sans text-[#141517] truncate max-w-[130px]">
                      {row.vendor}
                    </td>
                    <td className="py-2 pr-2 text-right text-[#52555C]">{row.qty}</td>
                    <td className="py-2 text-right font-medium text-[#141517]">
                      ${(row.qty * row.unitCost).toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="mt-3 pt-2.5 border-t border-[#E0DBD0] flex items-center justify-between text-[11px] font-mono tabular-nums text-[#52555C]">
          <span>4 Standardized Records</span>
          <span className="text-[#141517] font-medium">
            Sum: $
            {SAMPLE_SPREADSHEET_ROWS.reduce((acc, r) => acc + r.qty * r.unitCost, 0).toFixed(2)}
          </span>
        </div>
      </div>
    );
  }

  if (kind === 'formatted-doc') {
    return (
      <div className="bg-[#FAF9F6] border border-[#E0DBD0] rounded-lg p-5 text-[#141517] h-full flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-[#E0DBD0] pb-3 mb-4">
            <span className="text-xs font-mono text-[#52555C]">STANDARD_OPERATING_GUIDE.DOCX</span>
            <span className="text-[11px] font-mono text-[#9A7836]">DEMO SAMPLE</span>
          </div>
          <div className="space-y-3">
            <div>
              <p className="text-[10px] font-mono text-[#9A7836] mb-0.5">SECTION 01</p>
              <h4 className="font-serif text-base font-medium text-[#141517]">
                Client Intake & File Naming Standards
              </h4>
              <p className="text-xs text-[#52555C] leading-relaxed mt-1">
                Consistent folder hierarchy, clear version naming, and standardized document margins for shared team files.
              </p>
            </div>
            <div className="border-t border-[#ECE7DC] pt-2.5">
              <p className="text-[10px] font-mono text-[#9A7836] mb-0.5">SECTION 02</p>
              <h5 className="text-xs font-semibold text-[#141517]">
                Typography & Spacing Checklist
              </h5>
              <ul className="mt-1.5 space-y-1 text-[11px] text-[#52555C]">
                <li className="flex items-center gap-2">
                  <Check className="w-3 h-3 text-[#9A7836] shrink-0" aria-hidden="true" />
                  <span>Unified H1–H3 heading hierarchy</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="w-3 h-3 text-[#9A7836] shrink-0" aria-hidden="true" />
                  <span>Balanced 1.5 line spacing & clean margins</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-4 pt-3 border-t border-[#E0DBD0] flex items-center justify-between text-[11px] text-[#52555C]">
          <span>Formatted for Print & PDF</span>
          <span>Clean Typographic Grid</span>
        </div>
      </div>
    );
  }

  if (kind === 'research-brief') {
    return (
      <div className="bg-[#FAF9F6] border border-[#E0DBD0] rounded-lg p-5 text-[#141517] h-full flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-[#E0DBD0] pb-3 mb-4">
            <div className="flex items-center gap-2 text-xs font-mono text-[#52555C]">
              <Search className="w-3.5 h-3.5 text-[#9A7836]" aria-hidden="true" />
              <span>TOPIC_RESEARCH_BRIEF</span>
            </div>
            <span className="text-[11px] font-mono text-[#9A7836]">DEMO SAMPLE</span>
          </div>
          <h4 className="font-serif text-base font-medium text-[#141517] mb-2">
            Digital Documentation Tooling Comparison
          </h4>
          <p className="text-xs text-[#52555C] leading-relaxed mb-3">
            Concise summary comparing collaborative editing, export reliability, and spreadsheet integration across common office tools.
          </p>
          <div className="space-y-1.5 text-[11px] border-t border-[#ECE7DC] pt-2.5">
            <div className="flex items-center justify-between py-1">
              <span className="font-medium text-[#141517]">Key Finding A</span>
              <span className="text-[#52555C]">Shared revision workflows</span>
            </div>
            <div className="flex items-center justify-between py-1 border-t border-[#ECE7DC]">
              <span className="font-medium text-[#141517]">Key Finding B</span>
              <span className="text-[#52555C]">Cross-format PDF export accuracy</span>
            </div>
            <div className="flex items-center justify-between py-1 border-t border-[#ECE7DC]">
              <span className="font-medium text-[#141517]">Reference Sources</span>
              <span className="text-[#9A7836]">Verified vendor documentation</span>
            </div>
          </div>
        </div>
        <div className="mt-4 pt-3 border-t border-[#E0DBD0] flex items-center justify-between text-[11px] text-[#52555C]">
          <span>Brief Structure: Summary + Sources</span>
          <span>Scannable Layout</span>
        </div>
      </div>
    );
  }

  if (kind === 'admin-tracker') {
    const tasks = [
      { task: 'Organize weekly client folder & PDFs', day: 'Monday', state: 'Completed' },
      { task: 'Update vendor contact & invoice log', day: 'Wednesday', state: 'In Progress' },
      { task: 'Prepare Friday summary checklist', day: 'Friday', state: 'Scheduled' },
    ];
    return (
      <div className="bg-[#FAF9F6] border border-[#E0DBD0] rounded-lg p-5 text-[#141517] h-full flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between border-b border-[#E0DBD0] pb-3 mb-4">
            <div className="flex items-center gap-2 text-xs font-mono text-[#52555C]">
              <CheckSquare className="w-3.5 h-3.5 text-[#9A7836]" aria-hidden="true" />
              <span>WEEKLY_ADMIN_TRACKER</span>
            </div>
            <span className="text-[11px] font-mono text-[#9A7836]">DEMO SAMPLE</span>
          </div>
          <div className="divide-y divide-[#ECE7DC]">
            {tasks.map((item) => (
              <div key={item.task} className="py-2.5 flex items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-medium text-[#141517]">{item.task}</p>
                  <p className="text-[11px] text-[#52555C] mt-0.5">{item.day} Window</p>
                </div>
                <span className="text-[11px] font-mono text-[#9A7836] whitespace-nowrap shrink-0">
                  {item.state}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-4 pt-3 border-t border-[#E0DBD0] flex items-center justify-between text-[11px] text-[#52555C]">
          <span>Recurring Schedule Format</span>
          <span>Clear Ownership & Status</span>
        </div>
      </div>
    );
  }

  // workflow-automation
  const activeStep = WORKFLOW_STEPS[activeWorkflowIdx];
  return (
    <div className="bg-[#141517] border border-[#2B2E34] rounded-lg p-5 text-[#F7F5F0] h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between border-b border-[#2B2E34] pb-3 mb-4">
          <div className="flex items-center gap-2 text-xs font-mono text-[#C9A45C]">
            <Workflow className="w-3.5 h-3.5" aria-hidden="true" />
            <span>ORDER_PROCESSING_FLOW</span>
          </div>
          <span className="text-[11px] font-mono text-[#A1A5AE]">n8n · SHEETS · EMAIL</span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {WORKFLOW_STEPS.map((node, idx) => {
            const Icon =
              idx === 0
                ? FileText
                : idx === 1
                ? Calculator
                : idx === 2
                ? FileSpreadsheet
                : Mail;
            const isSelected = interactive && activeWorkflowIdx === idx;
            return (
              <button
                key={node.step}
                type="button"
                onClick={() => interactive && setActiveWorkflowIdx(idx)}
                disabled={!interactive}
                className={`text-left p-2.5 rounded border transition-colors ${
                  isSelected
                    ? 'bg-[#1F2227] border-[#C9A45C]'
                    : 'bg-[#1B1D21] border-[#2B2E34]'
                } ${interactive ? 'cursor-pointer hover:border-[#C9A45C]/70' : 'cursor-default'}`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-mono text-[#C9A45C]">STEP {node.step}</span>
                  <Icon className="w-3.5 h-3.5 text-[#A1A5AE]" aria-hidden="true" />
                </div>
                <p className="text-xs font-medium text-[#F7F5F0]">{node.title}</p>
                <p className="text-[11px] text-[#A1A5AE] mt-0.5 truncate">{node.tool}</p>
              </button>
            );
          })}
        </div>

        {interactive && (
          <div className="mt-3 p-3 rounded bg-[#0B0C0D] border border-[#2B2E34] text-xs">
            <div className="flex items-center gap-1.5 text-[#C9A45C] font-mono text-[11px] mb-1">
              <span>Inspecting Step {activeStep.step}</span>
              <ArrowRight className="w-3 h-3" aria-hidden="true" />
              <span>{activeStep.title}</span>
            </div>
            <p className="text-[#D4D6DB] leading-relaxed mb-1.5">{activeStep.detail}</p>
            <p className="font-mono text-[11px] text-[#A1A5AE] break-all">{activeStep.payload}</p>
          </div>
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-[#2B2E34] flex items-center justify-between text-[11px] text-[#A1A5AE]">
        <span>Practical Order Automation</span>
        <span>{interactive ? 'Click any node to inspect' : '4 Connected Steps'}</span>
      </div>
    </div>
  );
}
