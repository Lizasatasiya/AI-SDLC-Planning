import { useState } from 'react';
import { Bell, Check, Cpu, RotateCcw, Sliders, User } from 'lucide-react';
import { AppLayout } from '../components/layout/AppLayout';
import { useProjects } from '../context/ProjectContext';

const SECTIONS = [
  { id: 'general', label: 'General', icon: User },
  { id: 'planning', label: 'Planning Defaults', icon: Sliders },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'integrations', label: 'AI & Integrations', icon: Cpu },
];

export function SettingsPage() {
  const { resetSampleData } = useProjects();
  const [activeSection, setActiveSection] = useState('general');
  const [workspaceName, setWorkspaceName] = useState('AI SDLC Planning Studio');
  const [requireApproval, setRequireApproval] = useState(true);
  const [adaptiveStages, setAdaptiveStages] = useState(true);
  const [emailUpdates, setEmailUpdates] = useState(false);
  const [savedMessage, setSavedMessage] = useState('');

  const handleSave = () => {
    setSavedMessage('Settings saved locally for this UI preview.');
    window.setTimeout(() => setSavedMessage(''), 3000);
  };

  const handleReset = () => {
    resetSampleData();
    setSavedMessage('Sample projects restored to defaults.');
    window.setTimeout(() => setSavedMessage(''), 3000);
  };

  return (
    <AppLayout
      title="Settings"
      subtitle="Manage workspace preferences and planning defaults"
    >
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-description">
            Basic configuration UI. Backend persistence and AI provider setup
            will be added in later approved steps.
          </p>
        </div>
      </div>

      {savedMessage && (
        <div className="callout callout-success" style={{ marginBottom: 16 }}>
          <Check size={16} style={{ flexShrink: 0, marginTop: 1 }} />
          <span>{savedMessage}</span>
        </div>
      )}

      <div className="settings-layout">
        <div className="card">
          <nav className="settings-nav" aria-label="Settings sections">
            {SECTIONS.map((section) => {
              const Icon = section.icon;
              return (
                <button
                  key={section.id}
                  type="button"
                  className={`settings-nav-btn ${activeSection === section.id ? 'active' : ''}`}
                  onClick={() => setActiveSection(section.id)}
                >
                  <Icon size={16} />
                  <span>{section.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <section className="card card-padding">
          {activeSection === 'general' && (
            <div>
              <h2 className="card-title">General Workspace Settings</h2>
              <p className="card-subtitle" style={{ marginBottom: 18 }}>
                Basic profile and demo workspace controls
              </p>

              <div className="form-field" style={{ maxWidth: 420, marginBottom: 18 }}>
                <label htmlFor="workspace-name" className="form-label">
                  Workspace Name
                </label>
                <input
                  id="workspace-name"
                  type="text"
                  className="input"
                  value={workspaceName}
                  onChange={(e) => setWorkspaceName(e.target.value)}
                />
              </div>

              <div className="setting-row">
                <div>
                  <div className="form-label">Reset Demo Sample Data</div>
                  <div className="form-hint">
                    Restore the 6 initial sample projects if you added test projects.
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={handleReset}
                >
                  <RotateCcw size={14} />
                  Reset Samples
                </button>
              </div>
            </div>
          )}

          {activeSection === 'planning' && (
            <div>
              <h2 className="card-title">Planning Defaults</h2>
              <p className="card-subtitle" style={{ marginBottom: 10 }}>
                Control how future AI-guided stages behave
              </p>

              <div className="setting-row">
                <div>
                  <div className="form-label">Require explicit stage approval</div>
                  <div className="form-hint">
                    Prevent advancing past a stage until the Product Owner approves it.
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={requireApproval}
                  className={`toggle-switch ${requireApproval ? 'on' : ''}`}
                  onClick={() => setRequireApproval(!requireApproval)}
                >
                  <span className="toggle-knob" />
                </button>
              </div>

              <div className="setting-row">
                <div>
                  <div className="form-label">Adaptive planning stages</div>
                  <div className="form-hint">
                    Skip unnecessary stages based on the request classification.
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={adaptiveStages}
                  className={`toggle-switch ${adaptiveStages ? 'on' : ''}`}
                  onClick={() => setAdaptiveStages(!adaptiveStages)}
                >
                  <span className="toggle-knob" />
                </button>
              </div>
            </div>
          )}

          {activeSection === 'notifications' && (
            <div>
              <h2 className="card-title">Notifications</h2>
              <p className="card-subtitle" style={{ marginBottom: 10 }}>
                Approval reminders and planning activity alerts
              </p>

              <div className="setting-row">
                <div>
                  <div className="form-label">Stage approval alerts</div>
                  <div className="form-hint">
                    Notify when a stage is ready for review (placeholder UI).
                  </div>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={emailUpdates}
                  className={`toggle-switch ${emailUpdates ? 'on' : ''}`}
                  onClick={() => setEmailUpdates(!emailUpdates)}
                >
                  <span className="toggle-knob" />
                </button>
              </div>
            </div>
          )}

          {activeSection === 'integrations' && (
            <div>
              <h2 className="card-title">AI & External Integrations</h2>
              <p className="card-subtitle" style={{ marginBottom: 16 }}>
                No API keys or secrets are stored in frontend code.
              </p>

              <div className="callout">
                <div>
                  <strong>Coming in later steps:</strong> Server-side AI model
                  configuration, Jira export, and Linear export will only be added
                  after explicit Product Owner approval.
                </div>
              </div>
            </div>
          )}

          {activeSection !== 'integrations' && (
            <div className="form-actions" style={{ marginTop: 18 }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleSave}
              >
                Save Preferences
              </button>
            </div>
          )}
        </section>
      </div>
    </AppLayout>
  );
}
