import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Extracts normalized { message, errors } from Axios errors.
 */
export const parseApiError = (error) => {
  const data = error?.response?.data;
  if (data && typeof data === 'object') {
    return {
      message: data.message || 'Request failed',
      errors: data.errors && typeof data.errors === 'object' ? data.errors : {},
    };
  }
  return {
    message: error?.message || 'Unable to connect to the server',
    errors: {},
  };
};

export const getEmployees = async ({ search = '', status = '' } = {}) => {
  const params = {};
  if (search.trim()) params.search = search.trim();
  if (status && status !== 'All') params.status = status;

  const { data } = await api.get('/api/employees', { params });
  return data;
};

export const getEmployeeById = async (id) => {
  const { data } = await api.get(`/api/employees/${id}`);
  return data;
};

export const createEmployee = async (payload) => {
  const { data } = await api.post('/api/employees', payload);
  return data;
};

export const updateEmployee = async (id, payload) => {
  const { data } = await api.put(`/api/employees/${id}`, payload);
  return data;
};

export const deleteEmployee = async (id) => {
  const { data } = await api.delete(`/api/employees/${id}`);
  return data;
};

