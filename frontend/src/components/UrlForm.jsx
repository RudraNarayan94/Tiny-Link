import { useState } from "react";
import Input from "./Input";
import Button from "./Button";
import UrlCard from "./UrlCard";

import {createShortUrl} from "../api/urlApi";

const UrlForm = () => {
  const [longUrl, setLongUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!longUrl.trim()) {
      setError("Please enter a URL");
      return;
    }
    try {
      setLoading(true);
      const data = await createShortUrl(longUrl);
      setResult(data);
      setLongUrl("");
    } catch (error) {
      setError(
        error.response?.data?.message ||
        "Failed to create short URL"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full space-y-4">
      <form
        onSubmit={handleSubmit}
        className="space-y-4"
      >
        <Input
          value={longUrl}
          onChange={(e) =>
            setLongUrl(e.target.value)
          }
          placeholder="Paste your long URL here..."
          type="url"
          label="Long URL"
        />

        {error && (
          <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700 text-sm">
              {error}
            </p>
          </div>
        )}

        <Button
          type="submit"
          disabled={loading}
          variant="primary"
          size="lg"
          className="w-full"
        >
          {loading
            ? "Creating..."
            : "Shorten URL"}
        </Button>
      </form>

      {result && (
        <UrlCard
          shortUrl={result.shortUrl}
          shortCode={result.shortCode}
        />
      )}
    </div>
  );
};

export default UrlForm;