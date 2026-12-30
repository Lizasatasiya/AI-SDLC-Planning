export const REQUEST_TYPES = [
  {
    id: 'new_application',
    label: 'New Application / Product',
    shortLabel: 'New Product',
    description: 'Greenfield web, mobile, or platform product built from scratch.',
    tone: 'primary',
  },
  {
    id: 'new_feature',
    label: 'New Feature',
    shortLabel: 'New Feature',
    description: 'Add a brand-new capability to an existing application.',
    tone: 'info',
  },
  {
    id: 'existing_enhancement',
    label: 'Existing Feature Enhancement',
    shortLabel: 'Enhancement',
    description: 'Improve usability, workflow, or performance of an existing feature.',
    tone: 'success',
  },
  {
    id: 'bug_resolution',
    label: 'Bug / Issue Resolution',
    shortLabel: 'Bug Fix',
    description: 'Diagnose, scope, and plan resolution for a defect or outage.',
    tone: 'warning',
  },
  {
    id: 'integration_migration',
    label: 'Integration / Migration',
    shortLabel: 'Integration',
    description: 'Connect third-party services or migrate systems and data.',
    tone: 'info',
  },
  {
    id: 'technical_improvement',
    label: 'Technical Improvement',
    shortLabel: 'Tech Debt',
    description: 'Refactor architecture, upgrade dependencies, or improve infra.',
    tone: 'neutral',
  },
];

export const REQUEST_TYPE_MAP = Object.fromEntries(
  REQUEST_TYPES.map((type) => [type.id, type])
);

export const PROJECT_STATUSES = {
  draft: { label: 'Draft', tone: 'neutral' },
  in_progress: { label: 'In Progress', tone: 'primary' },
  awaiting_approval: { label: 'Awaiting Approval', tone: 'warning' },
  completed: { label: 'Completed', tone: 'success' },
};
