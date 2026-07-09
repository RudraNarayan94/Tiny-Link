import { useState } from "react";
import { Copy, Check, Trash2, BarChart3 } from "lucide-react";

export function UrlTable({
  urls,
  onDelete,
  onAnalytics,
  isLoading = false,
}) {
  const [copiedId, setCopiedId] = useState(null);
  const apiBase = import.meta.env.VITE_API_BASE_URL || "http://localhost:8000";

  const handleCopy = async (shortCode) => {
    try {
      const fullUrl = `${apiBase}/${shortCode}`;

      await navigator.clipboard.writeText(fullUrl);

      setCopiedId(shortCode);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (error) {
      console.error("Failed to copy URL:", error);
    }
  };

  const handleDelete = (shortCode) => {
    if (window.confirm("Are you sure you want to delete this URL?")) {
      onDelete(shortCode);
    }
  };

  if (urls.length === 0) {
    return (
      <div className="py-12 text-center">
        <p className="mb-4 text-slate-600">No URLs created yet.</p>
        <p className="text-sm text-slate-500">
          Click "Create Short URL" in the header to get started!
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="space-y-4 md:hidden">
        {urls.map((url) => (
          <div
            key={url.short_code}
            onClick={() => onAnalytics(url)}
            className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-slate-300 hover:shadow-md"
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Short URL</p>
                <code className="mt-1 block font-mono text-sm font-semibold text-indigo-600">
                  {url.short_code}
                </code>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                {url.expiration_date ? 'Expiring' : 'Active'}
              </span>
            </div>

            <a
              href={url.long_url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="mb-4 block break-all text-sm text-slate-600 hover:text-indigo-600 hover:underline"
            >
              {url.long_url}
            </a>

            <div className="grid grid-cols-2 gap-3 text-sm text-slate-600">
              <div>
                <p className="text-xs text-slate-500">Created</p>
                <p className="font-medium text-slate-900">
                  {url.created_at ? new Date(url.created_at).toLocaleDateString() : '—'}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500">Expires</p>
                <p className="font-medium text-slate-900">
                  {url.expiration_date ? new Date(url.expiration_date).toLocaleDateString() : 'Never'}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <button
                title="Copy URL"
                onClick={(e) => {
                  e.stopPropagation();
                  handleCopy(url.short_code);
                }}
                className="rounded-lg p-2 transition-colors hover:bg-slate-100"
              >
                {copiedId === url.short_code ? (
                  <Check className="h-4 w-4 text-green-600" />
                ) : (
                  <Copy className="h-4 w-4 text-slate-600" />
                )}
              </button>

              <button
                title="View analytics"
                onClick={(e) => {
                  e.stopPropagation();
                  onAnalytics(url);
                }}
                className="rounded-lg p-2 transition-colors hover:bg-slate-100"
              >
                <BarChart3 className="h-4 w-4 text-slate-600" />
              </button>

              <button
                title="Delete URL"
                disabled={isLoading}
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete(url.short_code);
                }}
                className="rounded-lg p-2 transition-colors hover:bg-red-100 disabled:opacity-50"
              >
                <Trash2 className="h-4 w-4 text-red-600" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="hidden overflow-x-auto md:block">
        <table className="w-full">
        <thead>
          <tr className="border-b border-slate-200">
            <th className="px-4 py-3 text-left font-semibold text-slate-900">
              Short URL
            </th>
            <th className="px-4 py-3 text-left font-semibold text-slate-900">
              Original URL
            </th>
            <th className="px-4 py-3 text-left font-semibold text-slate-900">
              Created
            </th>
            <th className="px-4 py-3 text-left font-semibold text-slate-900">
              Expires
            </th>
            <th className="px-4 py-3 text-center font-semibold text-slate-900">
              Actions
            </th>
          </tr>
        </thead>

        <tbody>
          {urls.map((url) => (
            <tr
              key={url.short_code}
              onClick={() => onAnalytics(url)}
              className="cursor-pointer border-b border-slate-200 transition-colors hover:bg-slate-50"
            >
              <td className="px-4 py-4">
                <code className="font-mono text-sm font-semibold text-indigo-600">
                  {url.short_code}
                </code>
              </td>

              <td className="px-4 py-4">
                <a
                  href={url.long_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="block max-w-xs truncate text-sm text-slate-600 hover:text-indigo-600 hover:underline"
                >
                  {url.long_url}
                </a>
              </td>

              <td className="px-4 py-4 text-sm text-slate-600">
                {url.created_at
                  ? new Date(url.created_at).toLocaleDateString()
                  : "—"}
              </td>

              <td className="px-4 py-4 text-sm text-slate-600">
                {url.expiration_date
                  ? new Date(url.expiration_date).toLocaleDateString()
                  : "Never"}
              </td>

              <td className="px-4 py-4">
                <div className="flex items-center justify-center gap-2">
                  <button
                    title="Copy URL"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCopy(url.short_code);
                    }}
                    className="rounded-lg p-2 transition-colors hover:bg-slate-200"
                  >
                    {copiedId === url.short_code ? (
                      <Check className="h-4 w-4 text-green-600" />
                    ) : (
                      <Copy className="h-4 w-4 text-slate-600" />
                    )}
                  </button>

                  <button
                    title="View analytics"
                    onClick={(e) => {
                      e.stopPropagation();
                      onAnalytics(url);
                    }}
                    className="rounded-lg p-2 transition-colors hover:bg-slate-200"
                  >
                    <BarChart3 className="h-4 w-4 text-slate-600" />
                  </button>

                  <button
                    title="Delete URL"
                    disabled={isLoading}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDelete(url.short_code);
                    }}
                    className="rounded-lg p-2 transition-colors hover:bg-red-100 disabled:opacity-50"
                  >
                    <Trash2 className="h-4 w-4 text-red-600" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
        </table>
      </div>
    </div>
  );
}