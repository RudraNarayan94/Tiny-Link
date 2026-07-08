📑 API Endpoints
🔗 URL Shortener & Analytics
POST /api/v1/ → Create a new short URL.
GET /api/v1/my → Retrieve URLs created by the authenticated user.
GET /api/v1/analytics/stream/:shortCode → real-time analytics using SSE
GET /:shortCode → Redirect to the original URL using the short code.

🔐 Authentication (/auth)
GET /api/v1/auth/google → Start Google OAuth login.
GET /api/v1/auth/google/callback → Handle Google OAuth callback, issue token, and redirect.
GET /api/v1/auth/me → Fetch authenticated user’s profile data.
POST /api/v1/auth/logout → Log out by clearing authentication cookie.