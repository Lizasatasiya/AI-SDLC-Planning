export const INITIAL_PROJECTS = [
  {
    id: 'proj-food-delivery',
    name: 'Online Food Delivery Application',
    requestText:
      'Build an online food delivery application where customers can browse nearby restaurants, place orders, pay online, and track deliveries in real time.',
    requestType: 'new_application',
    projectNature: 'new',
    hasExistingCodebase: false,
    status: 'awaiting_approval',
    currentStage: 4,
    owner: 'Product Owner',
    updatedAt: '2 hours ago',
    createdAt: 'Dec 22, 2026',
    stageStatuses: {
      1: 'completed',
      2: 'completed',
      3: 'completed',
      4: 'awaiting_approval',
      5: 'pending',
      6: 'pending',
      7: 'pending',
      8: 'pending',
      9: 'pending',
    },
  },
  {
    id: 'proj-sso-integration',
    name: 'Enterprise SSO Integration',
    requestText:
      'Integrate SAML 2.0 and Google Workspace Single Sign-On into our existing B2B customer portal with role-based access mapping.',
    requestType: 'integration_migration',
    projectNature: 'existing',
    hasExistingCodebase: true,
    status: 'in_progress',
    currentStage: 7,
    owner: 'Solution Architect',
    updatedAt: '5 hours ago',
    createdAt: 'Dec 18, 2026',
    stageStatuses: {
      1: 'completed',
      2: 'completed',
      3: 'completed',
      4: 'completed',
      5: 'completed',
      6: 'completed',
      7: 'in_progress',
      8: 'pending',
      9: 'pending',
    },
  },
  {
    id: 'proj-invoice-export',
    name: 'Automated PDF Invoice Export',
    requestText:
      'Add a new feature allowing finance admins to generate, schedule, and email branded PDF invoices directly from billing history.',
    requestType: 'new_feature',
    projectNature: 'existing',
    hasExistingCodebase: true,
    status: 'completed',
    currentStage: 9,
    owner: 'Product Manager',
    updatedAt: 'Yesterday',
    createdAt: 'Dec 10, 2026',
    stageStatuses: {
      1: 'completed',
      2: 'completed',
      3: 'completed',
      4: 'completed',
      5: 'completed',
      6: 'completed',
      7: 'completed',
      8: 'completed',
      9: 'completed',
    },
  },
  {
    id: 'proj-checkout-bug',
    name: 'Duplicate Checkout Charge Fix',
    requestText:
      'Resolve an intermittent bug where double-clicking the Pay button on mobile Safari submits duplicate payment intents.',
    requestType: 'bug_resolution',
    projectNature: 'existing',
    hasExistingCodebase: true,
    status: 'awaiting_approval',
    currentStage: 6,
    owner: 'Tech Lead',
    updatedAt: 'Yesterday',
    createdAt: 'Dec 27, 2026',
    stageStatuses: {
      1: 'completed',
      2: 'completed',
      3: 'skipped',
      4: 'completed',
      5: 'skipped',
      6: 'awaiting_approval',
      7: 'pending',
      8: 'skipped',
      9: 'pending',
    },
  },
  {
    id: 'proj-search-enhance',
    name: 'Smart Catalog Search Enhancement',
    requestText:
      'Enhance the existing catalog search experience with typo tolerance, faceted price filters, and recent query suggestions.',
    requestType: 'existing_enhancement',
    projectNature: 'existing',
    hasExistingCodebase: true,
    status: 'in_progress',
    currentStage: 2,
    owner: 'Product Owner',
    updatedAt: '2 days ago',
    createdAt: 'Dec 26, 2026',
    stageStatuses: {
      1: 'completed',
      2: 'in_progress',
      3: 'pending',
      4: 'pending',
      5: 'pending',
      6: 'pending',
      7: 'pending',
      8: 'pending',
      9: 'pending',
    },
  },
  {
    id: 'proj-db-upgrade',
    name: 'PostgreSQL 17 Migration & Indexing',
    requestText:
      'Upgrade the primary analytics database to PostgreSQL 17, refactor slow reporting queries, and automate zero-downtime failover.',
    requestType: 'technical_improvement',
    projectNature: 'existing',
    hasExistingCodebase: true,
    status: 'completed',
    currentStage: 9,
    owner: 'DevOps Lead',
    updatedAt: '4 days ago',
    createdAt: 'Dec 04, 2026',
    stageStatuses: {
      1: 'completed',
      2: 'completed',
      3: 'completed',
      4: 'skipped',
      5: 'completed',
      6: 'completed',
      7: 'completed',
      8: 'skipped',
      9: 'completed',
    },
  },
];

export function calculateProjectProgress(stageStatuses = {}) {
  const values = Object.values(stageStatuses);
  if (values.length === 0) return 0;
  const applicable = values.filter((status) => status !== 'skipped');
  if (applicable.length === 0) return 100;
  const completed = applicable.filter((status) => status === 'completed').length;
  return Math.round((completed / applicable.length) * 100);
}

export function countCompletedStages(stageStatuses = {}) {
  const values = Object.values(stageStatuses);
  const applicable = values.filter((status) => status !== 'skipped');
  const completed = applicable.filter((status) => status === 'completed').length;
  return { completed, total: applicable.length };
}
