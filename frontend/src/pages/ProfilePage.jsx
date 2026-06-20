import { useState, useEffect } from "react";
import { Copy, BarChart3, Trash2, QrCode, LogOut, Plus } from "lucide-react";
import Button from "../components/Button";
import Card from "../components/Card";
import Badge from "../components/Badge";
import Table from "../components/Table";
import AnalyticsPopup from "../components/AnalyticsPopup";
import UrlCreationModal from "../components/UrlCreationModal";
import { copyToClipboard } from "../utils/copyToClipboard";

const ProfilePage = () => {
  const [user, setUser] = useState(null);
  const [urls, setUrls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUrl, setSelectedUrl] = useState(null);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setLoading(true);
        // Mock data - replace with actual API calls
        setUser({
          name: "Alex Johnson",
          email: "alex@example.com",
          avatar: "AJ",
        });

        setUrls([
          {
            id: 1,
            originalUrl: "https://example.com/very/long/url/that/needs/shortening",
            shortUrl: "https://tinylink.co/abc123",
            shortCode: "abc123",
            createdAt: "2024-01-15",
            expirationDate: "2025-01-15",
            clickCount: 1250,
            status: "active",
            lastAccessedAt: "2024-01-18",
          },
          {
            id: 2,
            originalUrl: "https://marketing.example.com/campaign/2024",
            shortUrl: "https://tinylink.co/xyz789",
            shortCode: "xyz789",
            createdAt: "2024-01-10",
            expirationDate: null,
            clickCount: 3421,
            status: "active",
            lastAccessedAt: "2024-01-18",
          },
          {
            id: 3,
            originalUrl: "https://promo.example.com/holiday-sale",
            shortUrl: "https://tinylink.co/pqr456",
            shortCode: "pqr456",
            createdAt: "2024-01-05",
            expirationDate: "2024-01-20",
            clickCount: 542,
            status: "expired",
            lastAccessedAt: "2024-01-15",
          },
        ]);
      } catch (err) {
        setError("Failed to load profile data");
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  const handleCopy = async (url) => {
    const success = await copyToClipboard(url.shortUrl);
    if (success) {
      alert("Copied to clipboard!");
    }
  };

  const handleDelete = async (url) => {
    if (window.confirm("Are you sure you want to delete this link?")) {
      setUrls(urls.filter((u) => u.id !== url.id));
    }
  };

  const handleViewAnalytics = (url) => {
    setSelectedUrl(url);
    setShowAnalytics(true);
  };

  const handleCreateSuccess = (newUrl) => {
    setUrls([
      {
        id: urls.length + 1,
        originalUrl: newUrl.originalUrl,
        shortUrl: newUrl.shortUrl,
        shortCode: newUrl.shortCode,
        createdAt: new Date().toISOString().split("T")[0],
        expirationDate: newUrl.expirationDate || null,
        clickCount: 0,
        status: "active",
        lastAccessedAt: null,
      },
      ...urls,
    ]);
  };

  const columns = [
    { key: "originalUrl", label: "Original URL", width: "25%" },
    { key: "shortUrl", label: "Short URL", width: "20%" },
    { key: "createdAt", label: "Created", width: "15%" },
    { key: "expirationDate", label: "Expires", width: "15%" },
    { key: "clickCount", label: "Clicks", width: "10%" },
    { key: "status", label: "Status", width: "10%" },
    { key: "actions", label: "Actions", width: "5%" },
  ];

  const renderCell = (row, key) => {
    if (key === "originalUrl") {
      return (
        <a
          href={row.originalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary-600 hover:text-primary-700 truncate"
          title={row.originalUrl}
        >
          {row.originalUrl}
        </a>
      );
    }

    if (key === "shortUrl") {
      return (
        <a
          href={row.shortUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary-600 hover:text-primary-700 font-mono"
        >
          {row.shortUrl.replace("https://", "")}
        </a>
      );
    }

    if (key === "createdAt") {
      return new Date(row.createdAt).toLocaleDateString();
    }

    if (key === "expirationDate") {
      return row.expirationDate
        ? new Date(row.expirationDate).toLocaleDateString()
        : "Never";
    }

    if (key === "clickCount") {
      return (
        <span className="font-semibold text-primary-600">
          {row.clickCount.toLocaleString()}
        </span>
      );
    }

    if (key === "status") {
      return (
        <Badge
          variant={row.status === "active" ? "success" : "warning"}
          size="sm"
        >
          {row.status}
        </Badge>
      );
    }

    if (key === "actions") {
      return (
        <div className="flex items-center gap-2">
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleCopy(row);
            }}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title="Copy"
          >
            <Copy size={18} className="text-gray-600" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleViewAnalytics(row);
            }}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            title="Analytics"
          >
            <BarChart3 size={18} className="text-gray-600" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              handleDelete(row);
            }}
            className="p-2 hover:bg-red-50 rounded-lg transition-colors"
            title="Delete"
          >
            <Trash2 size={18} className="text-red-600" />
          </button>
        </div>
      );
    }

    return row[key];
  };

  if (error) {
    return (
      <div className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center">
          <p className="text-red-600 mb-6">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      {/* Header Section */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Profile
            </h1>
            <p className="text-gray-600">
              Manage your links and analytics
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="primary"
              size="md"
              onClick={() => setShowCreateModal(true)}
            >
              <Plus size={18} className="mr-2" />
              Create Link
            </Button>
            <Button
              variant="ghost"
              size="md"
              onClick={() => {
                // Handle logout
                alert("Logout functionality will be implemented with auth");
              }}
            >
              <LogOut size={18} className="mr-2" />
              Logout
            </Button>
          </div>
        </div>

        {/* User Info Card */}
        {user && (
          <Card className="p-6 flex items-center gap-6">
            <div className="
              w-16
              h-16
              rounded-full
              bg-primary-600
              text-white
              font-semibold
              text-xl
              flex
              items-center
              justify-center
              flex-shrink-0
            ">
              {user.avatar}
            </div>
            <div className="flex-grow">
              <h2 className="text-xl font-semibold text-gray-900">
                {user.name}
              </h2>
              <p className="text-gray-600">{user.email}</p>
            </div>
          </Card>
        )}
      </div>

      {/* URLs Table */}
      <div>
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Your Links
          </h2>
          <p className="text-gray-600">
            {urls.length} link{urls.length !== 1 ? "s" : ""} created
          </p>
        </div>

        <Table
          columns={columns}
          data={urls}
          loading={loading}
          renderCell={renderCell}
          emptyState={
            <div className="text-center py-12">
              <p className="text-gray-600 mb-4">No links created yet</p>
              <Button
                variant="primary"
                onClick={() => setShowCreateModal(true)}
              >
                <Plus size={18} className="mr-2" />
                Create Your First Link
              </Button>
            </div>
          }
        />
      </div>

      {/* Analytics Popup */}
      <AnalyticsPopup
        isOpen={showAnalytics}
        onClose={() => setShowAnalytics(false)}
        url={selectedUrl}
      />

      {/* URL Creation Modal */}
      <UrlCreationModal
        isOpen={showCreateModal}
        onClose={() => setShowCreateModal(false)}
        onSuccess={handleCreateSuccess}
      />
    </div>
  );
};

export default ProfilePage;
