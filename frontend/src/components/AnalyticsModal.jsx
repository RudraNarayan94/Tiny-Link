import { useState } from 'react';
import { X, Copy, Check } from 'lucide-react';
import { useUrlAnalytics } from '../hooks/useUrlAnalytics';

export function AnalyticsModal({ isOpen, onClose, url }) {
  const [copied, setCopied] = useState(false);
  const { clicks, recentClicks, error } = useUrlAnalytics(url?.shortCode);

  if (!isOpen || !url) return null;

  const fullShortUrl = `${import.meta.env.VITE_API_SERVER_URL || 'http://localhost:8000'}/${url.shortCode}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(fullShortUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="modal-overlay flex items-center justify-center">
      <div className="modal-panel max-h-[80vh] overflow-y-auto animate-slide-in">
        {/* Header */}
        <div className="sticky top-0 flex items-center justify-between border-b border-slate-200 bg-white px-6 py-5">
          <h2 className="text-lg font-bold">Analytics</h2>
          <button
            onClick={onClose}
            className="rounded-lg p-1 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="space-y-6 p-6">
          {/* Short URL Section */}
          <div>
            <p className="text-xs font-medium text-slate-500 mb-2">Short URL</p>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={fullShortUrl}
                readOnly
                className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded text-sm font-mono"
              />
              <button
                onClick={handleCopy}
                className="rounded-lg p-2 transition-colors hover:bg-slate-100"
              >
                {copied ? (
                  <Check className="w-5 h-5 text-green-600" />
                ) : (
                  <Copy className="w-5 h-5 text-slate-600" />
                )}
              </button>
            </div>
          </div>

          {/* Original URL */}
          <div>
            <p className="text-xs font-medium text-slate-500 mb-2">Original URL</p>
            <a
              href={url.longUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline text-sm break-all"
            >
              {url.longUrl}
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50 rounded-lg">
              <p className="text-xs text-slate-500 mb-1">Total Clicks</p>
              <p className="text-2xl font-bold text-primary">{clicks}</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-lg">
              <p className="text-xs text-slate-500 mb-1">Created</p>
              <p className="text-sm font-semibold">
                {new Date(url.createdAt).toLocaleDateString()}
              </p>
            </div>
          </div>

          {/* Error state */}
          {error && (
            <div className="p-3 bg-amber-50 border border-amber-200 rounded">
              <p className="text-xs text-amber-800">{error}</p>
            </div>
          )}

          {/* Recent clicks */}
          <div>
            <p className="text-xs font-medium text-slate-500 mb-3">Recent Clicks</p>
            {recentClicks.length === 0 ? (
              <p className="text-sm text-slate-500">No clicks yet</p>
            ) : (
              <div className="space-y-2">
                {recentClicks.map((click) => (
                  <div key={click?.id} className="p-3 bg-slate-50 rounded text-sm">
                    <p className="text-xs text-slate-500">{click?.timestamp}</p>
                    <p className="font-medium text-slate-900">{click?.device}</p>
                    <p className="text-xs text-slate-600">{click?.ip}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}