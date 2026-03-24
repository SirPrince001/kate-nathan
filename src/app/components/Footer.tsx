import { Link } from "react-router";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import logo from "../../assests/NEGO TRIMS.png";
const practiceLinks = [
  "Civil Litigation",
  "Corporate & Commercial Law",
  "Criminal Defence",
  "Family Law",
  "Property & Real Estate",
  "Alternative Dispute Resolution",
];

export function Footer() {
  return (
    <footer className="bg-navy text-white/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* About */}
          <div>
            <div className="flex items-center gap-2 mb-6">
              <div className="w-11 h-11 rounded-lg bg-gold flex items-center justify-center">
                <img
                  src={logo}
                  alt="katenathan & Partners Logo"
                  className="w-10 h-10 object-contain"
                />
              </div>
              <span
                className="text-white tracking-wide"
                style={{
                  fontFamily: "var(--font-heading)",
                  fontWeight: 600,
                  fontSize: "1.05rem",
                }}
              >
                katenathan & Partners
              </span>
            </div>
            <p className="text-sm text-white/60 leading-relaxed">
              A premier law firm based in Aba, Nigeria, delivering trusted legal
              representation with integrity, justice, and excellence since 2017.
            </p>
          </div>

          {/* Practice Areas */}
          <div>
            <h4
              className="text-white mb-6"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Practice Areas
            </h4>
            <ul className="space-y-3">
              {practiceLinks.map((area) => (
                <li key={area}>
                  <Link
                    to="/practice-areas"
                    className="text-sm text-white/60 hover:text-gold transition-colors"
                  >
                    {area}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4
              className="text-white mb-6"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Contact Info
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-white/60">
                <Phone size={16} className="text-gold mt-0.5 shrink-0" />
                +234 803 711 1183 <br></br>
                +234 708 783 7962
              </li>
              <li className="flex items-start gap-3 text-sm text-white/60">
                <Mail size={16} className="text-gold mt-0.5 shrink-0" />
                info@katenathanandpartners.com.ng
              </li>
              <li className="flex items-start gap-3 text-sm text-white/60">
                <Clock size={16} className="text-gold mt-0.5 shrink-0" />
                Mon – Fri: 8:00 AM – 5:00 PM
              </li>
            </ul>
          </div>

          {/* Office Address */}
          <div>
            <h4
              className="text-white mb-6"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Office Address
            </h4>
            <div className="flex items-start gap-3 text-sm text-white/60">
              <MapPin size={16} className="text-gold mt-0.5 shrink-0" />
              <p>
                7 Factory Road,
                <br />
                Aba, Abia State,
                <br />
                Nigeria
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            &copy; {new Date().getFullYear()} katenathan & Partners. All rights
            reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link
              to="/contact"
              className="text-xs text-white/40 hover:text-gold transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              to="/contact"
              className="text-xs text-white/40 hover:text-gold transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
