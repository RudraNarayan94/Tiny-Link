import { useState } from "react";
import Modal from "./Modal";
import Input from "./Input";
import Button from "./Button";
import Badge from "./Badge";
import { Copy, Check, Share2, QrCode } from "lucide-react";
import { copyToClipboard } from "../utils/copyToClipboard";

const UrlCreationModal = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [step, setStep] = useState("form"); // form, success
  const [longUrl, setLongUrl] = useState("");
  const [expirationDate, setExpirationDate] = useState("");
  const [generateQR, setGenerateQR] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError("");

    if (!longUrl.trim()) {
      setError("Please enter a URL");
      return;
    }

    try {
      setLoading(true);
      // Mock API call - replace with actual API
      await new Promise((resolve) => setTimeout(resolve, 800));

      const mockResult = {
        shortUrl: "https://tinylink.co/" + Math.random().toString(36).substr(2, 6),
        shortCode: Math.random().toString(36).substr(2, 6),
        originalUrl: longUrl,
        expirationDate: expirationDate,
        qrCode: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Crect fill='white' width='200' height='200'/%3E%3C/svg%3E", // Placeholder
      };

      setResult(mockResult);
      setStep("success");
      onSuccess?.(mockResult);
    } catch (err) {
      setError("Failed to create short URL");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    const success = await copyToClipboard(result.shortUrl);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: "Check out this link",
          text: `I shortened this URL: ${result.originalUrl}`,
          url: result.shortUrl,
        });
      } catch (err) {
        console.log("Share cancelled");
      }
    } else {
      handleCopy();
    }
  };

  const handleReset = () => {
    setStep("form");
    setLongUrl("");
    setExpirationDate("");
    setGenerateQR(true);
    setError("");
    setResult(null);
    setCopied(false);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleReset}
      title={step === "form" ? "Create Short URL" : undefined}
      size="md"
    >
      {step === "form" ? (
        // Form State
        <form onSubmit={handleCreate} className="space-y-6">
          {/* Long URL Input */}
          <Input
            label="Long URL"
            value={longUrl}
            onChange={(e) => setLongUrl(e.target.value)}
            placeholder="https://example.com/very/long/url"
            type="url"
            required
            error={error && !longUrl.trim() ? error : ""}
          />

          {/* Expiration Date */}
          <Input
            label="Expiration Date (Optional)"
            value={expirationDate}
            onChange={(e) => setExpirationDate(e.target.value)}
            type="date"
          />

          {/* QR Code Toggle */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setGenerateQR(!generateQR)}
              className={`
                relative
                inline-flex
                h-6
                w-11
                items-center
                rounded-full
                transition-colors
                ${generateQR ? "bg-primary-600" : "bg-gray-300"}
              `}
            >
              <span
                className={`
                  inline-block
                  h-4
                  w-4
                  transform
                  rounded-full
                  bg-white
                  transition-transform
                  ${generateQR ? "translate-x-6" : "translate-x-1"}
                `}
              />
            </button>
            <label className="text-sm font-medium text-gray-700">
              Generate QR Code
            </label>
          </div>

          {/* Error Message */}
          {error && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-700 text-sm">{error}</p>
            </div>
          )}

          {/* Footer Buttons */}
          <div className="flex gap-3 justify-end pt-4 border-t border-gray-200">
            <Button
              type="button"
              variant="ghost"
              size="md"
              onClick={handleReset}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="primary"
              size="md"
              disabled={loading}
            >
              {loading ? "Creating..." : "Create Short URL"}
            </Button>
          </div>
        </form>
      ) : (
        // Success State
        <div className="space-y-6 text-center">
          {/* Success Checkmark */}
          <div className="flex justify-center">
            <div className="
              relative
              w-20
              h-20
              flex
              items-center
              justify-center
              animate-pulse
            ">
              <div className="
                absolute
                inset-0
                bg-green-100
                rounded-full
                animate-ping
                opacity-75
              "/>
              <div className="
                relative
                w-20
                h-20
                bg-green-100
                rounded-full
                flex
                items-center
                justify-center
              ">
                <Check className="text-green-600" size={40} />
              </div>
            </div>
          </div>

          {/* Success Message */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Link Created!
            </h3>
            <p className="text-gray-600">
              Your short URL is ready to share
            </p>
          </div>

          {/* Short URL Display */}
          <div className="bg-primary-50 border border-primary-200 rounded-lg p-6">
            <p className="text-sm text-primary-700 font-medium mb-2">
              Your Short URL
            </p>
            <div className="flex items-center gap-2 justify-between">
              <a
                href={result.shortUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  font-mono
                  text-lg
                  font-semibold
                  text-primary-900
                  break-all
                  hover:text-primary-700
                  transition-colors
                "
              >
                {result.shortUrl}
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
                  <Check className="text-green-600" size={20} />
                ) : (
                  <Copy className="text-primary-600" size={20} />
                )}
              </button>
            </div>
            {copied && (
              <p className="text-xs text-green-600 mt-2">Copied to clipboard!</p>
            )}
          </div>

          {/* QR Code Preview */}
          {generateQR && (
            <div className="bg-gray-100 rounded-lg p-6 flex justify-center">
              <div className="w-32 h-32 bg-white border-2 border-gray-300 rounded-lg flex items-center justify-center">
                <QrCode className="text-gray-400" size={40} />
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-3 justify-center pt-4 border-t border-gray-200">
            <Button
              variant="outline"
              size="md"
              onClick={handleShare}
            >
              <Share2 size={18} className="mr-2" />
              Share
            </Button>
            <Button
              variant="primary"
              size="md"
              onClick={handleReset}
            >
              Create Another
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
};

export default UrlCreationModal;
