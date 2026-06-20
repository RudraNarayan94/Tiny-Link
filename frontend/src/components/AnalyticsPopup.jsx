import { useState } from "react";
import Modal from "./Modal";
import Button from "./Button";
import Badge from "./Badge";
import { Copy, QrCode, Check } from "lucide-react";
import { copyToClipboard } from "../utils/copyToClipboard";

const AnalyticsPopup = ({
  isOpen,
  onClose,
  url,
}) => {
  const [copied, setCopied] = useState(false);
  const [showQR, setShowQR] = useState(false);

  if (!url) return null;

  const handleCopy = async () => {
    const success = await copyToClipboard(url.shortUrl);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Analytics"
      size="lg"
    >
      <div className="space-y-6">
        {/* Header Section - Original & Short URL */}
        <div className="space-y-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-xs font-semibold text-gray-600 uppercase mb-1">
              Original URL
            </p>
            <a
              href={url.originalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="
                text-sm
                text-primary-600
                hover:text-primary-700
                break-all
                transition-colors
              "
            >
              {url.originalUrl}
            </a>
          </div>

          <div className="bg-primary-50 border border-primary-200 rounded-lg p-4">
            <p className="text-xs font-semibold text-primary-700 uppercase mb-3">
              Short URL
            </p>
            <div className="flex items-center gap-2 justify-between">
              <a
                href={url.shortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  font-mono
                  text-sm
                  font-semibold
                  text-primary-900
                  hover:text-primary-700
                  transition-colors
                  break-all
                "
              >
                {url.shortUrl}
              </a>
              <button
                onClick={handleCopy}
                className="
                  p-2
                  hover:bg-primary-100
                  rounded-lg
                  transition-colors
                  flex-shrink-0
                "
                title="Copy to clipboard"
              >
                {copied ? (
                  <Check className="text-green-600" size={18} />
                ) : (
                  <Copy className="text-primary-600" size={18} />
                )}
              </button>
            </div>
            {copied && (
              <p className="text-xs text-green-600 mt-2">Copied!</p>
            )}
          </div>
        </div>

        {/* KPI Cards - Google Analytics meets Stripe style */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
            <p className="text-xs font-semibold text-blue-700 uppercase mb-2">
              Total Clicks
            </p>
            <p className="text-4xl font-bold text-blue-900">
              {url.clickCount || 0}
            </p>
            <p className="text-xs text-blue-600 mt-2">
              {url.clickCount > 0 ? "↑ Recent activity" : "No clicks yet"}
            </p>
          </div>

          <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-4 border border-gray-200">
            <p className="text-xs font-semibold text-gray-700 uppercase mb-2">
              Created
            </p>
            <p className="text-lg font-semibold text-gray-900">
              {new Date(url.createdAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
              })}
            </p>
            <p className="text-xs text-gray-600 mt-2">
              {new Date(url.createdAt).toLocaleDateString("en-US", {
                year: "numeric",
              })}
            </p>
          </div>

          <div className="bg-gradient-to-br from-amber-50 to-amber-100 rounded-lg p-4 border border-amber-200">
            <p className="text-xs font-semibold text-amber-700 uppercase mb-2">
              Last Accessed
            </p>
            <p className="text-lg font-semibold text-amber-900">
              {url.lastAccessedAt
                ? new Date(url.lastAccessedAt).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })
                : "Never"}
            </p>
            <p className="text-xs text-amber-600 mt-2">
              {url.lastAccessedAt
                ? new Date(url.lastAccessedAt).toLocaleDateString("en-US", {
                    year: "numeric",
                  })
                : "N/A"}
            </p>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border border-green-200">
            <p className="text-xs font-semibold text-green-700 uppercase mb-2">
              Status
            </p>
            <Badge
              variant={url.status === "active" ? "success" : "warning"}
              size="md"
            >
              {url.status}
            </Badge>
            <p className="text-xs text-green-600 mt-2">
              {url.expirationDate
                ? `Expires: ${new Date(url.expirationDate).toLocaleDateString()}`
                : "No expiration"}
            </p>
          </div>
        </div>

        {/* QR Code Button & Preview */}
        <div className="border-t border-gray-200 pt-4">
          <button
            onClick={() => setShowQR(!showQR)}
            className="
              w-full
              px-4
              py-2.5
              border-2
              border-gray-300
              rounded-lg
              hover:border-primary-300
              hover:bg-primary-50
              transition-all
              duration-200
              flex
              items-center
              justify-center
              gap-2
              font-medium
              text-gray-700
              hover:text-primary-600
            "
          >
            <QrCode size={18} />
            {showQR ? "Hide" : "Show"} QR Code
          </button>

          {showQR && (
            <div className="mt-4 flex justify-center p-4 bg-gray-50 rounded-lg border border-gray-200">
              <div className="w-40 h-40 bg-white border-2 border-gray-300 rounded-lg flex items-center justify-center">
                <QrCode className="text-gray-400" size={60} />
              </div>
            </div>
          )}
        </div>

        {/* Footer Button */}
        <div className="flex justify-end pt-2 border-t border-gray-200">
          <Button
            variant="primary"
            size="md"
            onClick={onClose}
          >
            Close
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default AnalyticsPopup;
