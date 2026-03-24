import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X, Phone } from "lucide-react";
import logo from "../../assests/NEGO TRIMS.png";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Practice Areas", path: "/practice-areas" },
  { label: "Our Team", path: "/team" },
  { label: "Contact", path: "/contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-navy/95 backdrop-blur-sm shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-12 h-12 rounded-lg bg-gold flex items-center justify-center">
              <img
                src={logo}
                alt="katenathan & Partners Logo"
                className="w-10 h-10 object-contain"
              />
            </div>
            <div className="text-white">
              <span
                className="tracking-wide"
                style={{
                  fontFamily: "var(--font-heading)",
                  fontWeight: 600,
                  fontSize: "1.15rem",
                }}
              >
                katenathan
              </span>
              <span
                className="text-gold text-xs block -mt-1 tracking-widest uppercase"
                style={{ fontFamily: "var(--font-body)", fontSize: "0.6rem" }}
              >
                & Partners
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm tracking-wide transition-colors hover:text-gold ${
                  location.pathname === link.path
                    ? "text-gold"
                    : "text-white/80"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="bg-gold text-navy px-5 py-2.5 rounded-md text-sm tracking-wide hover:bg-gold/90 transition-colors"
            >
              Book a Consultation
            </Link>
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-white p-2"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-navy/98 backdrop-blur-sm border-t border-white/10">
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`block py-2 text-sm tracking-wide ${
                  location.pathname === link.path
                    ? "text-gold"
                    : "text-white/80"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <Link
              to="/contact"
              className="block bg-gold text-navy px-5 py-3 rounded-md text-sm tracking-wide text-center mt-4"
            >
              Book a Consultation
            </Link>
          </div>
        </div>
      )}

      {/* Mobile sticky CTA */}
      <div className="fixed bottom-0 left-0 right-0 lg:hidden bg-navy p-3 z-50 border-t border-white/10">
        <a
          href="tel: +234 803 711 1183 <br></br>
                +234 708 783 7962"
          className="flex items-center justify-center gap-2 bg-gold text-navy py-3 rounded-md w-full"
        >
          <Phone size={18} />
          <span className="text-sm tracking-wide">Call Now</span>
        </a>
      </div>
    </nav>
  );
}
