/**
 * Service File containg utility functions for Handling Workflow Persistence
 */

export interface WorkflowData {
  nodes: any[];
  edges: any[];
  workflowName?: string;
  createdAt?: string;
  lastModified?: string;
  id?: string;
}

export interface WorkflowMeta {
  id: string;
  title: string;
  createdAt: string;
  lastModified: string;
}

const INDEX_KEY = 'workflowsIndex';
const WORKFLOW_PREFIX = 'workflow:';

export const saveWorkflowToLocalStorage = (
  workflowData: WorkflowData,
  key: string = 'currentWorkflow'
) => {
  try {
    const dataToSave = {
      ...workflowData,
      lastModified: new Date().toISOString(),
    };
    localStorage.setItem(key, JSON.stringify(dataToSave));
    return true;
  } catch (error) {
    console.error('Error saving workflow to localStorage:', error);
    return false;
  }
};

export const loadWorkflowFromLocalStorage = (
  key: string = 'currentWorkflow'
): WorkflowData | null => {
  try {
    const savedData = localStorage.getItem(key);
    if (savedData) {
      return JSON.parse(savedData);
    }
    return null;
  } catch (error) {
    console.error('Error loading workflow from localStorage:', error);
    return null;
  }
};

export const exportWorkflowAsJSON = (
  workflowData: WorkflowData,
  filename: string = 'workflow.json'
) => {
  try {
    const dataStr = JSON.stringify(workflowData, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });

    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;

    document.body.appendChild(link);
    link.click();

    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    return true;
  } catch (error) {
    console.error('Error exporting workflow as JSON:', error);
    return false;
  }
};

export const importWorkflowFromJSON = (file: File): Promise<WorkflowData | null> => {
  return new Promise((resolve) => {
    try {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const jsonData = JSON.parse(event.target?.result as string);
          resolve(jsonData);
        } catch (error) {
          console.error('Error parsing JSON file:', error);
          resolve(null);
        }
      };
      reader.onerror = () => {
        console.error('Error reading file');
        resolve(null);
      };
      reader.readAsText(file);
    } catch (error) {
      console.error('Error importing workflow from JSON:', error);
      resolve(null);
    }
  });
};

export const clearWorkflowFromLocalStorage = (key: string = 'currentWorkflow') => {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error('Error clearing workflow from localStorage:', error);
    return false;
  }
};

const readIndex = (): WorkflowMeta[] => {
  try {
    const raw = localStorage.getItem(INDEX_KEY);
    return raw ? (JSON.parse(raw) as WorkflowMeta[]) : [];
  } catch {
    return [];
  }
};

const writeIndex = (index: WorkflowMeta[]) => {
  try {
    localStorage.setItem(INDEX_KEY, JSON.stringify(index));
  } catch (e) {
    console.error('Failed to write index', e);
  }
};

const genId = () => `wf_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;

export const createOrUpdateWorkflow = (title: string, data: WorkflowData, id?: string): string => {
  const now = new Date().toISOString();
  const workflowId = id || data.id || genId();
  const payload: WorkflowData = {
    ...data,
    id: workflowId,
    workflowName: title,
    lastModified: now,
    createdAt: data.createdAt || now,
  };

  localStorage.setItem(WORKFLOW_PREFIX + workflowId, JSON.stringify(payload));

  const index = readIndex();
  const existingIdx = index.findIndex((m) => m.id === workflowId);
  const meta: WorkflowMeta = {
    id: workflowId,
    title,
    createdAt: payload.createdAt!,
    lastModified: payload.lastModified!,
  };
  if (existingIdx >= 0) index[existingIdx] = meta;
  else index.unshift(meta);
  writeIndex(index);

  return workflowId;
};

export const getWorkflowById = (id: string): WorkflowData | null => {
  try {
    const raw = localStorage.getItem(WORKFLOW_PREFIX + id);
    return raw ? (JSON.parse(raw) as WorkflowData) : null;
  } catch {
    return null;
  }
};

export const listWorkflows = (): WorkflowMeta[] => readIndex();

export const deleteWorkflow = (id: string) => {
  try {
    localStorage.removeItem(WORKFLOW_PREFIX + id);
    const index = readIndex().filter((m) => m.id !== id);
    writeIndex(index);
    return true;
  } catch {
    return false;
  }
};

export const exportWorkflowById = (id: string) => {
  const data = getWorkflowById(id);
  if (!data) return false;
  const filename = `${data.workflowName || 'workflow'}_${id}.json`;
  return exportWorkflowAsJSON(data, filename);
};
