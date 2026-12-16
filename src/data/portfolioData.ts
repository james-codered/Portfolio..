export interface TestimonialItem {
  id: string;
  quote: string;
  authorName: string;
  roleOrContext: string;
  projectType?: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export type ProjectFilterGroup = 'all' | 'documents' | 'data' | 'research' | 'automation';

export type ProjectPreviewKind =
  | 'pdf-report'
  | 'spreadsheet'
  | 'formatted-doc'
  | 'research-brief'
  | 'admin-tracker'
  | 'workflow-automation';

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  filterGroup: Exclude<ProjectFilterGroup, 'all'>;
  sampleNotice: string;
  taskOrProblem: string;
  whatIDid: string;
  toolsUsed: string[];
  finalDeliverable: string;
  previewKind: ProjectPreviewKind;
  summaryPoints: string[];
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
}

export interface ToolItem {
  id: string;
  name: string;
  category: string;
  usage: string;
}

/**
 * ============================================================================
 * EASY-TO-EDIT PERSONAL CONFIGURATION
 * Update your portrait image path, email, external links, and client
 * testimonials below. Leave portraitImage empty to display the editorial
 * monogram frame until your photo is ready.
 * ============================================================================
 */
export const PROFILE_CONFIG = {
  name: 'James Samuel',
  monogram: 'JS',
  title: 'AI-Powered Digital Assistant',
  headline: 'Reliable Digital Support. Thoughtful Work. Professional Results.',
  shortIntro:
    'I help individuals and businesses handle everyday digital tasks, from document preparation and online research to PDF analysis, spreadsheet organization and administrative support. I use modern AI tools to work efficiently while personally reviewing the final output for accuracy, clarity and quality.',
  /**
   * To add your own portrait photo:
   * 1. Place your image file inside `/public/images/james-portrait.jpg`
   * 2. Set portraitImage to `'/images/james-portrait.jpg'`
   */
  portraitImage: '',
  portraitAlt: 'James Samuel — AI-Powered Digital Assistant',
  contact: {
    email: 'your-email@example.com',
    emailConfigured: false,
    contraUrl: 'https://contra.com/your-profile',
    contraLabel: 'contra.com/your-profile',
    contraConfigured: false,
    linkedinUrl: 'https://www.linkedin.com/in/your-profile',
    linkedinLabel: 'linkedin.com/in/your-profile',
    linkedinConfigured: false,
  },
  /**
   * Add verified client testimonials here once feedback is received.
   * Example entry:
   * {
   *   id: 'testimonial-1',
   *   quote: 'Verified feedback text here.',
   *   authorName: 'Client Name',
   *   roleOrContext: 'Client Role or Business Type',
   *   projectType: 'Document Formatting & PDF Summary',
   * }
   */
  testimonials: [] as TestimonialItem[],
};

export const HERO_PILLARS = [
  {
    label: 'Human-Reviewed Output',
    detail: 'AI speed paired with careful manual verification',
  },
  {
    label: 'Structured Deliverables',
    detail: 'Cleanly formatted documents, sheets, and briefs',
  },
  {
    label: 'Practical Support',
    detail: 'Focused on everyday operational and admin tasks',
  },
  {
    label: 'Clear Communication',
    detail: 'Straightforward updates and dependable follow-through',
  },
];

