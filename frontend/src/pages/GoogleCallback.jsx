import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { authAPI } from '../api/auth';
import { useAuth } from '../context/AuthContext';

export function GoogleCallback() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [searchParams] = useSearchParams();
  const [error, setError] = useState(null);

  useEffect(() => {
    const handleCallback = async () => {
      try {
        const code = searchParams.get('code');
        const error = searchParams.get('error');

        // Handle Google OAuth errors
        if (error) {
          setError(`Google auth failed: ${error}`);
          setTimeout(() => navigate('/login'), 3000);
          return;
        }

        if (!code) {
          setError('No authorization code received');
          setTimeout(() => navigate('/login'), 3000);
          return;
        }

        // Exchange code for token
        const response = await authAPI.handleGoogleCallback(code);

        // Expect: { token: string, user: { id, email, name, ... } }
        if (response.token && response.user) {
          login(response.token, response.user);
          navigate('/dashboard');
        } else {
          setError('Invalid response from server');
          setTimeout(() => navigate('/login'), 3000);
        }
      } catch (err) {
        console.error('Google callback error:', err);
        setError(
          err.response?.data?.message || 'Authentication failed. Please try again.'
        );
        setTimeout(() => navigate('/login'), 3000);
      }
    };

    handleCallback();
  }, [searchParams, navigate, login]);

  return (
    <div className="flex items-center justify-center h-screen bg-slate-50">
      <div className="text-center">
        {error ? (
          <div className="text-red-600">
            <p className="text-lg font-semibold mb-2">⚠️ Error</p>
            <p>{error}</p>
            <p className="text-sm text-slate-600 mt-4">Redirecting to login...</p>
          </div>
        ) : (
          <div>
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-lg font-semibold text-slate-900">Authenticating...</p>
            <p className="text-sm text-slate-600">Please wait while we set up your account</p>
          </div>
        )}
      </div>
    </div>
  );
}