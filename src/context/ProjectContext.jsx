import { createContext, useContext, useMemo, useState } from 'react';
import { INITIAL_PROJECTS } from '../data/sampleProjects';

const STORAGE_KEY = 'sdlc_planner_projects_v1';
const ProjectContext = createContext(null);

function loadInitialProjects() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch {
    // Ignore storage read errors and fall back to sample data
  }
  return INITIAL_PROJECTS;
}

function createEmptyStageStatuses() {
  return {
    1: 'in_progress',
    2: 'pending',
    3: 'pending',
    4: 'pending',
    5: 'pending',
    6: 'pending',
    7: 'pending',
    8: 'pending',
    9: 'pending',
  };
}

export function ProjectProvider({ children }) {
  const [projects, setProjects] = useState(loadInitialProjects);
  const [searchQuery, setSearchQuery] = useState('');

  const persistProjects = (nextProjects) => {
    setProjects(nextProjects);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextProjects));
    } catch {
      // Ignore storage write errors in restricted browser contexts
    }
  };

  const createProject = ({
    name,
    requestText,
    requestType,
    projectNature,
    hasExistingCodebase,
  }) => {
    const id = `proj-${Date.now()}`;
    const newProject = {
      id,
      name: name.trim(),
      requestText: requestText.trim(),
      requestType,
      projectNature,
      hasExistingCodebase,
      status: 'in_progress',
      currentStage: 1,
      owner: 'Product Owner',
      updatedAt: 'Just now',
      createdAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      stageStatuses: createEmptyStageStatuses(),
    };

    persistProjects([newProject, ...projects]);
    return newProject;
  };

  const getProjectById = (projectId) =>
    projects.find((project) => project.id === projectId);

  const updateProject = (projectId, updater) => {
    const nextProjects = projects.map((project) =>
      project.id === projectId ? updater(project) : project
    );
    persistProjects(nextProjects);
  };

  const saveStage1Draft = (projectId, draftData) => {
    updateProject(projectId, (project) => ({
      ...project,
      requestText: draftData.requestText ?? project.requestText,
      updatedAt: 'Just now',
      stage1Data: {
        ...(project.stage1Data || {}),
        ...draftData,
        approved: false,
      },
    }));
  };

  const approveStage1 = (projectId, reportData) => {
    updateProject(projectId, (project) => {
      const nextStageStatuses = { ...(project.stageStatuses || {}) };
      nextStageStatuses[1] = 'completed';

      // Apply conservative stage adaptation suggested/confirmed in Stage 1
      const skippedStages = Array.isArray(reportData.recommendedStagesToSkip)
        ? reportData.recommendedStagesToSkip
        : [];
      for (let stageNum = 2; stageNum <= 9; stageNum += 1) {
        if (nextStageStatuses[stageNum] !== 'completed') {
          if (skippedStages.includes(stageNum)) {
            nextStageStatuses[stageNum] = 'skipped';
          } else if (nextStageStatuses[stageNum] === 'skipped') {
            nextStageStatuses[stageNum] = 'pending';
          }
        }
      }

      if (
        !nextStageStatuses[2] ||
        nextStageStatuses[2] === 'pending'
      ) {
        nextStageStatuses[2] = 'in_progress';
      }

      const nextCurrentStage = Math.max(project.currentStage || 1, 2);

      return {
        ...project,
        requestText: reportData.requestText,
        requestType: reportData.requestType,
        projectNature: reportData.projectNature,
        hasExistingCodebase: reportData.hasExistingCodebase,
        currentStage: nextCurrentStage,
        status: project.status === 'draft' ? 'in_progress' : project.status,
        updatedAt: 'Just now',
        stageStatuses: nextStageStatuses,
        stage1Data: {
          ...reportData,
          approved: true,
          approvedAt: new Date().toISOString(),
        },
      };
    });
  };

  const resetSampleData = () => {
    persistProjects(INITIAL_PROJECTS);
  };

  const metrics = useMemo(() => {
    return {
      total: projects.length,
      inProgress: projects.filter((p) => p.status === 'in_progress').length,
      completed: projects.filter((p) => p.status === 'completed').length,
      awaitingApproval: projects.filter((p) => p.status === 'awaiting_approval')
        .length,
    };
  }, [projects]);

  const value = {
    projects,
    metrics,
    searchQuery,
    setSearchQuery,
    createProject,
    getProjectById,
    saveStage1Draft,
    approveStage1,
    resetSampleData,
  };

  return (
    <ProjectContext.Provider value={value}>{children}</ProjectContext.Provider>
  );
}

export function useProjects() {
  const ctx = useContext(ProjectContext);
  if (!ctx) {
    throw new Error('useProjects must be used within a ProjectProvider');
  }
  return ctx;
}
