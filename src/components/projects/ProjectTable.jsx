import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';
import { RequestTypeBadge } from '../common/RequestTypeBadge';
import { ProgressBar } from '../common/ProgressBar';
import {
  calculateProjectProgress,
  countCompletedStages,
} from '../../data/sampleProjects';
import { PLANNING_STAGES } from '../../data/stages';

export function ProjectTable({ projects }) {
  return (
    <div className="card">
      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Project</th>
              <th>Request Type</th>
              <th>Status</th>
              <th>Current Stage</th>
              <th style={{ minWidth: 160 }}>Progress</th>
              <th>Updated</th>
              <th style={{ textAlign: 'right' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => {
              const progress = calculateProjectProgress(project.stageStatuses);
              const stageCounts = countCompletedStages(project.stageStatuses);
              const activeStage =
                PLANNING_STAGES.find((s) => s.number === project.currentStage) ||
                PLANNING_STAGES[0];

              return (
                <tr key={project.id}>
                  <td>
                    <Link
                      to={`/projects/${project.id}`}
                      className="project-name-link"
                    >
                      {project.name}
                    </Link>
                    <div className="project-table-desc">{project.requestText}</div>
                  </td>
                  <td>
                    <RequestTypeBadge requestType={project.requestType} compact />
                  </td>
                  <td>
                    <StatusBadge status={project.status} type="project" />
                  </td>
                  <td>
                    <span style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>
                      {activeStage.number}. {activeStage.shortName}
                    </span>
                    <div style={{ fontSize: 11.5, color: 'var(--color-text-muted)' }}>
                      {stageCounts.completed}/{stageCounts.total} stages done
                    </div>
                  </td>
                  <td>
                    <ProgressBar value={progress} />
                  </td>
                  <td style={{ fontSize: 12.5, color: 'var(--color-text-muted)', whiteSpace: 'nowrap' }}>
                    {project.updatedAt}
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <Link
                      to={`/projects/${project.id}/workspace/stage-${project.currentStage}`}
                      className="btn btn-secondary btn-sm"
                    >
                      Workspace
                      <ArrowUpRight size={14} />
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
