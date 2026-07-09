import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ProtectedRoute } from '../components/ProtectedRoute';
import { DashboardHeader } from '../components/DashboardHeader';
import { UrlTable } from '../components/UrlTable';
import { UrlCreationModal } from '../components/UrlCreationModal';
import { AnalyticsModal } from '../components/AnalyticsModal';
import { urlsAPI } from '../api/urls';

export function Dashboard() {
  const navigate = useNavigate();
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isAnalyticsOpen, setIsAnalyticsOpen] = useState(false);
  const [selectedUrl, setSelectedUrl] = useState(null);
  const [isCreating, setIsCreating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Fetch user's URLs on mount
  useEffect(() => {
    fetchUrls();
  }, []);

  const fetchUrls = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await urlsAPI.getMyUrls();
      setUrls(data.urls || []); // Expect { urls: [...] }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load URLs');
      console.error('Error fetching URLs:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateUrl = async (formData) => {
    setIsCreating(true);
    try {
      const result = await urlsAPI.createUrl(
        formData.longUrl,
        formData.expirationDate
      );
      setUrls((prev) => [result, ...prev]); // Add new URL to top
      setIsModalOpen(false);
      return result;
    } catch (err) {
      throw err;
    } finally {
      setIsCreating(false);
    }
  };

  const handleDeleteUrl = async (shortCode) => {
    setIsDeleting(true);
    try {
      await urlsAPI.deleteUrl(shortCode);
      setUrls((prev) => prev.filter((url) => url.short_code !== shortCode));
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete URL');
    } finally {
      setIsDeleting(false);
    }
  };

  const handleShowAnalytics = (url) => {
    setSelectedUrl(url);
    setIsAnalyticsOpen(true);
  };

  // Calculate stats
  const totalClicks = urls.reduce((sum, url) => sum + (url.clicks || 0), 0);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <DashboardHeader
        onCreateClick={() => setIsModalOpen(true)}
        totalUrls={urls.length}
        totalClicks={totalClicks}
      />

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Error message */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-800">{error}</p>
            <button
              onClick={fetchUrls}
              className="mt-2 text-sm text-red-600 hover:text-red-700 font-medium"
            >
              Try again
            </button>
          </div>
        )}

        {/* Loading state */}
        {loading ? (
          <div className="flex justify-center py-12">
            <div className="text-slate-600">Loading your URLs...</div>
          </div>
        ) : (
          /* URL Table */
          <div className="card">
            <UrlTable
              urls={urls}
              onDelete={handleDeleteUrl}
              onAnalytics={handleShowAnalytics}
              isLoading={isDeleting}
            />
          </div>
        )}
      </div>

      {/* URL Creation Modal */}
      <UrlCreationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleCreateUrl}
        isLoading={isCreating}
      />

      {/* Analytics Modal */}
      <AnalyticsModal
        isOpen={isAnalyticsOpen}
        onClose={() => setIsAnalyticsOpen(false)}
        url={selectedUrl}
      />
    </div>
  );
}