import { Check, Clock, Minus } from 'lucide-react';
import { PLANNING_STAGES, STAGE_STATUSES } from '../../data/stages';

function StageIcon({ number, status }) {
  if (status === 'completed') {
    return (
      <span className="stage-num-pill completed" aria-hidden="true">
        <Check size={14} />
      </span>
    );
  }
  if (status === 'awaiting_approval') {
    return (
      <span className="stage-num-pill awaiting_approval" aria-hidden="true">
        <Clock size={13} />
      </span>
    );
  }
  if (status === 'skipped') {
    return (
      <span className="stage-num-pill" aria-hidden="true">
        <Minus size={13} />
      </span>
    );
  }
  return (
    <span className={`stage-num-pill ${status}`} aria-hidden="true">
      {number}
    </span>
  );
}

export function StageStepper({ stageStatuses, activeStageId, onSelectStage }) {
  return (
    <div className="card">
      <div className="card-header">
        <div>
          <div className="card-title">Planning Stages</div>
          <div className="card-subtitle">9-stage adaptive methodology</div>
        </div>
      </div>
      <nav className="stage-stepper" aria-label="Nine planning stages">
        {PLANNING_STAGES.map((stage) => {
          const status = stageStatuses?.[stage.number] || 'pending';
          const statusMeta = STAGE_STATUSES[status] || STAGE_STATUSES.pending;
          const isActive = stage.id === activeStageId;

          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => onSelectStage(stage)}
              className={`stage-step-btn ${isActive ? 'active' : ''}`}
              aria-current={isActive ? 'step' : undefined}
            >
              <StageIcon number={stage.number} status={status} />
              <div className="stage-step-info">
                <div className="stage-step-title">
                  {stage.number}. {stage.shortName}
                </div>
                <div className="stage-step-meta">{statusMeta.label}</div>
              </div>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
