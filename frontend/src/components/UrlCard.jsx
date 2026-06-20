import { Copy, BarChart3, QrCode } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {copyToClipboard} from "../utils/copyToClipboard";
import Button from "./Button";
import Card from "./Card";

const UrlCard = ({
  shortUrl,
  shortCode,
}) => {
  const navigate = useNavigate();

  const handleCopy = async () => {
    const copied = await copyToClipboard(shortUrl);

    if (copied) {
      alert("Copied to clipboard");
    }
  };

  return (
    <Card className="p-6 border-2 border-primary-200">
      <div className="space-y-4">
        <div>
          <p className="text-sm font-medium text-gray-600 mb-1">
            Your Short URL
          </p>
          <a
            href={shortUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="
              text-lg
              font-semibold
              text-primary-600
              break-all
              hover:text-primary-700
              transition-colors
              duration-200
            "
          >
            {shortUrl}
          </a>
        </div>

        <div className="grid grid-cols-3 gap-3 pt-4 border-t border-gray-200">
          <Button
            variant="primary"
            size="md"
            onClick={handleCopy}
            className="col-span-1"
          >
            <Copy size={18} />
          </Button>

          <Button
            variant="outline"
            size="md"
            className="col-span-1"
          >
            <QrCode size={18} />
          </Button>

          <Button
            variant="ghost"
            size="md"
            onClick={() =>
              navigate(`/analytics/${shortCode}`)
            }
            className="col-span-1"
          >
            <BarChart3 size={18} />
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default UrlCard;