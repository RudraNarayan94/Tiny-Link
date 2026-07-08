import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

export function MainLayout({ children }) {
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 py-4 px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-primary">
            TinyLink
          </Link>

          {/* Right side: Login or Profile */}
          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <>
                <span className="text-sm text-slate-600">{user?.email}</span>
                <Link to="/dashboard" className="text-primary hover:text-primary/80 font-medium">
                  Dashboard
                </Link>
                <button
                  onClick={handleLogout}
                  className="btn-secondary text-sm"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link to="/login" className="btn-primary text-sm">
                Login
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm text-slate-400 mb-4">Built by Rudra</p>
          <div className="flex justify-center gap-4">
            <a href="https://linkedin.com/in/Rudra404" className="hover:text-white">LinkedIn</a>
            <a href="https://github.com/RudraNarayan94" className="hover:text-white">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}