import client from './client';

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api/v1';

export const authAPI = {
  // Redirect to backend, Passport takes over
  redirectToGoogle: () => {
    window.location.href = `${API_BASE_URL}/auth/google`;
  },

  // Fetch current user
  getMe: async () => {
    const response = await client.get('/auth/me');
    return response.data;
  },

  // Logout
  logout: async () => {
    try {
      await client.post('/auth/logout');
    } catch (err) {
      console.error('Logout error:', err);
    }
  },
};