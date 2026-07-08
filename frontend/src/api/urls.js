import client from './client';

export const urlsAPI = {
  // Create short URL
  createUrl: async (longUrl, expirationDate) => {
    const response = await client.post('/', {
      long_url: longUrl,
      expiration_date: expirationDate,
    });
    return response.data;
  },

  // Get user's URLs
  getMyUrls: async () => {
    const response = await client.get('/my');
    return response.data;
  },

  // Stream analytics for a short code (SSE)
  streamAnalytics: (shortCode) => {
    const token = localStorage.getItem('authToken');
    return new EventSource(
      `${import.meta.env.VITE_API_BASE_URL}/analytics/stream/${shortCode}`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
  },

  // Delete a URL
  deleteUrl: async (shortCode) => {
    const response = await client.delete(`/${shortCode}`);
    return response.data;
  },
};