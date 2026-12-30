export const STAGE_STATUSES = {
  completed: { label: 'Completed', tone: 'success' },
  in_progress: { label: 'In Progress', tone: 'primary' },
  awaiting_approval: { label: 'Awaiting Approval', tone: 'warning' },
  pending: { label: 'Pending', tone: 'neutral' },
  skipped: { label: 'Not Required', tone: 'neutral' },
};

export const PLANNING_STAGES = [
  {
    id: 'stage-1',
    number: 1,
    slug: 'request-intake',
    name: 'Request Intake & Classification',
    shortName: 'Request Intake',
    objective:
      'Capture the natural-language project request and classify the work type, project state, and codebase availability.',
    output: 'Request Classification Report',
    plannedStep: 'Step 2',
    deliverables: [
      'Natural-language request summary',
      'Request type classification',
      'New vs. existing project detection',
      'Codebase availability check',
    ],
  },
  {
    id: 'stage-2',
    number: 2,
    slug: 'problem-understanding',
    name: 'Initial Problem Understanding',
    shortName: 'Problem Understanding',
    objective:
      'Separate confirmed facts from AI-generated assumptions and missing information so everyone shares the same starting view.',
    output: 'Initial Problem Understanding Document',
    plannedStep: 'Step 3',
    deliverables: [
      'Product description & business objective',
      'Target audience & initial user roles',
      'Confirmed info vs. assumptions',
      'Missing information & unknowns',
    ],
  },
  {
    id: 'stage-3',
    number: 3,
    slug: 'stakeholder-identification',
    name: 'Stakeholder Identification',
    shortName: 'Stakeholders',
    objective:
      'Identify the essential and optional roles needed for this project without forcing unnecessary stakeholders.',
    output: 'Stakeholder Register',
    plannedStep: 'Step 4',
    deliverables: [
      'Role relevance & involvement level',
      'Responsibilities & required inputs',
      'Essential / Optional / Not Required tags',
      'Identified representatives',
    ],
  },
  {
    id: 'stage-4',
    number: 4,
    slug: 'discovery-questionnaires',
    name: 'Discovery Questionnaires',
    shortName: 'Discovery',
    objective:
      'Generate targeted questions per stakeholder with conditional follow-ups to close knowledge gaps before writing specs.',
    output: 'Discovery Report',
    plannedStep: 'Step 5',
    deliverables: [
      'Stakeholder-specific questions',
      'Conditional follow-up logic',
      'Answer status tracking',
      'Conflict & clarification flags',
    ],
  },
  {
    id: 'stage-5',
    number: 5,
    slug: 'requirements-analysis',
    name: 'Requirements Analysis',
    shortName: 'Requirements',
    objective:
      'Convert approved discovery answers into traceable BRD, PRD, SRS, user stories, and acceptance criteria where relevant.',
    output: 'Requirements Documentation',
    plannedStep: 'Step 6',
    deliverables: [
      'BRD / PRD / SRS (when relevant)',
      'Functional & non-functional requirements',
      'User stories & acceptance criteria',
      'Data requirements & traceability',
    ],
  },
  {
    id: 'stage-6',
    number: 6,
    slug: 'scope-definition',
    name: 'Scope Definition',
    shortName: 'Scope & Releases',
    objective:
      'Define what is in scope, out of scope, and future scope, and organize delivery into MVP and subsequent releases.',
    output: 'Scope Definition & Release Plan',
    plannedStep: 'Step 7',
    deliverables: [
      'In scope / Out of scope / Future scope',
      'Dependencies, constraints & assumptions',
      'MVP & Release 2 / Release 3 breakdown',
      'Scope change detection alerts',
    ],
  },
  {
    id: 'stage-7',
    number: 7,
    slug: 'technical-discovery',
    name: 'Solution & Technical Discovery',
    shortName: 'Technical Design',
    objective:
      'Evaluate architecture, stack, database, API, security, infrastructure, and AI/ML requirements while respecting existing constraints.',
    output: 'Technical Design Document',
    plannedStep: 'Step 8',
    deliverables: [
      'Technical Design Document',
      'Architecture diagrams',
      'Technical Decision Records (TDRs)',
      'Recommended stack & constraints',
    ],
  },
  {
    id: 'stage-8',
    number: 8,
    slug: 'ux-functional-design',
    name: 'UX & Functional Design',
    shortName: 'UX & Design',
    objective:
      'Map user journeys, flows, screens, wireframes, error/empty states, responsiveness, and accessibility aligned with approved scope.',
    output: 'UX & Functional Design Documentation',
    plannedStep: 'Step 9',
    deliverables: [
      'User personas, journeys & flows',
      'Screen inventory & navigation map',
      'Wireframes & UI behavior notes',
      'Error, empty, responsive & a11y specs',
    ],
  },
  {
    id: 'stage-9',
    number: 9,
    slug: 'development-planning',
    name: 'Development Planning & Estimation',
    shortName: 'Dev Plan & Tickets',
    objective:
      'Break approved work into epics, stories, tasks, estimates, team roles, and developer-ready tickets ready for execution.',
    output: 'Developer-Ready Tickets & Timeline',
    plannedStep: 'Step 10',
    deliverables: [
      'Epics, features, stories & tasks',
      'Effort & timeline estimates',
      'Team role allocation',
      'Developer-ready ticket export',
    ],
  },
];
