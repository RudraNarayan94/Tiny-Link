import { Link } from 'react-router-dom';

export function HeroSection({ isAuthenticated, onCreateClick }) {
  return (
    <section className="hero-gradient text-white py-24 px-6 text-center">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
          Short Links.<br />
          Powerful Analytics.
        </h1>
        
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto">
          Create branded short URLs, track clicks in real time, generate QR codes, and understand your audience.
        </p>

        {isAuthenticated ? (
          <button
            onClick={onCreateClick}
            className="px-8 py-3 bg-white text-primary font-semibold rounded-lg hover:bg-white/90 transition-colors text-lg"
          >
            Create Short URL
          </button>
        ) : (
          <Link
            to="/login"
            className="inline-block px-8 py-3 bg-white text-primary font-semibold rounded-lg hover:bg-white/90 transition-colors text-lg"
          >
            Start Shortening
          </Link>
        )}
      </div>
    </section>
  );
}