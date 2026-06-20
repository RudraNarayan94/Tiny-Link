import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import {getAnalytics} from "../api/urlApi";
import AnalyticsCard from "../components/AnalyticsCard";
import Button from "../components/Button";
import { ArrowLeft } from "lucide-react";

const AnalyticsPage = () => {
  const { shortCode } = useParams();
  const [analytics, setAnalytics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAnalytics = async () => {
      try {
        const data = await getAnalytics(shortCode);
        setAnalytics(data);
      } 
      catch (error) {
        setError(
          error.response?.data?.message ||
          "Failed to load analytics"
        );
      } 
      finally {
        setLoading(false);
      }
    };
    
    fetchAnalytics();
  }, [shortCode]);

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-20">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mb-4" />
          <p className="text-gray-600">Loading analytics...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-20">
        <div className="text-center">
          <p className="text-red-600 mb-6">{error}</p>
          <Link to="/">
            <Button variant="primary">
              Back to Home
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <Link to="/" className="inline-block mb-8">
        <Button variant="ghost" size="md">
          <ArrowLeft size={18} className="mr-2" />
          Back
        </Button>
      </Link>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Analytics
        </h1>
        <p className="text-gray-600">
          Detailed performance metrics for your short link
        </p>
      </div>

      {analytics && <AnalyticsCard analytics={analytics} />}
    </div>
  );
};

export default AnalyticsPage;