const API_URL = 'http://localhost:3001/api/scholarships';

const NSP_URL = 'https://scholarships.gov.in/All-Scholarships';

async function request(path = '', options = {}) {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  if (!response.ok) {
    throw new Error(`API request failed (${response.status})`);
  }

  if (response.status === 204) return null;

  return response.json();
}

export const scholarshipApi = {
  getAll: () => request(),

  create: (data) =>
    request('', {
      method: 'POST',
      body: JSON.stringify(data),
    }),

  update: (id, data) =>
    request(`/${id}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    }),

  remove: (id) =>
    request(`/${id}`, {
      method: 'DELETE',
    }),

  getOfficialPortal: () => NSP_URL,
};