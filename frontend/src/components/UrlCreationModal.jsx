import { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { X, Check, Copy, QrCode } from 'lucide-react';

export function UrlCreationModal({ isOpen, onClose, onSubmit, isLoading = false }) {
  const [longUrl, setLongUrl] = useState('');
  const [expirationDate, setExpirationDate] = useState('');
  const [generateQr, setGenerateQr] = useState(false);
  const [shortUrl, setShortUrl] = useState(null);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  const toFullShortUrl = (value) => {
    if (!value) return '';

    if (value.startsWith('http://') || value.startsWith('https://')) {
      return value;
    }

    const apiBase = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';
    return `${apiBase}/${value.replace(/^\//, '')}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);

    // Basic validation
    if (!longUrl.trim()) {
      setError('Please enter a URL');
      return;
    }

    try {
      const result = await onSubmit({
        longUrl: longUrl.trim(),
        expirationDate: expirationDate || null,
        generateQr,
      });
      setShortUrl(toFullShortUrl(result.short_url || result.short_code));
    } catch (err) {
      setError(err.message || 'Failed to create URL');
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(shortUrl);
    setCopied(true);
    setTimeout(() => setShortUrl(null), 2000); // Reset after copy
  };

  const handleClose = () => {
    setLongUrl('');
    setExpirationDate('');
    setGenerateQr(false);
    setShortUrl(null);
    setError(null);
    setCopied(false);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay flex items-center justify-center">
      <div className="modal-panel animate-slide-in">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">
          <h2 className="text-xl font-bold">Create Short URL</h2>
          <button
            onClick={handleClose}
            className="rounded-lg p-1 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Success state */}
        {shortUrl ? (
          <div className="p-6">
            <div className="text-center mb-6">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="text-lg font-semibold mb-2">Success!</h3>
              <p className="text-slate-600 text-sm mb-4">Your short URL is ready</p>
            </div>

            <div className="bg-slate-50 p-4 rounded-lg mb-6">
              <p className="text-xs text-slate-500 mb-2">Short URL:</p>
              <p className="font-mono text-sm font-semibold break-all">{shortUrl}</p>
            </div>

            {generateQr && (
              <div className="mb-6 rounded-2xl border border-slate-200 bg-white p-4">
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <QrCode className="h-4 w-4 text-primary" />
                  QR Code
                </div>
                <div className="flex justify-center rounded-xl bg-slate-50 p-4">
                  <QRCodeSVG value={shortUrl} size={164} includeMargin level="M" />
                </div>
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={handleCopy}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 font-medium text-white hover:bg-primary/90"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied' : 'Copy URL'}
              </button>
              <button
                onClick={() => {
                  handleClose();
                  // Optionally redirect to dashboard
                }}
                className="flex-1 rounded-lg bg-slate-200 px-4 py-2 font-medium text-slate-900 hover:bg-slate-300"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          /* Form state */
          <form onSubmit={handleSubmit} className="space-y-4 p-6">
            {/* Long URL Input */}
            <div>
              <label className="block text-sm font-medium text-slate-900 mb-2">
                Your URL
              </label>
              <input
                type="url"
                value={longUrl}
                onChange={(e) => setLongUrl(e.target.value)}
                placeholder="https://example.com/long-path"
                className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>

            {/* Expiration Date */}
            <div>
              <label className="block text-sm font-medium text-slate-900 mb-2">
                Expiration Date (optional)
              </label>
              <input
                type="date"
                value={expirationDate}
                onChange={(e) => setExpirationDate(e.target.value)}
                className="w-full rounded-lg border border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
            </div>

            {/* QR Code Toggle */}
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="generateQr"
                checked={generateQr}
                onChange={(e) => setGenerateQr(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary"
              />
              <label htmlFor="generateQr" className="text-sm font-medium text-slate-900">
                Generate QR Code
              </label>
            </div>

            {/* Error message */}
            {error && (
              <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-sm text-red-800">{error}</p>
              </div>
            )}

            {/* Actions */}
            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={handleClose}
                className="flex-1 rounded-lg bg-slate-200 px-4 py-2 font-medium text-slate-900 hover:bg-slate-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 rounded-lg bg-primary px-4 py-2 font-medium text-white hover:bg-primary/90 disabled:opacity-50"
              >
                {isLoading ? 'Creating...' : 'Create Short URL'}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}