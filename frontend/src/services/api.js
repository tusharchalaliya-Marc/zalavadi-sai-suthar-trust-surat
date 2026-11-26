const API_BASE = '/api';

export const getAuthToken = () => localStorage.getItem('samaj_token');
export const setAuthToken = (token) => {
  if (token) {
    localStorage.setItem('samaj_token', token);
  } else {
    localStorage.removeItem('samaj_token');
  }
};

export const apiRequest = async (endpoint, options = {}) => {
  const token = getAuthToken();
  const headers = {
    'Content-Type': 'application/json',
    ...(token && { Authorization: `Bearer ${token}` }),
    ...options.headers,
  };

  // If body is FormData, delete Content-Type to let browser set boundary
  if (options.body instanceof FormData) {
    delete headers['Content-Type'];
  }

  const url = `${API_BASE}${endpoint}`;
  try {
    const response = await fetch(url, {
      ...options,
      headers,
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const errorMessage = data.message || `API Error (${response.status})`;
      const error = new Error(errorMessage);
      error.status = response.status;
      error.data = data;
      throw error;
    }

    return data;
  } catch (err) {
    throw err;
  }
};

export const api = {
  get: (endpoint, params = {}) => {
    const query = new URLSearchParams();
    Object.keys(params).forEach(k => {
      if (params[k] !== undefined && params[k] !== null && params[k] !== '') {
        query.append(k, params[k]);
      }
    });
    const qs = query.toString();
    return apiRequest(qs ? `${endpoint}?${qs}` : endpoint, { method: 'GET' });
  },

  post: (endpoint, body = {}) => {
    return apiRequest(endpoint, {
      method: 'POST',
      body: body instanceof FormData ? body : JSON.stringify(body),
    });
  },

  put: (endpoint, body = {}) => {
    return apiRequest(endpoint, {
      method: 'PUT',
      body: body instanceof FormData ? body : JSON.stringify(body),
    });
  },

  delete: (endpoint) => {
    return apiRequest(endpoint, { method: 'DELETE' });
  },

  upload: (file) => {
    const formData = new FormData();
    formData.append('image', file);
    return apiRequest('/upload', {
      method: 'POST',
      body: formData,
    });
  },

  uploadMultiple: (files) => {
    const formData = new FormData();
    Array.from(files).forEach((f) => formData.append('files', f));
    return apiRequest('/upload/multiple', {
      method: 'POST',
      body: formData,
    });
  }
};
