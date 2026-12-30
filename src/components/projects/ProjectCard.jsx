import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock } from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';
import { RequestTypeBadge } from '../common/RequestTypeBadge';
import { ProgressBar } from '../common/ProgressBar';
import {
  calculateProjectProgress,
  countCompletedStages,
} from '../../data/sampleProjects';

export function ProjectCard({ project }) {
  const progress = calculateProjectProgress(project.stageStatuses);
  const stageCounts = countCompletedStages(project.stageStatuses);

  return (
    <div className="card project-card">
      <div className="project-card-header">
        <RequestTypeBadge requestType={project.requestType} compact />
        <StatusBadge status={project.status} type="project" />
      </div>

      <div>
        <Link to={`/projects/${project.id}`} className="project-card-title">
          {project.name}
        </Link>
        <p className="project-card-desc" style={{ marginTop: 6 }}>
          {project.requestText}
        </p>
      </div>

      <div>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: 12,
            color: 'var(--color-text-muted)',
            marginBottom: 6,
          }}
        >
          <span>Planning progress</span>
          <span>
            {stageCounts.completed}/{stageCounts.total} stages
          </span>
        </div>
        <ProgressBar value={progress} />
      </div>

      <div className="project-card-meta">
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
          <Clock size={13} />
          {project.updatedAt}
        </span>
        <Link
          to={`/projects/${project.id}/workspace/stage-${project.currentStage}`}
          className="btn btn-ghost btn-sm"
          style={{ color: 'var(--color-primary)' }}
        >
          Open Workspace
          <ArrowUpRight size={14} />
        </Link>
      </div>
    </div>
  );
}
