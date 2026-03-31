import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const navLinks = [
  { to: "/" as const, label: "Home", exact: true },
  { to: "/menu" as const, label: "Menu" },
  { to: "/events" as const, label: "Events" },
  { to: "/contact" as const, label: "Contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        isScrolled
          ? "bg-cafe-green/95 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
      aria-label="Main navigation"
    >
      <div className="container-cafe">
        <div className="flex items-center justify-between h-[72px]">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2.5 group"
            aria-label="Cafe Carissa — go to homepage"
            data-ocid="nav.home.link"
          >
            <motion.img
              src="/assets/generated/cafe-carissa-logo-new.jpeg"
              alt="Cafe Carissa emblem"
              className="w-10 h-10 object-cover rounded-full animate-float"
            />
            <div className="leading-tight">
              <span className="block font-serif text-cafe-gold text-lg font-bold tracking-wide">
                Cafe Carissa
              </span>
              <span className="block font-sans text-cafe-offwhite text-[10px] uppercase tracking-[0.2em] opacity-80">
                more than just a cafe
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                activeProps={{ className: "!text-cafe-gold" }}
                activeOptions={link.exact ? { exact: true } : undefined}
                className="font-sans text-[13px] uppercase tracking-[0.15em] font-medium text-cafe-offwhite hover:text-cafe-gold transition-colors duration-200"
                data-ocid={`nav.${link.label.toLowerCase()}.link`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className="md:hidden flex items-center justify-center w-12 h-12 text-cafe-offwhite hover:text-cafe-gold transition-colors"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            data-ocid="nav.mobile.toggle"
          >
            <AnimatePresence mode="wait" initial={false}>
              {isMenuOpen ? (
                <motion.span
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <X size={24} />
                </motion.span>
              ) : (
                <motion.span
                  key="open"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                >
                  <Menu size={24} />
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-cafe-green/98 backdrop-blur-md border-t border-cafe-offwhite/10"
          >
            <div className="container-cafe py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  activeProps={{
                    className: "!text-cafe-gold !bg-white/10",
                  }}
                  activeOptions={link.exact ? { exact: true } : undefined}
                  className="font-sans text-[13px] uppercase tracking-[0.15em] font-medium text-cafe-offwhite hover:text-cafe-gold hover:bg-white/5 transition-all duration-200 px-4 py-3 rounded-lg min-h-[48px] flex items-center"
                  onClick={() => setIsMenuOpen(false)}
                  data-ocid={`nav.${link.label.toLowerCase()}.link`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
