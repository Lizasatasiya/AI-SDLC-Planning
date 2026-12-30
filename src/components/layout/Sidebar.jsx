import { NavLink } from 'react-router-dom';
import {
  FolderKanban,
  LayoutDashboard,
  PlusCircle,
  Settings,
  Sparkles,
  Workflow,
  X,
} from 'lucide-react';
import { useProjects } from '../../context/ProjectContext';

export function Sidebar({ isOpen, onClose }) {
  const { metrics } = useProjects();

  return (
    <>
      <div
        className={`sidebar-backdrop ${isOpen ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />
      <aside className={`sidebar ${isOpen ? 'open' : ''}`} aria-label="Main navigation">
        <div className="sidebar-brand">
          <div className="sidebar-logo">
            <Workflow size={18} />
          </div>
          <div className="sidebar-brand-text">
            <span className="sidebar-brand-name">SDLC Planner AI</span>
            <span className="sidebar-brand-sub">Planning Automation</span>
          </div>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            style={{ marginLeft: 'auto', display: isOpen ? 'inline-flex' : 'none' }}
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X size={16} />
          </button>
        </div>

        <nav className="sidebar-nav">
          <div className="sidebar-section-label">Workspace</div>
          <NavLink
            to="/"
            end
            onClick={onClose}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <LayoutDashboard size={17} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/projects"
            onClick={onClose}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <FolderKanban size={17} />
            <span>Projects</span>
            <span className="sidebar-link-badge">{metrics.total}</span>
          </NavLink>

          <NavLink
            to="/projects/new"
            onClick={onClose}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <PlusCircle size={17} />
            <span>New Project</span>
          </NavLink>

          <div className="sidebar-section-label">System</div>
          <NavLink
            to="/settings"
            onClick={onClose}
            className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
          >
            <Settings size={17} />
            <span>Settings</span>
          </NavLink>
        </nav>

        <div className="sidebar-footer">
          <div className="sidebar-mode-card">
            <div className="sidebar-mode-title">
              <Sparkles size={14} color="#4f46e5" />
              <span>Step 1 · UI Shell</span>
            </div>
            <p className="sidebar-mode-desc">
              Using sample data. AI planning stages plug in starting Step 2.
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
