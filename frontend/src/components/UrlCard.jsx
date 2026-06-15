import { Copy, BarChart3 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import {copyToClipboard} from "../utils/copyToClipboard";
import Button from "./Button";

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
    <div className="
      bg-slate-900
      border
      border-slate-800
      rounded-2xl
      p-6
      mt-6
    ">
      <p className="text-slate-400 mb-2">
        Your short URL
      </p>

      <a
        href={shortUrl}
        target="_blank"
        className="
          text-blue-400
          break-all
          text-lg
        "
      >
        {shortUrl}
      </a>

      <div className="flex gap-3 mt-6">
        <Button onClick={handleCopy}>
          <div className="flex items-center gap-2">
            <Copy size={18} />
            Copy
          </div>
        </Button>

        <Button
          className="bg-slate-700 hover:bg-slate-600"
          onClick={() =>
            navigate(`/analytics/${shortCode}`)
          }
        >
          <div className="flex items-center gap-2">
            <BarChart3 size={18} />
            Analytics
          </div>
        </Button>
      </div>
    </div>
  );
};

export default UrlCard;