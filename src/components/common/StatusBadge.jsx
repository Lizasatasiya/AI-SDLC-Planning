import { PROJECT_STATUSES } from '../../data/requestTypes';
import { STAGE_STATUSES } from '../../data/stages';

export function StatusBadge({ status, type = 'project', showDot = true }) {
  const map = type === 'stage' ? STAGE_STATUSES : PROJECT_STATUSES;
  const meta = map[status] || { label: status || 'Unknown', tone: 'neutral' };

  return (
    <span className={`badge badge-${meta.tone}`}>
      {showDot && <span className="badge-dot" aria-hidden="true" />}
      {meta.label}
    </span>
  );
}
