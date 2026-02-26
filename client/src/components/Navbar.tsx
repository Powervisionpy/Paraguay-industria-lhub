import { Link, useLocation } from "wouter";
import logo from "@assets/Paraguay_Industrial_Hub__2_-removebg-preview_1771421469726.png";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/paraguay-info", label: "Country Information" },
    { href: "/maquila", label: "Maquila Regime" },
    { href: "/servicios", label: "Services" },
  ];

  const isHome = location === "/";

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 px-6 py-4 ${
        isScrolled || !isHome ? "bg-white/90 backdrop-blur-md shadow-sm border-b border-slate-200" : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/">
          <div className="flex items-center gap-2 cursor-pointer">
            <img 
              src={logo} 
              alt="Paraguay Industrial Hub" 
              className={`transition-all duration-300 ${isScrolled || !isHome ? "h-12" : "h-16"} w-auto object-contain`} 
            />
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <div className={`text-xs uppercase tracking-[0.2em] font-medium transition-colors border-b-2 pb-1 cursor-pointer ${
                location === link.href 
                  ? "border-sky-600 text-sky-600" 
                  : `border-transparent hover:border-sky-500 ${isScrolled || !isHome ? "text-slate-600 hover:text-slate-900" : "text-white/80 hover:text-white"}`
              }`}>
                {link.label}
              </div>
            </Link>
          ))}
          <a 
            href="/#assessment" 
            className="bg-sky-600 hover:bg-sky-500 text-white px-6 py-2.5 text-xs uppercase tracking-widest transition-all font-bold shadow-lg shadow-sky-900/20"
          >
            Feasibility Assessment
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button 
          className="md:hidden p-2"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? (
            <X className={isScrolled || !isHome ? "text-slate-900" : "text-white"} />
          ) : (
            <Menu className={isScrolled || !isHome ? "text-slate-900" : "text-white"} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-slate-200 p-6 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <div 
                onClick={() => setIsMobileMenuOpen(false)}
                className={`text-sm uppercase tracking-widest font-bold cursor-pointer ${
                  location === link.href ? "text-sky-600" : "text-slate-600"
                }`}
              >
                {link.label}
              </div>
            </Link>
          ))}
          <a 
            href="/#assessment"
            onClick={() => setIsMobileMenuOpen(false)}
            className="bg-sky-600 text-white px-6 py-3 text-xs uppercase tracking-widest text-center font-bold"
          >
            Feasibility Assessment
          </a>
        </div>
      )}
    </nav>
  );
}
