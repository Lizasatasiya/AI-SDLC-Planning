import { useNavigate } from 'react-router-dom';
import { Menu, Plus, Search } from 'lucide-react';
import { useProjects } from '../../context/ProjectContext';

export function Topbar({ title, subtitle, onMenuClick }) {
  const navigate = useNavigate();
  const { searchQuery, setSearchQuery } = useProjects();

  const handleSearchChange = (event) => {
    setSearchQuery(event.target.value);
  };

  const handleSearchKeyDown = (event) => {
    if (event.key === 'Enter' && searchQuery.trim()) {
      navigate('/projects');
    }
  };

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button
          type="button"
          className="topbar-menu-btn"
          onClick={onMenuClick}
          aria-label="Open navigation menu"
        >
          <Menu size={18} />
        </button>
        <div className="topbar-title-group">
          <div className="topbar-title">{title}</div>
          {subtitle && <div className="topbar-subtitle">{subtitle}</div>}
        </div>
      </div>

      <div className="topbar-right">
        <div className="topbar-search">
          <Search size={15} className="topbar-search-icon" />
          <input
            type="search"
            className="topbar-search-input"
            placeholder="Search projects..."
            value={searchQuery}
            onChange={handleSearchChange}
            onKeyDown={handleSearchKeyDown}
            aria-label="Search projects"
          />
        </div>

        <button
          type="button"
          className="btn btn-primary"
          onClick={() => navigate('/projects/new')}
        >
          <Plus size={16} />
          <span>New Project</span>
        </button>

        <div className="avatar-pill" title="Product Owner">
          <div className="avatar-circle">PO</div>
          <span className="avatar-name">Product Owner</span>
        </div>
      </div>
    </header>
  );
}
