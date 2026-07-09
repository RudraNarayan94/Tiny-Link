export function LoginCard({ onGoogleClick, isLoading }) {
  return (
    <div className="bg-white rounded-xl shadow-2xl p-8 w-full max-w-sm">
      {/* Logo/Brand */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-primary mb-2">TinyLink</h1>
        <div className="w-12 h-12 bg-primary/10 rounded-lg mx-auto"></div>
      </div>

      {/* Heading */}
      <h2 className="text-2xl font-bold text-slate-900 text-center mb-2">
        Welcome Back
      </h2>
      <p className="text-center text-slate-600 mb-8">
        Sign in to manage your links and analytics.
      </p>

      {/* Google Button */}
      <button
        onClick={onGoogleClick}
        disabled={isLoading}
        className="w-full py-3 px-4 bg-primary text-white font-semibold rounded-lg hover:bg-primary/90 transition-colors disabled:opacity-50 flex items-center justify-center gap-3 mb-6"
      >
        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
          {/* Google icon SVG */}
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
        </svg>
        {isLoading ? 'Redirecting...' : 'Continue with Google'}
      </button>

      {/* Security note */}
      <div className="text-center text-xs text-slate-500">
        <p>🔒 Protected by Google OAuth 2.0</p>
      </div>

      {/* Divider */}
      <div className="relative my-8">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-slate-200"></div>
        </div>
        <div className="relative flex justify-center text-xs">
          <span className="px-2 bg-white text-slate-500">or</span>
        </div>
      </div>

      {/* Future: Email signup placeholder */}
      <p className="text-center text-xs text-slate-500 text-sm">
        Email signup coming soon
      </p>
    </div>
  );
}