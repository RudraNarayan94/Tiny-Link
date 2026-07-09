import { useEffect, useState } from 'react';

export function useUrlAnalytics(shortCode) {
  const [clicks, setClicks] = useState(0);
  const [recentClicks, setRecentClicks] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!shortCode) return;

    const token = localStorage.getItem('authToken');
    const apiBase = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';

    // Create EventSource for SSE
    const eventSource = new EventSource(
      `${apiBase}/analytics/stream/${shortCode}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        
        // Update click count
        setClicks((prev) => prev + 1);
        
        // Add to recent clicks (keep last 10)
        setRecentClicks((prev) => [
          {
            id: Date.now(),
            timestamp: new Date().toLocaleTimeString(),
            ip: data.ip || 'Unknown',
            device: data.device || 'Unknown',
          },
          ...prev.slice(0, 9),
        ]);
      } catch (err) {
        console.error('Failed to parse SSE data:', err);
      }
    };

    eventSource.onerror = (err) => {
      console.error('SSE connection error:', err);
      setError('Failed to connect to analytics stream');
      eventSource.close();
    };

    // Cleanup on unmount
    return () => {
      eventSource.close();
    };
  }, [shortCode]);

  return { clicks, recentClicks, error };
}