import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  FolderKanban,
  Loader,
  Plus,
} from 'lucide-react';
import { AppLayout } from '../components/layout/AppLayout';
import { StatCard } from '../components/dashboard/StatCard';
import { StatusBadge } from '../components/common/StatusBadge';
import { RequestTypeBadge } from '../components/common/RequestTypeBadge';
import { ProgressBar } from '../components/common/ProgressBar';
import { useProjects } from '../context/ProjectContext';
import {
  calculateProjectProgress,
  countCompletedStages,
} from '../data/sampleProjects';
import { REQUEST_TYPES } from '../data/requestTypes';

export function DashboardPage() {
  const { projects, metrics } = useProjects();
  const recentProjects = projects.slice(0, 5);

  const typeCounts = REQUEST_TYPES.map((type) => ({
    ...type,
    count: projects.filter((p) => p.requestType === type.id).length,
  }));

  return (
    <AppLayout
      title="Dashboard"
      subtitle="Overview of your AI-assisted SDLC planning projects"
    >
      <div className="page-header">
        <div>
          <h1 className="page-title">Welcome back</h1>
          <p className="page-description">
            Track active planning workflows, pending approvals, and completed
            blueprints across all request types.
          </p>
        </div>
        <Link to="/projects/new" className="btn btn-primary">
          <Plus size={16} />
          Start New Plan
        </Link>
      </div>

      <section className="stats-grid" aria-label="Project summary metrics">
        <StatCard
          label="Total Projects"
          value={metrics.total}
          meta="Across 6 request types"
          icon={FolderKanban}
          iconBg="#eef2ff"
          iconColor="#4f46e5"
        />
        <StatCard
          label="In Progress"
          value={metrics.inProgress}
          meta="Active planning stages"
          icon={Loader}
          iconBg="#eff6ff"
          iconColor="#2563eb"
        />
        <StatCard
          label="Awaiting Approval"
          value={metrics.awaitingApproval}
          meta="Need Product Owner review"
          icon={Clock}
          iconBg="#fffbeb"
          iconColor="#d97706"
        />
        <StatCard
          label="Completed Planning"
          value={metrics.completed}
          meta="Ready for development"
          icon={CheckCircle2}
          iconBg="#ecfdf5"
          iconColor="#059669"
        />
      </section>

      <div className="dashboard-main-grid">
        <section className="card">
          <div className="card-header">
            <div>
              <h2 className="card-title">Recently Accessed Projects</h2>
              <p className="card-subtitle">Jump straight back into a planning workspace</p>
            </div>
            <Link to="/projects" className="btn btn-ghost btn-sm">
              View all
              <ArrowRight size={14} />
            </Link>
          </div>

          <div>
            {recentProjects.map((project) => {
              const progress = calculateProjectProgress(project.stageStatuses);
              const stageCounts = countCompletedStages(project.stageStatuses);

              return (
                <div key={project.id} className="recent-item">
                  <div className="recent-item-main">
                    <div className="recent-item-title-row">
                      <Link
                        to={`/projects/${project.id}/workspace/stage-${project.currentStage}`}
                        className="recent-item-title"
                      >
                        {project.name}
                      </Link>
                      <StatusBadge status={project.status} type="project" />
                    </div>
                    <div
                      className="recent-item-sub"
                      style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}
                    >
                      <RequestTypeBadge requestType={project.requestType} compact />
                      <span>
                        Stage {project.currentStage} · {stageCounts.completed}/
                        {stageCounts.total} done · Updated {project.updatedAt}
                      </span>
                    </div>
                  </div>
                  <div className="recent-item-progress">
                    <ProgressBar value={progress} />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="card card-padding">
          <h2 className="card-title">Projects by Request Type</h2>
          <p className="card-subtitle" style={{ marginBottom: 16 }}>
            Planning adapts automatically to each type
          </p>

          <div className="distribution-list">
            {typeCounts.map((type) => {
              const pct =
                projects.length > 0
                  ? Math.round((type.count / projects.length) * 100)
                  : 0;
              return (
                <div key={type.id} className="distribution-row">
                  <div className="distribution-label-row">
                    <span className="distribution-name">{type.shortLabel}</span>
                    <span className="distribution-count">{type.count}</span>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </AppLayout>
  );
}
