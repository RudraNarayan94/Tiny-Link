import { useState } from 'react';
import { authAPI } from '../api/auth';
import { LoginCard } from '../components/LoginCard';
import { AnalyticsIllustration } from '../components/AnalyticsIllustration';

export function Login() {
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleLogin = () => {
    setIsLoading(true);
    authAPI.redirectToGoogle();
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.28),transparent_32%),radial-gradient(circle_at_80%_20%,rgba(139,92,246,0.22),transparent_26%),linear-gradient(135deg,#020617_0%,#0f172a_48%,#111827_100%)]" />
      <div className="absolute -left-24 top-12 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute right-0 top-1/3 h-80 w-80 rounded-full bg-accent/20 blur-3xl" />
      <div className="absolute bottom-0 left-1/4 h-56 w-56 rounded-full bg-cyan-400/10 blur-3xl" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl items-center px-6 py-12">
        <div className="grid w-full grid-cols-1 items-center gap-12 lg:grid-cols-2">
          {/* Left side: Illustration (hidden on mobile) */}
          <div className="hidden lg:block">
            <AnalyticsIllustration />
          </div>

          {/* Right side: Login card */}
          <div className="flex justify-center">
            <LoginCard onGoogleClick={handleGoogleLogin} isLoading={isLoading} />
          </div>
        </div>
      </div>
    </div>
  );
}