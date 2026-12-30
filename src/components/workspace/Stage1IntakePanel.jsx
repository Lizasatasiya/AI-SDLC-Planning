import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Edit3,
  FileCheck2,
  Loader2,
  Sparkles,
  WifiOff,
} from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';
import { RequestTypeBadge } from '../common/RequestTypeBadge';
import { REQUEST_TYPES, REQUEST_TYPE_MAP } from '../../data/requestTypes';
import { PLANNING_STAGES } from '../../data/stages';
import { checkApiHealth, classifyRequest } from '../../services/api';

const CONFIDENCE_TONES = {
  high: 'success',
  medium: 'warning',
  low: 'neutral',
};

export function Stage1IntakePanel({
  project,
  stage,
  stageStatus,
  nextStage,
  onSaveDraft,
  onApprove,
  onNavigateStage,
}) {
  const existing = project.stage1Data || {};
  const isInitiallyApproved = Boolean(existing.approved);

  const [isEditing, setIsEditing] = useState(!isInitiallyApproved);
  const [requestText, setRequestText] = useState(
    existing.requestText || project.requestText || ''
  );
  const [requestType, setRequestType] = useState(
    existing.requestType || project.requestType || 'new_application'
  );
  const [projectNature, setProjectNature] = useState(
    existing.projectNature || project.projectNature || 'new'
  );
  const [hasExistingCodebase, setHasExistingCodebase] = useState(
    typeof existing.hasExistingCodebase === 'boolean'
      ? existing.hasExistingCodebase
      : Boolean(project.hasExistingCodebase)
  );
  const [aiAnalysis, setAiAnalysis] = useState(existing.aiAnalysis || null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [apiHealth, setApiHealth] = useState({ checked: false, ok: false, configured: false });

  useEffect(() => {
    let active = true;
    checkApiHealth().then((result) => {
      if (active) {
        setApiHealth({ checked: true, ...result });
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const nextData = project.stage1Data || {};
    setRequestText(nextData.requestText || project.requestText || '');
    setRequestType(nextData.requestType || project.requestType || 'new_application');
    setProjectNature(nextData.projectNature || project.projectNature || 'new');
    setHasExistingCodebase(
      typeof nextData.hasExistingCodebase === 'boolean'
        ? nextData.hasExistingCodebase
        : Boolean(project.hasExistingCodebase)
    );
    setAiAnalysis(nextData.aiAnalysis || null);
    setIsEditing(!nextData.approved);
    setErrorMessage('');
  }, [project.id]);

  const handleAnalyze = async () => {
    if (requestText.trim().length < 15) {
      setErrorMessage('Please describe your project request in at least 15 characters before analyzing.');
      return;
    }

    setErrorMessage('');
    setIsAnalyzing(true);

    try {
      const result = await classifyRequest({
        projectName: project.name,
        requestText: requestText.trim(),
        userProjectNature: projectNature,
        userHasExistingCodebase: hasExistingCodebase,
      });

      const suggested = result.classification;
      setAiAnalysis({
        ...suggested,
        model: result.model,
        analyzedAt: result.analyzedAt,
      });
      setRequestType(suggested.requestType);
      setProjectNature(suggested.projectNature);
      setHasExistingCodebase(suggested.hasExistingCodebase);

      onSaveDraft({
        requestText: requestText.trim(),
        requestType: suggested.requestType,
        projectNature: suggested.projectNature,
        hasExistingCodebase: suggested.hasExistingCodebase,
        recommendedStagesToSkip: suggested.recommendedStagesToSkip || [],
        aiAnalysis: {
          ...suggested,
          model: result.model,
          analyzedAt: result.analyzedAt,
        },
      });
    } catch (err) {
      setErrorMessage(err.message || 'Unable to analyze request with Groq.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleConfirmApproval = () => {
    if (requestText.trim().length < 15) {
      setErrorMessage('Please enter a project request of at least 15 characters.');
      return;
    }

    setErrorMessage('');
    onApprove({
      requestText: requestText.trim(),
      requestType,
      projectNature,
      hasExistingCodebase: projectNature === 'existing' ? hasExistingCodebase : false,
      recommendedStagesToSkip: aiAnalysis?.recommendedStagesToSkip || [],
      aiAnalysis,
      classificationSource: aiAnalysis
        ? aiAnalysis.requestType === requestType
          ? 'ai_confirmed'
          : 'user_overridden'
        : 'manual',
    });
    setIsEditing(false);
  };

  const selectedTypeMeta = REQUEST_TYPE_MAP[requestType];
  const recommendedSkipNames = (aiAnalysis?.recommendedStagesToSkip || [])
    .map((num) => PLANNING_STAGES.find((s) => s.number === num))
    .filter(Boolean);

  return (
    <div className="card">
      <div className="stage-panel-header">
        <div style={{ maxWidth: 620 }}>
          <div className="stage-eyebrow">
            Stage {stage.number} of 9 · Output: {stage.output}
          </div>
          <h2 style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em' }}>
            {stage.name}
          </h2>
          <p className="stage-subtitle-text">{stage.objective}</p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {apiHealth.checked && (
            <span
              className={`badge ${
                apiHealth.ok && apiHealth.configured
                  ? 'badge-success'
                  : 'badge-warning'
              }`}
              title={
                apiHealth.ok && apiHealth.configured
                  ? `Groq connected (${apiHealth.model})`
                  : 'Set GROQ_API_KEY in .env and run npm run server'
              }
            >
              <span className="badge-dot" aria-hidden="true" />
              {apiHealth.offline
                ? 'API Offline'
                : apiHealth.configured
                  ? 'Groq Ready'
                  : 'API Key Missing'}
            </span>
          )}
          <StatusBadge status={stageStatus} type="stage" />
        </div>
      </div>

      <div className="stage-panel-body">
        {!isEditing && existing.approved ? (
          <div className="report-card">
            <div className="report-header">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <FileCheck2 size={18} color="#059669" />
                <div>
                  <h3 className="report-title">Request Classification Report</h3>
                  <div className="form-hint">
                    Confirmed{' '}
                    {existing.approvedAt
                      ? new Date(existing.approvedAt).toLocaleString()
                      : ''}
                    {existing.classificationSource === 'user_overridden'
                      ? ' · Manually overridden by Product Owner'
                      : existing.classificationSource === 'ai_confirmed'
                        ? ' · AI suggestion confirmed'
                        : ' · Manual classification'}
                  </div>
                </div>
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setIsEditing(true)}
              >
                <Edit3 size={14} />
                Edit Classification
              </button>
            </div>

            <div className="report-grid">
              <div>
                <div className="meta-item-label">Request Type</div>
                <div style={{ marginTop: 6 }}>
                  <RequestTypeBadge requestType={requestType} />
                </div>
              </div>
              <div>
                <div className="meta-item-label">Project Nature</div>
                <div className="meta-item-value">
                  {projectNature === 'new' ? 'New Project' : 'Existing Project'}
                </div>
              </div>
              <div>
                <div className="meta-item-label">Existing Codebase</div>
                <div className="meta-item-value">
                  {hasExistingCodebase ? 'Available' : 'Not Available'}
                </div>
              </div>
            </div>

            <div className="report-section">
              <div className="meta-item-label">Approved Request Statement</div>
              <p className="report-prose">{requestText}</p>
            </div>

            {aiAnalysis?.summary && (
              <div className="report-section">
                <div className="meta-item-label">AI Summary & Reasoning</div>
                <p className="report-prose">{aiAnalysis.summary}</p>
                <p className="report-prose-muted">{aiAnalysis.reasoning}</p>
              </div>
            )}

            {aiAnalysis?.planningFocus && (
              <div className="callout callout-success">
                <Sparkles size={15} style={{ flexShrink: 0, marginTop: 2 }} />
                <div>
                  <strong>Adaptive Planning Focus:</strong>{' '}
                  {aiAnalysis.planningFocus}
                </div>
              </div>
            )}
          </div>
        ) : (
          <>
            {apiHealth.checked && (!apiHealth.ok || !apiHealth.configured) && (
              <div className="callout callout-warning">
                {apiHealth.offline ? (
                  <WifiOff size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                ) : (
                  <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                )}
                <div>
                  {apiHealth.offline ? (
                    <>
                      <strong>Backend server is not running.</strong> Start it in a
                      second terminal with <code>npm run server</code> to enable
                      Groq AI analysis. You can still classify manually below.
                    </>
                  ) : (
                    <>
                      <strong>Groq API key not configured yet.</strong> Copy{' '}
                      <code>.env.example</code> to <code>.env</code>, add your{' '}
                      <code>GROQ_API_KEY</code>, and restart{' '}
                      <code>npm run server</code>. You can still classify manually
                      below.
                    </>
                  )}
                </div>
              </div>
            )}

            <div className="form-field">
              <label htmlFor="stage1-request" className="form-label">
                Natural-Language Project Request *
              </label>
              <textarea
                id="stage1-request"
                rows={4}
                className="textarea"
                placeholder='e.g., "Build an online food delivery application where customers can browse menus, place orders, pay online, and track deliveries."'
                value={requestText}
                onChange={(e) => {
                  setRequestText(e.target.value);
                  if (errorMessage) setErrorMessage('');
                }}
              />
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  flexWrap: 'wrap',
                  marginTop: 6,
                }}
              >
                <span className="form-hint">
                  Write what you want to build, enhance, fix, or integrate. AI will
                  suggest the best classification.
                </span>
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={handleAnalyze}
                  disabled={isAnalyzing}
                >
                  {isAnalyzing ? (
                    <>
                      <Loader2 size={15} className="spin" />
                      Analyzing with Groq...
                    </>
                  ) : (
                    <>
                      <Sparkles size={15} />
                      {aiAnalysis ? 'Re-Analyze with AI' : 'Analyze with AI'}
                    </>
                  )}
                </button>
              </div>
            </div>

            {errorMessage && (
              <div className="callout callout-danger" role="alert">
                <AlertCircle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
                <span>{errorMessage}</span>
              </div>
            )}

            {aiAnalysis && (
              <div className="ai-insight-card">
                <div className="ai-insight-header">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Sparkles size={16} color="#4f46e5" />
                    <span style={{ fontWeight: 600, color: 'var(--color-text)' }}>
                      AI Classification Suggestion
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span
                      className={`badge badge-${CONFIDENCE_TONES[aiAnalysis.confidence] || 'neutral'}`}
                    >
                      {aiAnalysis.confidence} confidence
                    </span>
                    <RequestTypeBadge requestType={aiAnalysis.requestType} compact />
                  </div>
                </div>

                <p className="report-prose">{aiAnalysis.summary}</p>
                <p className="report-prose-muted">{aiAnalysis.reasoning}</p>

                {aiAnalysis.keySignals?.length > 0 && (
                  <div className="signal-chips">
                    {aiAnalysis.keySignals.map((signal) => (
                      <span key={signal} className="signal-chip">
                        {signal}
                      </span>
                    ))}
                  </div>
                )}

                {recommendedSkipNames.length > 0 && (
                  <div className="form-hint" style={{ marginTop: 10 }}>
                    <strong>Suggested adaptive skips:</strong>{' '}
                    {recommendedSkipNames
                      .map((s) => `Stage ${s.number} (${s.shortName})`)
                      .join(', ')}
                  </div>
                )}
              </div>
            )}

            <div className="divider-top" />

            <div className="form-field">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
                <span className="form-label">Confirm or Edit Classification</span>
                {aiAnalysis && aiAnalysis.requestType !== requestType && (
                  <span className="badge badge-warning">Overridden by you</span>
                )}
              </div>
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
                        name="stage1RequestType"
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
              <span className="form-label">Project State & Codebase</span>
              <div className="radio-card-grid">
                <label
                  className={`radio-card ${projectNature === 'new' ? 'selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="stage1ProjectNature"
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
                      Greenfield product with no existing application.
                    </div>
                  </div>
                </label>

                <label
                  className={`radio-card ${projectNature === 'existing' ? 'selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="stage1ProjectNature"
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
                      Updating, fixing, or extending an existing system.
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
                  An existing codebase is available for technical analysis
                </label>
              )}
            </div>
          </>
        )}
      </div>

      <div className="stage-panel-footer">
        <div className="form-hint">
          {selectedTypeMeta ? (
            <>
              Selected: <strong>{selectedTypeMeta.label}</strong>
            </>
          ) : null}
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {isEditing ? (
            <button
              type="button"
              className="btn btn-primary"
              onClick={handleConfirmApproval}
            >
              <CheckCircle2 size={15} />
              Approve Stage 1 & Generate Report
            </button>
          ) : (
            nextStage && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onNavigateStage(nextStage)}
              >
                Continue to Stage {nextStage.number}
                <ArrowRight size={15} />
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
}
