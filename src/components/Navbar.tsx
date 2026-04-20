import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "./Button";
import { LivewireLogo } from "./LivewireLogo";
import { withBase } from "../lib/paths";

export function Navbar() {
  const [location, setLocation] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    setLocation(window.location.pathname);
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", path: "/services" },
    { name: "About", path: "/about" },
    { name: "Gallery", path: "/gallery" },
    { name: "Blog", path: "/blog" },
    { name: "FAQs", path: "/faqs" },
    { name: "Contact", path: "/contact" },
  ].map((link) => ({ ...link, href: withBase(link.path) }));

  const normalize = (p: string) => (p.length > 1 ? p.replace(/\/$/, "") : p);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-black transition-all duration-300 ${
        isScrolled ? "shadow-md border-b border-white/10" : ""
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[80px] flex items-center justify-between">
        <a href={withBase("/")} aria-label="Livewire Electrical - home" className="flex items-center gap-3 group">
          <LivewireLogo
            role="img"
            aria-label="Livewire Electrical"
            className="h-14 w-auto"
          />
        </a>
        <nav className="hidden lg:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.path}>
                <a
                  href={link.href}
                  className={`text-[15px] font-medium transition-colors hover:text-white ${
                    normalize(location) === normalize(link.href) ? "text-teal-mid" : "text-white/70"
                  }`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <a href="tel:+34604145242" className="flex items-center gap-1.5 text-[15px] font-medium text-teal-mid hover:text-white transition-colors">
                <Phone className="w-3.5 h-3.5" />
                +34 604 14 52 42
              </a>
              <span className="text-[12px] text-white/60">Mon–Sat · English & Español</span>
            </div>
            <Button href={withBase("/contact")} variant="white">
              Get a free quote
            </Button>
          </div>
        </nav>
        <button
          className="lg:hidden p-2 text-white"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>
      <div
        className={`lg:hidden absolute top-[80px] left-0 right-0 bg-black/98 backdrop-blur-xl border-b border-white/10 transition-all duration-300 overflow-hidden ${
          isMobileMenuOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-4 py-6 flex flex-col gap-6">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.path}>
                <a
                  href={link.href}
                  className={`block text-lg font-medium transition-colors ${
                    normalize(location) === normalize(link.href) ? "text-teal-mid" : "text-white/80 hover:text-white"
                  }`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
            <a
              href="tel:+34604145242"
              className="flex items-center justify-center gap-2 w-full px-7 py-3.5 rounded-lg text-[15px] font-medium border-[1.5px] border-white/30 text-white hover:bg-white/10 transition-all duration-200"
            >
              <Phone className="w-4 h-4" />
              +34 604 14 52 42
            </a>
            <span className="text-center text-[13px] text-white/60 -mt-1">Mon–Sat · English & Español</span>
            <Button href={withBase("/contact")} variant="white" className="w-full">
              Get a free quote
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
