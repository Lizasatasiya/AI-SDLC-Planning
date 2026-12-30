import { Link, useNavigate, useParams } from 'react-router-dom';
import { FolderX } from 'lucide-react';
import { AppLayout } from '../components/layout/AppLayout';
import { StatusBadge } from '../components/common/StatusBadge';
import { RequestTypeBadge } from '../components/common/RequestTypeBadge';
import { ProgressBar } from '../components/common/ProgressBar';
import { EmptyState } from '../components/common/EmptyState';
import { StageStepper } from '../components/workspace/StageStepper';
import { StagePanel } from '../components/workspace/StagePanel';
import { Stage1IntakePanel } from '../components/workspace/Stage1IntakePanel';
import { useProjects } from '../context/ProjectContext';
import { calculateProjectProgress } from '../data/sampleProjects';
import { PLANNING_STAGES } from '../data/stages';

export function PlanningWorkspacePage() {
  const { projectId, stageId } = useParams();
  const navigate = useNavigate();
  const { getProjectById, saveStage1Draft, approveStage1 } = useProjects();
  const project = getProjectById(projectId);

  if (!project) {
    return (
      <AppLayout title="Workspace Not Found">
        <div className="card">
          <EmptyState
            icon={FolderX}
            title="Project not found"
            description="We could not locate this planning workspace."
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

  const activeStage =
    PLANNING_STAGES.find((stage) => stage.id === stageId) ||
    PLANNING_STAGES.find((stage) => stage.number === project.currentStage) ||
    PLANNING_STAGES[0];

  const activeIndex = PLANNING_STAGES.findIndex((s) => s.id === activeStage.id);
  const prevStage = activeIndex > 0 ? PLANNING_STAGES[activeIndex - 1] : null;
  const nextStage =
    activeIndex < PLANNING_STAGES.length - 1
      ? PLANNING_STAGES[activeIndex + 1]
      : null;

  const progress = calculateProjectProgress(project.stageStatuses);
  const stageStatus = project.stageStatuses?.[activeStage.number] || 'pending';

  const handleSelectStage = (stage) => {
    navigate(`/projects/${project.id}/workspace/${stage.id}`);
  };

  return (
    <AppLayout
      title={project.name}
      subtitle={`Planning Workspace · Stage ${activeStage.number}: ${activeStage.shortName}`}
    >
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/projects">Projects</Link>
        <span className="breadcrumb-sep">/</span>
        <Link to={`/projects/${project.id}`}>{project.name}</Link>
        <span className="breadcrumb-sep">/</span>
        <span className="breadcrumb-current">Stage {activeStage.number}</span>
      </nav>

      <div className="card card-padding" style={{ marginBottom: 20 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 16,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ minWidth: 240, flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
              <RequestTypeBadge requestType={project.requestType} compact />
              <StatusBadge status={project.status} type="project" />
            </div>
            <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-text)' }}>
              {project.name}
            </div>
            <div style={{ fontSize: 13, color: 'var(--color-text-muted)', marginTop: 2 }}>
              {project.requestText}
            </div>
          </div>

          <div style={{ width: 200 }}>
            <div
              style={{
                fontSize: 12,
                color: 'var(--color-text-muted)',
                marginBottom: 5,
                fontWeight: 500,
              }}
            >
              Overall Plan Progress
            </div>
            <ProgressBar value={progress} />
          </div>
        </div>
      </div>

      <div className="workspace-layout">
        <StageStepper
          stageStatuses={project.stageStatuses}
          activeStageId={activeStage.id}
          onSelectStage={handleSelectStage}
        />

        {activeStage.number === 1 ? (
          <Stage1IntakePanel
            project={project}
            stage={activeStage}
            stageStatus={stageStatus}
            nextStage={nextStage}
            onSaveDraft={(draft) => saveStage1Draft(project.id, draft)}
            onApprove={(report) => approveStage1(project.id, report)}
            onNavigateStage={handleSelectStage}
          />
        ) : (
          <StagePanel
            stage={activeStage}
            stageStatus={stageStatus}
            prevStage={prevStage}
            nextStage={nextStage}
            onNavigateStage={handleSelectStage}
          />
        )}
      </div>
    </AppLayout>
  );
}
