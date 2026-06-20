import { useState } from "react";
import Modal from "./Modal";
import Button from "./Button";
import Badge from "./Badge";
import { Copy, BarChart3, Trash2 } from "lucide-react";
import { copyToClipboard } from "../utils/copyToClipboard";

const AnalyticsPopup = ({
  isOpen,
  onClose,
  url,
}) => {
  const [copied, setCopied] = useState(false);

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
      title="URL Analytics"
      size="lg"
    >
      <div className="space-y-6">
        {/* Header Section */}
        <div className="space-y-4">
          <div>
            <p className="text-sm font-medium text-gray-600 mb-1">
              Original URL
            </p>
            <a
              href={url.originalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="
                text-primary-600
                hover:text-primary-700
                break-all
                transition-colors
              "
            >
              {url.originalUrl}
            </a>
          </div>

          <div>
            <p className="text-sm font-medium text-gray-600 mb-1">
              Short URL
            </p>
            <div className="flex items-center gap-2">
              <a
                href={url.shortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  text-primary-600
                  hover:text-primary-700
                  font-mono
                  transition-colors
                "
              >
                {url.shortUrl}
              </a>
              <button
                onClick={handleCopy}
                className="
                  p-2
                  hover:bg-gray-100
                  rounded-lg
                  transition-colors
                  duration-200
                "
                title="Copy to clipboard"
              >
                <Copy size={18} className="text-gray-600" />
              </button>
            </div>
            {copied && (
              <p className="text-xs text-green-600 mt-1">Copied!</p>
            )}
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-primary-50 rounded-lg p-4">
            <p className="text-xs text-primary-600 font-medium mb-1">
              Total Clicks
            </p>
            <p className="text-3xl font-bold text-primary-900">
              {url.clickCount || 0}
            </p>
          </div>

          <div className="bg-gray-100 rounded-lg p-4">
            <p className="text-xs text-gray-600 font-medium mb-1">
              Created
            </p>
            <p className="text-sm font-semibold text-gray-900">
              {new Date(url.createdAt).toLocaleDateString()}
            </p>
          </div>

          <div className="bg-gray-100 rounded-lg p-4">
            <p className="text-xs text-gray-600 font-medium mb-1">
              Last Accessed
            </p>
            <p className="text-sm font-semibold text-gray-900">
              {url.lastAccessedAt
                ? new Date(url.lastAccessedAt).toLocaleDateString()
                : "Never"}
            </p>
          </div>

          <div className="bg-gray-100 rounded-lg p-4">
            <p className="text-xs text-gray-600 font-medium mb-1">
              Status
            </p>
            <Badge variant={url.status === "active" ? "success" : "warning"}>
              {url.status}
            </Badge>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end">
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
