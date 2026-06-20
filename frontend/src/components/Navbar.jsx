import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Link2, Menu, X } from "lucide-react";
import Button from "./Button";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on Escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  // Close mobile menu when link is clicked
  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { label: "Features", href: "#features" },
    { label: "Pricing", href: "#pricing" },
    { label: "Analytics", href: "#analytics" },
    { label: "Docs", href: "#docs" },
  ];

  return (
    <nav
      className={`
        fixed
        top-0
        left-0
        right-0
        z-40
        transition-all
        duration-300
        ${isScrolled 
          ? "backdrop-blur-md bg-white/80 shadow-sm border-gray-200/50" 
          : "bg-white border-gray-200"
        }
        border-b
      `}
      style={{ height: "72px" }}
    >
      <div className="h-full max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 flex-shrink-0 hover:opacity-80 transition-opacity duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500 rounded"
          onClick={handleNavClick}
        >
          <div className="p-2 rounded-lg bg-primary-600 text-white shadow-sm">
            <Link2 size={20} />
          </div>
          <span className="text-lg font-bold text-gray-900 hidden sm:inline">
            TinyLink
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="
                px-4
                py-2
                text-sm
                font-medium
                text-gray-700
                hover:text-primary-600
                relative
                group
                transition-colors
                duration-200
                focus:outline-none
                focus:text-primary-600
              "
            >
              {link.label}
              <span
                className="
                  absolute
                  bottom-0
                  left-0
                  w-0
                  h-0.5
                  bg-primary-600
                  group-hover:w-full
                  focus:w-full
                  transition-all
                  duration-300
                "
              />
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link to="/login">
            <button
              className="
                px-4
                py-2
                text-sm
                font-medium
                text-gray-700
                hover:text-primary-600
                transition-colors
                duration-200
                focus:outline-none
                focus:text-primary-600
                focus:ring-2
                focus:ring-primary-500
                rounded
              "
            >
              Login
            </button>
          </Link>
          <Link to="/login">
            <Button
              variant="primary"
              size="md"
              className="whitespace-nowrap"
            >
              Get Started
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary-500"
          aria-label="Toggle menu"
          aria-expanded={isMobileMenuOpen}
        >
          {isMobileMenuOpen ? (
            <X size={24} className="text-gray-900" />
          ) : (
            <Menu size={24} className="text-gray-900" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div
          className="
            md:hidden
            absolute
            top-full
            left-0
            right-0
            bg-white
            border-b
            border-gray-200
            shadow-lg
            animate-in
            fade-in
            slide-in-from-top-2
            duration-200
            z-50
          "
        >
          <div className="px-6 py-4 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="
                  block
                  px-4
                  py-2.5
                  text-sm
                  font-medium
                  text-gray-700
                  hover:bg-gray-50
                  hover:text-primary-600
                  rounded-lg
                  transition-colors
                  duration-200
                  focus:outline-none
                  focus:bg-gray-50
                  focus:text-primary-600
                "
                onClick={handleNavClick}
              >
                {link.label}
              </a>
            ))}

            <div className="pt-2 border-t border-gray-200 mt-2 space-y-2">
              <Link
                to="/login"
                className="
                  block
                  px-4
                  py-2.5
                  text-sm
                  font-medium
                  text-gray-700
                  hover:bg-gray-50
                  hover:text-primary-600
                  rounded-lg
                  transition-colors
                  duration-200
                  focus:outline-none
                  focus:bg-gray-50
                  focus:text-primary-600
                "
                onClick={handleNavClick}
              >
                Login
              </Link>

              <Link to="/login" onClick={handleNavClick}>
                <Button
                  variant="primary"
                  size="md"
                  className="w-full"
                >
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;