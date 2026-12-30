import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FolderSearch, LayoutGrid, List, Plus } from 'lucide-react';
import { AppLayout } from '../components/layout/AppLayout';
import { ProjectTable } from '../components/projects/ProjectTable';
import { ProjectCard } from '../components/projects/ProjectCard';
import { EmptyState } from '../components/common/EmptyState';
import { useProjects } from '../context/ProjectContext';
import { PROJECT_STATUSES, REQUEST_TYPES } from '../data/requestTypes';

export function ProjectsPage() {
  const { projects, searchQuery, setSearchQuery } = useProjects();
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [viewMode, setViewMode] = useState('table');

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesQuery =
        !query ||
        project.name.toLowerCase().includes(query) ||
        project.requestText.toLowerCase().includes(query);
      const matchesStatus =
        statusFilter === 'all' || project.status === statusFilter;
      const matchesType =
        typeFilter === 'all' || project.requestType === typeFilter;

      return matchesQuery && matchesStatus && matchesType;
    });
  }, [projects, searchQuery, statusFilter, typeFilter]);

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    statusFilter !== 'all' ||
    typeFilter !== 'all';

  const clearFilters = () => {
    setSearchQuery('');
    setStatusFilter('all');
    setTypeFilter('all');
  };

  return (
    <AppLayout
      title="Projects"
      subtitle="Browse, filter, and open any planning workspace"
    >
      <div className="page-header">
        <div>
          <h1 className="page-title">All Planning Projects</h1>
          <p className="page-description">
            Showing {filteredProjects.length} of {projects.length} projects
          </p>
        </div>
        <Link to="/projects/new" className="btn btn-primary">
          <Plus size={16} />
          New Project
        </Link>
      </div>

      <div className="toolbar">
        <div className="filter-group">
          <input
            type="search"
            className="input"
            placeholder="Filter by name or request..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ minWidth: 230 }}
            aria-label="Filter projects by keyword"
          />

          <select
            className="select"
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            aria-label="Filter by request type"
          >
            <option value="all">All Request Types</option>
            {REQUEST_TYPES.map((type) => (
              <option key={type.id} value={type.id}>
                {type.label}
              </option>
            ))}
          </select>

          <select
            className="select"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by status"
          >
            <option value="all">All Statuses</option>
            {Object.entries(PROJECT_STATUSES).map(([key, meta]) => (
              <option key={key} value={key}>
                {meta.label}
              </option>
            ))}
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={clearFilters}
            >
              Clear filters
            </button>
          )}
        </div>

        <div className="view-toggle" role="group" aria-label="View layout">
          <button
            type="button"
            className={viewMode === 'table' ? 'active' : ''}
            onClick={() => setViewMode('table')}
          >
            <List size={15} />
            Table
          </button>
          <button
            type="button"
            className={viewMode === 'cards' ? 'active' : ''}
            onClick={() => setViewMode('cards')}
          >
            <LayoutGrid size={15} />
            Cards
          </button>
        </div>
      </div>

      {filteredProjects.length === 0 ? (
        <div className="card">
          <EmptyState
            icon={FolderSearch}
            title="No matching projects found"
            description="Try adjusting your search query or filters, or create a new planning project."
            action={
              <div style={{ display: 'flex', gap: 8 }}>
                {hasActiveFilters && (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={clearFilters}
                  >
                    Reset filters
                  </button>
                )}
                <Link to="/projects/new" className="btn btn-primary">
                  <Plus size={15} />
                  Create project
                </Link>
              </div>
            }
          />
        </div>
      ) : viewMode === 'table' ? (
        <ProjectTable projects={filteredProjects} />
      ) : (
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </AppLayout>
  );
}