export const ABOUT_CONTENT = {
  lead: 'Practical digital assistance built around accuracy, structure, and personal accountability.',
  paragraphs: [
    'Many individuals, founders, and small teams lose hours every week to routine but necessary digital work — sorting through dense PDFs, cleaning up unorganized spreadsheets, drafting clear documents, or tracking everyday administrative tasks.',
    'I step in to handle those tasks carefully. I use modern AI tools where they genuinely speed up research, synthesis, and first drafts, and then I personally review, verify, and format the final material so it is accurate, readable, and ready to use.',
    'Whether you need a single document organized cleanly, a structured spreadsheet built from scattered notes, or ongoing practical support, I focus on clear communication, consistent formatting, and reliable completion.',
  ],
  principles: [
    {
      title: 'Careful Human Review',
      detail: 'Every draft, extracted figure, and formatted layout is checked manually before delivery.',
    },
    {
      title: 'Honest Scope & Clarity',
      detail: 'If requirements are unclear, I clarify expectations upfront rather than guessing.',
    },
    {
      title: 'Ready for Everyday Tasks',
      detail: 'No project is too small when it removes friction from your workday.',
    },
  ],
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'document-creation',
    index: '01',
    title: 'Document Creation & Editing',
    description:
      'Turning rough notes, raw drafts, or disorganized files into clean, readable documents with consistent headings, spacing, and clear structure.',
    highlights: [
      'Professional document formatting',
      'Editing and proofreading',
      'Reports and structured documents',
      'PDF-to-document organization',
    ],
    image: '/src/assets/images/service_document_editing_1797423421636.jpg',
    imageAlt: 'Printed executive report sheets beside a matte black fountain pen and brass ruler on a charcoal desk',
  },
  {
    id: 'internet-research',
    index: '02',
    title: 'Internet Research',
    description:
      'Methodical online information gathering organized into concise, source-linked summaries that save you hours of manual browsing.',
    highlights: [
      'Information gathering',
      'Online research',
      'Competitor and topic research',
      'Organized research summaries',
    ],
    image: '/src/assets/images/service_online_research_1797423423654.jpg',
    imageAlt: 'Organized research desk with structured index cards, linen notebook, and warm brass desk lamp',
  },
  {
    id: 'pdf-analysis',
    index: '03',
    title: 'PDF Analysis & Reports',
    description:
      'Reviewing long or complex PDF documents to extract key points, surface important details, and organize findings into an actionable report.',
    highlights: [
      'Extracting important information',
      'Summarizing long documents',
      'Analyzing reports',
      'Turning complex information into clear findings',
    ],
    image: '/src/assets/images/service_pdf_analysis_1797423424090.jpg',
    imageAlt: 'Bound cream executive summary dossier on a dark charcoal matte desk with brass clip',
  },
  {
    id: 'data-spreadsheets',
    index: '04',
    title: 'Data Entry & Spreadsheet Organization',
    description:
      'Cleaning messy spreadsheets, standardizing column formats, entering records accurately, and structuring tables so information is easy to scan.',
    highlights: [
      'Data entry',
      'Spreadsheet cleanup',
      'Organizing records',
      'Tables and structured information',
    ],
    image: '/src/assets/images/service_spreadsheet_data_1797423424462.jpg',
    imageAlt: 'Matte dark laptop displaying a clean structured table beside a cream leather folio and brass pen',
  },
  {
    id: 'ai-writing',
    index: '05',
    title: 'AI-Assisted Writing',
    description:
      'Drafting clear, natural emails, short articles, and practical descriptions — using AI for structure and personally editing every line for tone and clarity.',
    highlights: [
      'Drafting and improving content',
      'Emails and professional messages',
      'Descriptions and short articles',
      'Editing AI-assisted drafts for quality',
    ],
    image: '/src/assets/images/service_ai_writing_1797423423480.jpg',
    imageAlt: 'Minimalist dark keyboard next to an open cream notebook with handwritten structured outline',
  },
  {
    id: 'admin-support',
    index: '06',
    title: 'Administrative & Virtual Assistant Support',
    description:
      'Dependable day-to-day digital organization, schedule tracking, file structuring, and practical administrative coordination.',
    highlights: [
      'Online administrative tasks',
      'Document organization',
      'Information management',
      'Everyday digital assistance',
    ],
    image: '/src/assets/images/service_admin_support_1797423425254.jpg',
    imageAlt: 'Organized charcoal desk with matte black tray, cream archival folders, and open weekly planner',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'business-pdf-analysis',
    index: '01',
    title: 'Business PDF Analysis & Professional Report',
    category: 'PDF Analysis & Reports',
    filterGroup: 'documents',
    sampleNotice: 'Structured Review Format · Redacted Example Layout',
    taskOrProblem:
      'Long supplied business documents often contain valuable operational details buried across dense, inconsistently structured pages that are difficult to review quickly.',
    whatIDid:
      'Reviewed the supplied business PDF end-to-end, extracted core operational points, grouped observations into logical themes, verified accuracy against the source pages, and formatted a clean executive review document.',
    toolsUsed: ['PDF tools', 'Claude', 'Google Docs'],
    finalDeliverable:
      'A multi-section Business Review Report featuring an executive overview, categorized key findings, priority observations, and clear next-step notes.',
    previewKind: 'pdf-report',
    summaryPoints: [
      'Extracted key points from multi-page source PDF',
      'Grouped findings by operational area and priority',
      'Formatted into a scannable review report',
    ],
  },
  {
    id: 'spreadsheet-data-organization',
    index: '02',
    title: 'Spreadsheet & Data Organization',
    category: 'Data Entry & Spreadsheets',
    filterGroup: 'data',
    sampleNotice: 'Demonstration Sample',
    taskOrProblem:
      'Unformatted vendor and inventory records with inconsistent date styles, mixed casing, duplicate notes, and missing unit totals make everyday tracking error-prone.',
    whatIDid:
      'Standardized column headers, normalized date and currency formatting, separated status flags from notes, added formula-driven line totals, and applied clean visual hierarchy for readability.',
    toolsUsed: ['Google Sheets', 'Microsoft Office-compatible spreadsheets'],
    finalDeliverable:
      'An organized, filter-ready operations spreadsheet with consistent columns, tabular number alignment, and clear category statuses.',
    previewKind: 'spreadsheet',
    summaryPoints: [
      'Standardized column structure and date formats',
      'Added formula-based totals and status labels',
      'Cleaned readability for quick daily reference',
    ],
  },
  {
    id: 'document-creation-formatting',
    index: '03',
    title: 'Document Creation & Formatting',
    category: 'Document Creation & Editing',
    filterGroup: 'documents',
    sampleNotice: 'Demonstration Sample',
    taskOrProblem:
      'Draft operational guides written across plain notes and emails lack visual consistency, clear section breaks, and readable typography when shared with team members.',
    whatIDid:
      'Reorganized raw text into numbered sections, established consistent heading levels, refined spacing and bullet hierarchy, proofread wording for clarity, and prepared an export-ready document.',
    toolsUsed: ['Google Docs', 'Microsoft Office-compatible documents', 'ChatGPT'],
    finalDeliverable:
      'A clean, professionally formatted onboarding and process guide with consistent margins, section numbering, and clear scannable callouts.',
    previewKind: 'formatted-doc',
    summaryPoints: [
      'Consistent heading hierarchy and section numbering',
      'Proofread prose for concise, plain-English clarity',
      'Ready for PDF export or shared Google Docs use',
    ],
  },
  {
    id: 'research-information-gathering',
    index: '04',
    title: 'Research & Information Gathering',
    category: 'Internet Research',
    filterGroup: 'research',
    sampleNotice: 'Demonstration Sample',
    taskOrProblem:
      'Evaluating tools or comparing service options online often results in dozens of open browser tabs with no clear side-by-side summary.',
    whatIDid:
      'Gathered information across primary documentation pages, compared practical capabilities and limitations, organized findings under consistent criteria, and compiled direct source references.',
    toolsUsed: ['Online research', 'Claude', 'Google Docs'],
    finalDeliverable:
      'A concise Research Brief containing a high-level summary, structured comparison notes, practical takeaways, and verified reference links.',
    previewKind: 'research-brief',
    summaryPoints: [
      'Structured comparison around practical criteria',
      'Concise takeaway summary at the top',
      'Organized list of direct reference sources',
    ],
  },
  {
    id: 'administrative-support-tracker',
    index: '05',
    title: 'Administrative Support & Task Tracking',
    category: 'Administrative Support',
    filterGroup: 'data',
    sampleNotice: 'Demonstration Sample',
    taskOrProblem:
      'Recurring weekly tasks, document deadlines, and follow-ups scattered across chat messages and inbox threads easily slip through the cracks.',
    whatIDid:
      'Built a clean weekly administrative tracker categorizing recurring tasks, target completion days, priority levels, document locations, and review checkpoints.',
    toolsUsed: ['Google Sheets', 'Google Docs'],
    finalDeliverable:
      'A structured Weekly Administrative Record & Task Schedule designed for calm, predictable weekly execution.',
    previewKind: 'admin-tracker',
    summaryPoints: [
      'Centralized task queue with clear priority tiers',
      'Scheduled weekly review windows and statuses',
      'Clean archival notes for completed items',
    ],
  },
  {
    id: 'practical-workflow-automation',
    index: '06',
    title: 'Practical Order-to-Sheets Workflow Automation',
    category: 'Practical Workflow Automation',
    filterGroup: 'automation',
    sampleNotice: 'Practical Automation Project · Operational Workflow',
    taskOrProblem:
      'Manually copying incoming order details, calculating line-item totals, updating a tracking spreadsheet, and writing confirmation emails takes repetitive effort and risks transcription mistakes.',
    whatIDid:
      'Built a focused automation workflow in n8n that receives incoming order data, calculates item subtotals and final order totals, logs the structured record into Google Sheets, and dispatches a clear confirmation email notification.',
    toolsUsed: ['n8n', 'Google Sheets', 'Email notification workflow'],
    finalDeliverable:
      'A reliable four-step automated workflow handling order calculation, spreadsheet logging, and email confirmation without manual re-entry.',
    previewKind: 'workflow-automation',
    summaryPoints: [
      'Receives structured order submission automatically',
      'Calculates line totals and logs rows in Google Sheets',
      'Sends immediate email notification upon completion',
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '01',
    title: 'Understand',
    description:
      'I clarify the task, review any files or references you provide, and confirm the expected format and result before starting.',
  },
  {
    index: '02',
    title: 'Organize',
    description:
      'I identify the most practical approach, structure the information logically, and choose the right tools for the job.',
  },
  {
    index: '03',
    title: 'Execute',
    description:
      'I complete the work using AI-assisted methods where helpful, followed by careful manual review for accuracy and consistency.',
  },
  {
    index: '04',
    title: 'Deliver',
    description:
      'I provide clean, ready-to-use files on schedule and make reasonable adjustments where needed until everything fits.',
  },
];

