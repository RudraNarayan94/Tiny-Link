import client from './client';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';
const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID;

export const authAPI = {
  // Redirect user to Google login
  redirectToGoogle: () => {
    const redirectUri = `${window.location.origin}/auth/callback`;
    const params = new URLSearchParams({
      client_id: GOOGLE_CLIENT_ID,
      redirect_uri: redirectUri,
      response_type: 'code',
      scope: 'openid email profile',
    });
    window.location.href = `https://accounts.google.com/o/oauth2/v2/auth?${params}`;
  },

  // Exchange Google code for our token
  handleGoogleCallback: async (code) => {
    const redirectUri = `${window.location.origin}/auth/callback`;
    const response = await client.post('/auth/google/callback', {
      code,
      redirect_uri: redirectUri,
    });
    return response.data; // { token, user }
  },

  // Fetch current user profile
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