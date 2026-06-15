import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {getAnalytics} from "../api/urlApi";
import AnalyticsCard from "../components/AnalyticsCard";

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
      <div className="text-center py-20">
        Loading analytics...
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20 text-red-400">
        {error}
      </div>
    );
  }

  return (
    <div className="
      max-w-3xl
      mx-auto
      px-6
      py-20
    ">
      <AnalyticsCard analytics={analytics} />
    </div>
  );
};

export default AnalyticsPage;