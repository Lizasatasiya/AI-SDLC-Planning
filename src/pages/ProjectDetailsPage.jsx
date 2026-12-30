import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, FolderX } from 'lucide-react';
import { AppLayout } from '../components/layout/AppLayout';
import { StatusBadge } from '../components/common/StatusBadge';
import { RequestTypeBadge } from '../components/common/RequestTypeBadge';
import { ProgressBar } from '../components/common/ProgressBar';
import { EmptyState } from '../components/common/EmptyState';
import { useProjects } from '../context/ProjectContext';
import {
  calculateProjectProgress,
  countCompletedStages,
} from '../data/sampleProjects';
import { PLANNING_STAGES } from '../data/stages';

export function ProjectDetailsPage() {
  const { projectId } = useParams();
  const { getProjectById } = useProjects();
  const project = getProjectById(projectId);

  if (!project) {
    return (
      <AppLayout title="Project Not Found">
        <div className="card">
          <EmptyState
            icon={FolderX}
            title="Project not found"
            description="This project may have been removed or the URL is invalid."
            action={
              <Link to="/projects" className="btn btn-primary">
                Back to Projects
              </Link>
            }
          />
        </div>
      </AppLayout>
    );
  }

  const progress = calculateProjectProgress(project.stageStatuses);
  const stageCounts = countCompletedStages(project.stageStatuses);

  return (
    <AppLayout
      title={project.name}
      subtitle="Project overview and nine-stage completion summary"
    >
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/projects">Projects</Link>
        <span className="breadcrumb-sep">/</span>
        <span className="breadcrumb-current">{project.name}</span>
      </nav>

      <div className="page-header">
        <div style={{ maxWidth: 720 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 8 }}>
            <RequestTypeBadge requestType={project.requestType} />
            <StatusBadge status={project.status} type="project" />
          </div>
          <h1 className="page-title">{project.name}</h1>
          <p className="page-description">{project.requestText}</p>
        </div>

        <Link
          to={`/projects/${project.id}/workspace/stage-${project.currentStage}`}
          className="btn btn-primary"
        >
          Open Planning Workspace
          <ArrowUpRight size={16} />
        </Link>
      </div>

      <div className="details-grid">
        <section className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Nine-Stage Planning Overview</h2>
              <p className="card-subtitle">
                {stageCounts.completed} of {stageCounts.total} applicable stages completed
              </p>
            </div>
            <div style={{ width: 150 }}>
              <ProgressBar value={progress} />
            </div>
          </div>

          <div className="stage-overview-list">
            {PLANNING_STAGES.map((stage) => {
              const stageStatus = project.stageStatuses?.[stage.number] || 'pending';
              return (
                <Link
                  key={stage.id}
                  to={`/projects/${project.id}/workspace/${stage.id}`}
                  className="stage-overview-row"
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                    <span className={`stage-num-pill ${stageStatus}`}>
                      {stage.number}
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--color-text)' }}>
                        {stage.name}
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
                        Output: {stage.output}
                      </div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
                    <StatusBadge status={stageStatus} type="stage" />
                    <ArrowRight size={14} color="#94a3b8" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <aside className="card card-padding">
          <h2 className="card-title" style={{ marginBottom: 16 }}>
            Project Metadata
          </h2>
          <div className="meta-list">
            <div>
              <div className="meta-item-label">Project Nature</div>
              <div className="meta-item-value">
                {project.projectNature === 'new' ? 'New Project' : 'Existing Project'}
              </div>
            </div>
            <div>
              <div className="meta-item-label">Existing Codebase</div>
              <div className="meta-item-value">
                {project.hasExistingCodebase ? 'Available' : 'Not Available'}
              </div>
            </div>
            <div>
              <div className="meta-item-label">Current Active Stage</div>
              <div className="meta-item-value">Stage {project.currentStage}</div>
            </div>
            <div>
              <div className="meta-item-label">Lead / Owner</div>
              <div className="meta-item-value">{project.owner}</div>
            </div>
            <div>
              <div className="meta-item-label">Created</div>
              <div className="meta-item-value">{project.createdAt}</div>
            </div>
            <div>
              <div className="meta-item-label">Last Updated</div>
              <div className="meta-item-value">{project.updatedAt}</div>
            </div>
          </div>
        </aside>
      </div>
    </AppLayout>
  );
}
