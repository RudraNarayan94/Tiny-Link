import { Link } from "react-router-dom";
import { Link2, BarChart3, TrendingUp } from "lucide-react";
import Button from "../components/Button";

const LoginPage = () => {
  const handleGoogleLogin = () => {
    // Redirect to backend OAuth endpoint
    window.location.href = `${import.meta.env.VITE_API_URL || "http://localhost:3000"}/auth/google`;
  };

  return (
    <div className="min-h-screen flex overflow-hidden bg-white">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse delay-2000" />
      </div>

      {/* Left Side - Analytics Illustration */}
      <div className="hidden lg:flex lg:w-1/2 items-center justify-center p-12 relative">
        <div className="w-full max-w-md">
          {/* Mock Dashboard Card */}
          <div className="
            bg-white
            rounded-2xl
            border
            border-gray-200
            shadow-xl
            p-8
            space-y-6
            animate-float
          ">
            {/* Header */}
            <div className="flex items-center gap-3 pb-6 border-b border-gray-200">
              <div className="p-2 rounded-lg bg-primary-100">
                <BarChart3 className="text-primary-600" size={24} />
              </div>
              <div>
                <p className="font-semibold text-gray-900">Analytics Dashboard</p>
                <p className="text-xs text-gray-600">Real-time insights</p>
              </div>
            </div>

            {/* Stats */}
            <div className="space-y-4">
              <div>
                <p className="text-sm text-gray-600 mb-2">Total Clicks</p>
                <p className="text-4xl font-bold text-primary-600">24,536</p>
                <div className="flex items-center gap-2 mt-2">
                  <TrendingUp className="text-green-500" size={18} />
                  <span className="text-sm text-green-600 font-medium">↑ 28% vs last month</span>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-200">
                <p className="text-sm text-gray-600 mb-2">Top Performer</p>
                <div className="bg-primary-50 border border-primary-200 rounded-lg p-3">
                  <p className="text-sm font-medium text-primary-900">tinylink.co/promo</p>
                  <p className="text-xs text-primary-700 mt-1">12.5K clicks this week</p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="pt-4 border-t border-gray-200">
              <p className="text-xs text-gray-600">Last updated 2 minutes ago</p>
            </div>
          </div>

          {/* Floating elements */}
          <div className="absolute top-10 right-10 w-20 h-20 bg-primary-100 rounded-lg opacity-10 animate-pulse" />
          <div className="absolute bottom-10 left-10 w-32 h-32 bg-primary-100 rounded-full opacity-10 animate-pulse delay-1000" />
        </div>
      </div>

      {/* Right Side - Login Card */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 relative z-10">
        <div className="w-full max-w-md">
          {/* Logo */}
          <Link to="/" className="inline-flex items-center gap-2 mb-12">
            <div className="p-2 rounded-lg bg-primary-600 text-white">
              <Link2 size={24} />
            </div>
            <span className="text-2xl font-bold text-gray-900">TinyLink</span>
          </Link>

          {/* Card */}
          <div className="
            bg-white
            rounded-2xl
            border
            border-gray-200
            shadow-lg
            p-8
            space-y-6
          ">
            {/* Heading */}
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Welcome Back
              </h1>
              <p className="text-gray-600">
                Sign in to manage your links and analytics.
              </p>
            </div>

            {/* Google Login Button */}
            <button
              onClick={handleGoogleLogin}
              className="
                w-full
                px-6
                py-3
                rounded-lg
                bg-white
                border-2
                border-gray-300
                hover:border-gray-400
                hover:bg-gray-50
                transition-all
                duration-200
                flex
                items-center
                justify-center
                gap-3
                font-medium
                text-gray-700
                group
              "
            >
              {/* Google Icon SVG */}
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  className="text-blue-600"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  className="text-green-600"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  className="text-yellow-600"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  className="text-red-600"
                />
              </svg>
              Continue with Google
            </button>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-white text-gray-500">
                  Secure authentication
                </span>
              </div>
            </div>

            {/* Security Note */}
            <div className="
              bg-primary-50
              border
              border-primary-200
              rounded-lg
              p-4
              flex
              items-start
              gap-3
            ">
              <div className="flex-shrink-0">
                <svg className="w-5 h-5 text-primary-600 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                </svg>
              </div>
              <p className="text-sm text-primary-700">
                <span className="font-semibold">Protected by Google OAuth 2.0</span>
                <br />
                Your data is encrypted and secure.
              </p>
            </div>

            {/* Footer Link */}
            <p className="text-center text-sm text-gray-600">
              Don't have an account?{" "}
              <button
                onClick={handleGoogleLogin}
                className="text-primary-600 hover:text-primary-700 font-medium transition-colors"
              >
                Sign up with Google
              </button>
            </p>
          </div>

          {/* Bottom Note */}
          <p className="text-center text-xs text-gray-500 mt-8">
            By signing in, you agree to our{" "}
            <a href="#terms" className="text-primary-600 hover:text-primary-700 underline">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="#privacy" className="text-primary-600 hover:text-primary-700 underline">
              Privacy Policy
            </a>
          </p>
        </div>
      </div>

      {/* Add animation styles */}
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .delay-1000 {
          animation-delay: 1s;
        }
        
        .delay-2000 {
          animation-delay: 2s;
        }
      `}</style>
    </div>
  );
};

export default LoginPage;
