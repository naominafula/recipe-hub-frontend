const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

function authHeaders() {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export const api = {
  get: async (endpoint) => {
    const headers = { ...authHeaders() };
    const response = await fetch(`${API_BASE_URL}${endpoint}`, { headers });
    if (!response.ok) throw response;
    return response.json();
  },
  post: async (endpoint, data) => {
    const headers = { 'Content-Type': 'application/json', ...authHeaders() };
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'POST',
      headers,
      body: JSON.stringify(data),
    });
    if (!response.ok) throw response;
    return response.json();
  },
  put: async (endpoint, data) => {
    const headers = { 'Content-Type': 'application/json', ...authHeaders() };
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method: 'PUT',
      headers,
      body: JSON.stringify(data),
    });
    if (!response.ok) throw response;
    return response.json();
  }
};
