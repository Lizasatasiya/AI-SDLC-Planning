import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  FileText,
  Info,
  Sparkles,
} from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';

export function StagePanel({
  stage,
  stageStatus,
  prevStage,
  nextStage,
  onNavigateStage,
}) {
  const isSkipped = stageStatus === 'skipped';

  return (
    <div className="card">
      <div className="stage-panel-header">
        <div style={{ maxWidth: 620 }}>
          <div
            style={{
              fontSize: 12,
              fontWeight: 600,
              color: 'var(--color-primary)',
              textTransform: 'uppercase',
              letterSpacing: '0.04em',
              marginBottom: 4,
            }}
          >
            Stage {stage.number} of 9 · Output: {stage.output}
          </div>
          <h2 style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em' }}>
            {stage.name}
          </h2>
          <p
            style={{
              fontSize: 13.5,
              color: 'var(--color-text-secondary)',
              marginTop: 6,
            }}
          >
            {stage.objective}
          </p>
        </div>

        <StatusBadge status={stageStatus} type="stage" />
      </div>

      <div className="stage-panel-body">
        {isSkipped ? (
          <div className="callout">
            <Info size={16} style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong>Adapted for this request type:</strong> This stage is marked
              as <em>Not Required</em> based on the project&apos;s classification so
              the team does not complete unnecessary planning work.
            </div>
          </div>
        ) : (
          <div className="stage-placeholder-box">
            <div className="stage-placeholder-icon">
              <Sparkles size={20} />
            </div>
            <h3 style={{ fontSize: 15, fontWeight: 600, color: 'var(--color-text)' }}>
              UI Workspace Ready · Scheduled for {stage.plannedStep}
            </h3>
            <p
              style={{
                fontSize: 13,
                color: 'var(--color-text-muted)',
                maxWidth: 480,
                margin: '6px auto 0',
              }}
            >
              In Step 1, this panel serves as the navigation shell for{' '}
              <strong>{stage.name}</strong>. Interactive AI workflows, editing,
              and approval persistence will be implemented in {stage.plannedStep}.
            </p>
          </div>
        )}

        <div>
          <div
            style={{
              fontSize: 12.5,
              fontWeight: 600,
              color: 'var(--color-text)',
              marginBottom: 10,
            }}
          >
            Planned Stage Deliverables
          </div>
          <div className="stage-deliverables-grid">
            {stage.deliverables.map((item) => (
              <div key={item} className="deliverable-item">
                <FileText size={15} color="#64748b" style={{ flexShrink: 0 }} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="stage-panel-footer">
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={!prevStage}
            onClick={() => prevStage && onNavigateStage(prevStage)}
          >
            <ArrowLeft size={14} />
            Previous Stage
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            disabled={!nextStage}
            onClick={() => nextStage && onNavigateStage(nextStage)}
          >
            Next Stage
            <ArrowRight size={14} />
          </button>
        </div>

        <button
          type="button"
          className="btn btn-primary btn-sm"
          disabled
          title={`Approval actions activate in ${stage.plannedStep}`}
        >
          <CheckCircle2 size={14} />
          Approve Stage ({stage.plannedStep})
        </button>
      </div>
    </div>
  );
}
