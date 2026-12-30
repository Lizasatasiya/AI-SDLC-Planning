import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Info, Sparkles } from 'lucide-react';
import { AppLayout } from '../components/layout/AppLayout';
import { useProjects } from '../context/ProjectContext';
import { REQUEST_TYPES } from '../data/requestTypes';

export function CreateProjectPage() {
  const navigate = useNavigate();
  const { createProject } = useProjects();

  const [name, setName] = useState('');
  const [requestText, setRequestText] = useState('');
  const [requestType, setRequestType] = useState('new_application');
  const [projectNature, setProjectNature] = useState('new');
  const [hasExistingCodebase, setHasExistingCodebase] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const nextErrors = {};
    if (!name.trim()) {
      nextErrors.name = 'Please enter a project name.';
    }
    if (!requestText.trim() || requestText.trim().length < 15) {
      nextErrors.requestText =
        'Please describe your request in at least 15 characters.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    const project = createProject({
      name,
      requestText,
      requestType,
      projectNature,
      hasExistingCodebase: projectNature === 'existing' ? hasExistingCodebase : false,
    });

    navigate(`/projects/${project.id}/workspace/stage-1`);
  };

  return (
    <AppLayout
      title="New Project"
      subtitle="Start a new structured SDLC planning workspace"
    >
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to="/projects">Projects</Link>
        <span className="breadcrumb-sep">/</span>
        <span className="breadcrumb-current">Create Project</span>
      </nav>

      <div className="page-header">
        <div>
          <h1 className="page-title">Create Planning Project</h1>
          <p className="page-description">
            Enter your initial project idea. Automated AI classification will be
            added in Step 2 (Stage 1).
          </p>
        </div>
      </div>

      <form className="card card-padding form-card" onSubmit={handleSubmit} noValidate>
        <div className="form-grid">
          <div className="callout">
            <Info size={16} style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              In Step 1, you select the request type manually and projects are
              saved locally in your browser so you can explore the full 9-stage
              workspace UI.
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="project-name" className="form-label">
              Project Name *
            </label>
            <input
              id="project-name"
              type="text"
              className={`input ${errors.name ? 'input-error' : ''}`}
              placeholder="e.g., Customer Support Ticketing Portal"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (errors.name) setErrors({ ...errors, name: '' });
              }}
            />
            {errors.name && <div className="form-error">{errors.name}</div>}
          </div>

          <div className="form-field">
            <label htmlFor="project-request" className="form-label">
              Natural-Language Request *
            </label>
            <textarea
              id="project-request"
              rows={4}
              className={`textarea ${errors.requestText ? 'input-error' : ''}`}
              placeholder='e.g., "Build an online food delivery application where customers can browse menus, place orders, and track deliveries live."'
              value={requestText}
              onChange={(e) => {
                setRequestText(e.target.value);
                if (errors.requestText) setErrors({ ...errors, requestText: '' });
              }}
            />
            {errors.requestText ? (
              <div className="form-error">{errors.requestText}</div>
            ) : (
              <div className="form-hint">
                Describe what you want to build, enhance, fix, or integrate in
                plain English.
              </div>
            )}
          </div>

          <div className="form-field">
            <span className="form-label">Request Type</span>
            <div className="radio-card-grid">
              {REQUEST_TYPES.map((type) => {
                const selected = requestType === type.id;
                return (
                  <label
                    key={type.id}
                    className={`radio-card ${selected ? 'selected' : ''}`}
                  >
                    <input
                      type="radio"
                      name="requestType"
                      value={type.id}
                      checked={selected}
                      onChange={() => setRequestType(type.id)}
                      style={{ marginTop: 3 }}
                    />
                    <div>
                      <div className="radio-card-title">{type.label}</div>
                      <div className="radio-card-desc">{type.description}</div>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="form-field">
            <span className="form-label">Project Context</span>
            <div className="radio-card-grid">
              <label
                className={`radio-card ${projectNature === 'new' ? 'selected' : ''}`}
              >
                <input
                  type="radio"
                  name="projectNature"
                  value="new"
                  checked={projectNature === 'new'}
                  onChange={() => {
                    setProjectNature('new');
                    setHasExistingCodebase(false);
                  }}
                  style={{ marginTop: 3 }}
                />
                <div>
                  <div className="radio-card-title">New Project</div>
                  <div className="radio-card-desc">
                    Starting from scratch with no existing system.
                  </div>
                </div>
              </label>

              <label
                className={`radio-card ${projectNature === 'existing' ? 'selected' : ''}`}
              >
                <input
                  type="radio"
                  name="projectNature"
                  value="existing"
                  checked={projectNature === 'existing'}
                  onChange={() => {
                    setProjectNature('existing');
                    setHasExistingCodebase(true);
                  }}
                  style={{ marginTop: 3 }}
                />
                <div>
                  <div className="radio-card-title">Existing Project</div>
                  <div className="radio-card-desc">
                    Modifying or extending an existing product.
                  </div>
                </div>
              </label>
            </div>

            {projectNature === 'existing' && (
              <label
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  marginTop: 8,
                  fontSize: 13,
                  color: 'var(--color-text-secondary)',
                  cursor: 'pointer',
                }}
              >
                <input
                  type="checkbox"
                  checked={hasExistingCodebase}
                  onChange={(e) => setHasExistingCodebase(e.target.checked)}
                />
                An existing codebase is available for review
              </label>
            )}
          </div>

          <div className="form-actions">
            <Link to="/projects" className="btn btn-secondary">
              Cancel
            </Link>
            <button type="submit" className="btn btn-primary">
              <Sparkles size={15} />
              Create & Open Workspace
            </button>
          </div>
        </div>
      </form>
    </AppLayout>
  );
}
