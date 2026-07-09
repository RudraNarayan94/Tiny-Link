import client from './client';

export const urlsAPI = {
  // Create short URL
  createUrl: async (longUrl, expirationDate) => {
    const response = await client.post('/', {
      long_url: longUrl,
      expiration_date: expirationDate,
    });
    return response.data; // Expect { short_code, long_url, created_at, ... }
  },

  // Get user's URLs with click counts
  getMyUrls: async () => {
    const response = await client.get('/my');
    return response.data; // Expect { urls: [...] }
  },

  // Stream analytics for a short code (SSE)
  streamAnalytics: (shortCode) => {
    const token = localStorage.getItem('authToken');
    const apiBase = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';
    
    return new EventSource(
      `${apiBase}/analytics/stream/${shortCode}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
  },

  // Delete a URL
  deleteUrl: async (shortCode) => {
    const response = await client.delete(`/${shortCode}`);
    return response.data;
  },
};