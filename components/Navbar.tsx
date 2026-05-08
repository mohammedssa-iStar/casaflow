"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Menu, X, ChevronDown, Globe } from "lucide-react";
import { useStore } from "@/store/useStore";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Buy", href: "/search?category=Buy" },
  { label: "Rent", href: "/search?category=Rent" },
  { label: "Off-Plan", href: "/search?category=Off-Plan" },
  { label: "Market Index", href: "/market-index" },
  { label: "Become an Affiliate", href: "/affiliate" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const pathname = usePathname();
  const { currency, setCurrency, searchQuery, setSearchQuery } = useStore();
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navBg =
    isHome && !scrolled
      ? "bg-transparent"
      : "bg-ivory/95 backdrop-blur-md border-b border-sand/40 shadow-sm";

  const textColor = isHome && !scrolled ? "text-ivory" : "text-charcoal";

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          navBg
        )}
      >
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link
              href="/"
              className={cn("flex-shrink-0 transition-colors duration-300", textColor)}
              aria-label="A W Hunter Home"
            >
              <div className="flex flex-col leading-none">
                <span className="font-cormorant text-2xl font-light tracking-[0.25em] uppercase">
                  A W Hunter
                </span>
                <span className="text-[9px] tracking-[0.4em] uppercase font-dm font-medium text-gold">
                  Luxury Real Estate
                </span>
              </div>
            </Link>

            {/* Center search bar – desktop */}
            <div className="hidden md:flex flex-1 max-w-md mx-8">
              <div
                className={cn(
                  "relative w-full transition-all duration-300",
                  searchFocused ? "scale-105" : ""
                )}
              >
                <Search
                  size={16}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-sand pointer-events-none"
                />
                <input
                  type="text"
                  placeholder="Search area, community or keyword…"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setSearchFocused(false)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm font-dm placeholder-sand/70 focus:outline-none focus:border-gold focus:bg-white/20 transition-all duration-200"
                  style={{ color: isHome && !scrolled ? "white" : "#2C2C2A" }}
                />
              </div>
            </div>

            {/* Right side */}
            <div className="hidden md:flex items-center gap-6">
              {/* Nav links */}
              <nav className="flex items-center gap-6">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "text-sm font-dm font-medium tracking-wide transition-colors duration-200 whitespace-nowrap hover:text-gold",
                      textColor,
                      link.label === "Become an Affiliate" &&
                        "text-gold hover:text-gold-dark"
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              {/* Currency toggle */}
              <button
                onClick={() => setCurrency(currency === "AED" ? "USD" : "AED")}
                className={cn(
                  "flex items-center gap-1 text-xs font-dm font-medium tracking-wide transition-colors duration-200 hover:text-gold",
                  textColor
                )}
                aria-label="Toggle currency"
              >
                <Globe size={13} />
                {currency}
              </button>

              {/* Auth */}
              <Link
                href="/auth/login"
                className="btn-primary text-sm px-5 py-2.5 rounded-full"
              >
                Sign In
              </Link>
            </div>

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen(true)}
              className={cn("md:hidden p-2 rounded-full transition-colors", textColor)}
              aria-label="Open menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-charcoal/60 z-40"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 bottom-0 w-80 bg-ivory z-50 flex flex-col"
            >
              <div className="flex items-center justify-between p-6 border-b border-sand/40">
                <span className="font-cormorant text-xl tracking-widest text-charcoal">
                  A W Hunter
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-2 rounded-full hover:bg-cream transition-colors"
                  aria-label="Close menu"
                >
                  <X size={20} className="text-charcoal" />
                </button>
              </div>

              <div className="p-6">
                <div className="relative mb-6">
                  <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-sand" />
                  <input
                    type="text"
                    placeholder="Search properties…"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-cream border border-sand text-sm font-dm focus:outline-none focus:border-gold"
                  />
                </div>

                <nav className="flex flex-col gap-1">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "px-4 py-3 rounded-xl font-dm font-medium text-charcoal hover:bg-cream hover:text-gold transition-colors duration-200",
                        link.label === "Become an Affiliate" && "text-gold"
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
              </div>

              <div className="mt-auto p-6 border-t border-sand/40 flex flex-col gap-3">
                <button
                  onClick={() => setCurrency(currency === "AED" ? "USD" : "AED")}
                  className="flex items-center gap-2 text-sm font-dm text-charcoal-light"
                >
                  <Globe size={16} />
                  Show prices in {currency === "AED" ? "USD" : "AED"}
                </button>
                <Link
                  href="/auth/login"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary text-center text-sm py-3 rounded-full"
                >
                  Sign In
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
