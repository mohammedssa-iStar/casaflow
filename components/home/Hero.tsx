"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, MapPin, ChevronDown } from "lucide-react";
import { useStore } from "@/store/useStore";

const heroImages = [
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1800&q=85",
  "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1800&q=85",
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1800&q=85",
];

const suggestions = [
  "Palm Jumeirah", "Downtown Dubai", "Dubai Marina",
  "Saadiyat Island", "Al Reem Island", "Yas Island",
  "Business Bay", "Al Maryah Island",
];

const stats = [
  { value: "2,907", label: "Active Listings" },
  { value: "1,842", label: "Verified Properties" },
  { value: "340+", label: "Affiliate Network" },
];

export default function Hero() {
  const router = useRouter();
  const { searchQuery, setSearchQuery } = useStore();
  const [bgIndex, setBgIndex] = useState(0);
  const [input, setInput] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeTab, setActiveTab] = useState<"Buy" | "Rent" | "Off-Plan">("Buy");

  useEffect(() => {
    const interval = setInterval(() => {
      setBgIndex((i) => (i + 1) % heroImages.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const handleSearch = (query?: string) => {
    const q = query || input;
    setSearchQuery(q);
    router.push(`/search?q=${encodeURIComponent(q)}&category=${activeTab}`);
  };

  const filtered = suggestions.filter((s) =>
    input ? s.toLowerCase().includes(input.toLowerCase()) : true
  );

  return (
    <section className="relative h-screen min-h-[600px] flex flex-col items-center justify-center overflow-hidden">
      {/* Background slideshow */}
      <AnimatePresence mode="wait">
        <motion.div
          key={bgIndex}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${heroImages[bgIndex]})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
      </AnimatePresence>

      {/* Gradient overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-charcoal/50 via-charcoal/30 to-charcoal/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-charcoal/20 via-transparent to-charcoal/20" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-5xl mx-auto w-full">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-2 mb-6 px-4 py-1.5 rounded-full border border-gold/40 bg-gold/10 backdrop-blur-sm"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
          <span className="text-xs font-dm tracking-[0.2em] uppercase text-gold font-medium">
            UAE's Premier Luxury Property Marketplace
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="font-cormorant text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light text-ivory leading-[1.05] tracking-tight mb-4"
        >
          Find Your
          <br />
          <span className="italic text-gold">Exceptional</span> Home
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-ivory/75 font-dm text-base sm:text-lg max-w-lg mb-10 leading-relaxed"
        >
          Curated luxury properties across Abu Dhabi and Dubai — expertly verified, beautifully presented.
        </motion.p>

        {/* Search widget */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65 }}
          className="w-full max-w-2xl"
        >
          {/* Category tabs */}
          <div className="flex items-center gap-1 mb-3 justify-center">
            {(["Buy", "Rent", "Off-Plan"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-5 py-2 rounded-full text-sm font-dm font-medium transition-all duration-200 ${
                  activeTab === tab
                    ? "bg-gold text-ivory shadow-lg"
                    : "bg-white/10 text-ivory/80 hover:bg-white/20 backdrop-blur-sm"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative">
            <div className="relative flex items-center bg-ivory/95 backdrop-blur-md rounded-2xl shadow-2xl border border-white/20 overflow-hidden">
              <div className="flex items-center gap-2 pl-5 pr-3 flex-1">
                <MapPin size={18} className="text-gold flex-shrink-0" />
                <input
                  type="text"
                  placeholder="Search area, community, or property type…"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onFocus={() => setShowSuggestions(true)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  className="flex-1 py-4 text-charcoal placeholder-charcoal-light/50 bg-transparent focus:outline-none font-dm text-sm sm:text-base"
                  aria-label="Search properties"
                />
              </div>
              <button
                onClick={() => handleSearch()}
                className="flex-shrink-0 m-2 px-6 py-3 bg-gold hover:bg-gold-dark text-ivory rounded-xl font-dm font-medium text-sm transition-colors duration-200 flex items-center gap-2"
                aria-label="Search"
              >
                <Search size={16} />
                <span className="hidden sm:inline">Search</span>
              </button>
            </div>

            {/* Suggestions dropdown */}
            <AnimatePresence>
              {showSuggestions && filtered.length > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full left-0 right-0 mt-2 bg-ivory rounded-2xl shadow-2xl border border-sand/40 overflow-hidden z-50"
                >
                  <div className="p-2">
                    <p className="text-xs font-dm text-charcoal-light px-3 py-2 uppercase tracking-wider">
                      Popular Areas
                    </p>
                    {filtered.slice(0, 6).map((s) => (
                      <button
                        key={s}
                        onClick={() => handleSearch(s)}
                        className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl hover:bg-cream transition-colors duration-150 text-left"
                      >
                        <MapPin size={14} className="text-gold flex-shrink-0" />
                        <span className="font-dm text-sm text-charcoal">{s}</span>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85 }}
          className="flex items-center gap-8 sm:gap-12 mt-12"
        >
          {stats.map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="font-cormorant text-3xl sm:text-4xl font-light text-ivory leading-none">
                {value}
              </div>
              <div className="text-xs font-dm text-ivory/60 mt-1 uppercase tracking-wider">
                {label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-ivory/50 text-xs font-dm tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <ChevronDown size={18} className="text-ivory/50" />
        </motion.div>
      </motion.div>

      {/* Slide indicators */}
      <div className="absolute bottom-8 right-6 flex items-center gap-2">
        {heroImages.map((_, i) => (
          <button
            key={i}
            onClick={() => setBgIndex(i)}
            className={`h-0.5 rounded-full transition-all duration-300 ${
              i === bgIndex ? "w-8 bg-gold" : "w-3 bg-white/40"
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
