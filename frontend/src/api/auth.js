import client from './client';

export const authAPI = {
  // Redirect user to Google login
  redirectToGoogle: () => {
    window.location.href = `${import.meta.env.VITE_API_BASE_URL}/auth/google`;
  },

  // Called after Google redirects back to /auth/callback
  handleGoogleCallback: async (code) => {
    const response = await client.post('/auth/google/callback', { code });
    return response.data; // Should return { token, user }
  },

  // Fetch current user profile (to verify token)
  getMe: async () => {
    const response = await client.get('/auth/me');
    return response.data;
  },

  // Logout
  logout: async () => {
    await client.post('/auth/logout');
  },
};