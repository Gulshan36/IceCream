// API configuration
export const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001';

// Read auth token from localStorage (always fresh)
export function getAuthToken(): string | null {
  const t = localStorage.getItem('token');
  return t && t !== 'null' && t !== 'undefined' ? t : null;
}

// Helper function for API calls – automatically attaches the auth token
export const apiCall = async (endpoint: string, options?: RequestInit) => {
  const url = `${API_URL}${endpoint}`;
  const token = getAuthToken();
  const response = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options?.headers,
    },
  });
  return response;
};
