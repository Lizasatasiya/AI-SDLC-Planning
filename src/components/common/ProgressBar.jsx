export function ProgressBar({ value = 0, showLabel = true }) {
  const clamped = Math.max(0, Math.min(100, value));
  const isComplete = clamped === 100;

  return (
    <div className="progress-wrap" aria-label={`Progress ${clamped}%`}>
      <div className="progress-track">
        <div
          className={`progress-fill ${isComplete ? 'complete' : ''}`}
          style={{ width: `${clamped}%` }}
        />
      </div>
      {showLabel && <span className="progress-label">{clamped}%</span>}
    </div>
  );
}