export const TOOLS_WORKFLOW: ToolItem[] = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    category: 'AI Assistance',
    usage: 'Structured brainstorming, first-draft outlining, and editorial refinement.',
  },
  {
    id: 'claude',
    name: 'Claude',
    category: 'AI Assistance',
    usage: 'Long-document synthesis, careful text review, and analytical summaries.',
  },
  {
    id: 'google-docs',
    name: 'Google Docs',
    category: 'Documents',
    usage: 'Clean formatting, structured reports, collaborative editing, and briefs.',
  },
  {
    id: 'google-sheets',
    name: 'Google Sheets',
    category: 'Spreadsheets',
    usage: 'Data cleanup, structured tables, formula calculations, and trackers.',
  },
  {
    id: 'office-docs',
    name: 'Microsoft Office-Compatible Documents',
    category: 'Documents & Tables',
    usage: 'DOCX and XLSX preparation for standard business environments.',
  },
  {
    id: 'pdf-tools',
    name: 'PDF Tools',
    category: 'Document Processing',
    usage: 'Extracting text, organizing sections, reviewing reports, and clean exports.',
  },
  {
    id: 'n8n',
    name: 'n8n',
    category: 'Workflow Automation',
    usage: 'Connecting practical tasks such as order calculations, Sheets logging, and emails.',
  },
];
