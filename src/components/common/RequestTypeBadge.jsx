import { REQUEST_TYPE_MAP } from '../../data/requestTypes';

export function RequestTypeBadge({ requestType, compact = false }) {
  const meta = REQUEST_TYPE_MAP[requestType] || {
    label: 'Unknown',
    shortLabel: 'Unknown',
    tone: 'neutral',
  };

  return (
    <span className={`badge badge-${meta.tone}`}>
      {compact ? meta.shortLabel : meta.label}
    </span>
  );
}
