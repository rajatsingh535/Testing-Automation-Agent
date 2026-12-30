const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';

class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.status = status;
    this.data = data;
  }
}

async function fetchAPI(endpoint, options = {}) {
  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers
  };

  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers
  });

  const data = await response.json();

  if (!response.ok) {
    throw new ApiError(data.error || 'An error occurred', response.status, data);
  }

  return data;
}

export const api = {
  // Auth
  signup: (userData) => fetchAPI('/api/auth/signup', {
    method: 'POST',
    body: JSON.stringify(userData)
  }),

  login: (credentials) => fetchAPI('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify(credentials)
  }),

  // Projects
  getProjects: () => fetchAPI('/api/projects'),

  getProject: (id) => fetchAPI(`/api/projects/${id}`),

  createProject: (projectData) => fetchAPI('/api/projects', {
    method: 'POST',
    body: JSON.stringify(projectData)
  }),

  updateProject: (id, projectData) => fetchAPI(`/api/projects/${id}`, {
    method: 'PUT',
    body: JSON.stringify(projectData)
  }),

  deleteProject: (id) => fetchAPI(`/api/projects/${id}`, {
    method: 'DELETE'
  }),

  // Test Plans
  getTestPlan: (projectId) => fetchAPI(`/api/projects/${projectId}/test-plan`),

  updateTestPlan: (projectId, planData) => fetchAPI(`/api/projects/${projectId}/test-plan`, {
    method: 'PUT',
    body: JSON.stringify(planData)
  }),

  generateTestPlan: (projectId) => fetchAPI(`/api/projects/${projectId}/test-plan/generate`, {
    method: 'POST'
  }),

  // Test Execution
  getRuns: (projectId) => fetchAPI(`/api/projects/${projectId}/runs`),

  getRun: (runId) => fetchAPI(`/api/runs/${runId}`),

  startRun: (projectId, selectedTests = []) => fetchAPI(`/api/projects/${projectId}/runs`, {
    method: 'POST',
    body: JSON.stringify({ selectedTests })
  }),

  getResults: (runId) => fetchAPI(`/api/runs/${runId}/results`),

  // Bugs
  getBugs: (projectId) => fetchAPI(`/api/projects/${projectId}/bugs`),

  createBug: (bugData) => fetchAPI('/api/bugs', {
    method: 'POST',
    body: JSON.stringify(bugData)
  }),

  updateBug: (bugId, bugData) => fetchAPI(`/api/bugs/${bugId}`, {
    method: 'PUT',
    body: JSON.stringify(bugData)
  })
};

export { ApiError };
