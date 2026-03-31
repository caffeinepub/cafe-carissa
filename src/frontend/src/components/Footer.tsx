import { Link } from "@tanstack/react-router";
import { Clock, MapPin, Phone } from "lucide-react";
import { SiFacebook, SiInstagram } from "react-icons/si";

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";
  const caffeineUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`;

  return (
    <footer
      className="bg-cafe-green text-cafe-offwhite"
      aria-label="Site footer"
    >
      {/* Gold Divider */}
      <div className="gold-divider" />

      <div className="container-cafe py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/assets/generated/cafe-carissa-logo-new.jpeg"
                alt="Cafe Carissa emblem"
                className="w-12 h-12 object-cover rounded-full"
              />
              <div>
                <p className="font-serif text-cafe-gold text-xl font-bold">
                  Cafe Carissa
                </p>
                <p className="font-sans text-[10px] uppercase tracking-[0.2em] opacity-70">
                  more than just a cafe
                </p>
              </div>
            </div>
            <p className="font-sans text-sm leading-relaxed opacity-70 mt-4">
              A gathering place for the community in the heart of Shahapur,
              Maharashtra. Every cup crafted with care.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-cafe-gold text-lg font-semibold mb-5">
              Quick Links
            </h3>
            <nav className="flex flex-col gap-3" aria-label="Footer navigation">
              {[
                { to: "/" as const, label: "Home" },
                { to: "/menu" as const, label: "Our Menu" },
                { to: "/events" as const, label: "Events" },
                { to: "/contact" as const, label: "Contact Us" },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="font-sans text-sm text-cafe-offwhite/70 hover:text-cafe-gold transition-colors duration-200"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Social Icons */}
            <div className="flex gap-4 mt-8">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-cafe-offwhite/30 flex items-center justify-center text-cafe-offwhite/70 hover:text-cafe-gold hover:border-cafe-gold transition-all duration-200"
                aria-label="Follow us on Instagram"
              >
                <SiInstagram size={16} />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-cafe-offwhite/30 flex items-center justify-center text-cafe-offwhite/70 hover:text-cafe-gold hover:border-cafe-gold transition-all duration-200"
                aria-label="Follow us on Facebook"
              >
                <SiFacebook size={16} />
              </a>
            </div>
          </div>

          {/* Visit Us */}
          <div>
            <h3 className="font-serif text-cafe-gold text-lg font-semibold mb-5">
              Visit Us
            </h3>
            <div className="flex flex-col gap-4">
              <div className="flex gap-3">
                <MapPin size={16} className="text-cafe-gold mt-0.5 shrink-0" />
                <p className="font-sans text-sm opacity-70 leading-relaxed">
                  Kasturi Complex, Shahapur, Cherapoli,
                  <br />
                  Maharashtra 421601
                </p>
              </div>
              <div className="flex gap-3">
                <Phone size={16} className="text-cafe-gold mt-0.5 shrink-0" />
                <p className="font-sans text-sm opacity-70">+91 98765 43210</p>
              </div>
              <div className="flex gap-3">
                <Clock size={16} className="text-cafe-gold mt-0.5 shrink-0" />
                <p className="font-sans text-sm opacity-70">
                  Mon – Sun: 8:00 AM – 10:00 PM
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-cafe-offwhite/15 flex flex-col items-center gap-3 md:flex-row md:justify-between">
          <p className="font-sans text-xs text-cafe-offwhite/50">
            © {year} Cafe Carissa. All rights reserved.
          </p>
          <p className="font-sans text-xs text-cafe-offwhite/50">
            Made with 💗 in Shahapur
          </p>
          <p className="font-sans text-xs text-cafe-offwhite/50">
            Built with ♥ using{" "}
            <a
              href={caffeineUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-cafe-gold transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
