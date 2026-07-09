import { Plus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function DashboardHeader({ onCreateClick, totalUrls = 0, totalClicks = 0 }) {
  const { user } = useAuth();

  return (
    <div className="bg-gradient-to-r from-primary to-accent text-white py-12 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Welcome section */}
        <div className="flex justify-between items-start mb-8">
          <div>
            <h1 className="text-4xl font-bold mb-2">Dashboard</h1>
            <p className="text-white/90">Welcome back, {user?.email}</p>
          </div>
          <button
            onClick={onCreateClick}
            className="flex items-center gap-2 px-6 py-3 bg-white text-primary font-semibold rounded-lg hover:bg-white/90 transition-colors"
          >
            <Plus className="w-5 h-5" />
            Create URL
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
            <p className="text-white/80 text-sm mb-1">Total URLs</p>
            <p className="text-3xl font-bold">{totalUrls}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
            <p className="text-white/80 text-sm mb-1">Total Clicks</p>
            <p className="text-3xl font-bold">{totalClicks}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20">
            <p className="text-white/80 text-sm mb-1">Avg Clicks/URL</p>
            <p className="text-3xl font-bold">
              {totalUrls > 0 ? (totalClicks / totalUrls).toFixed(1) : 0}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}