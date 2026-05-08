"use client";
import { useState, useMemo, Suspense } from "react";
import { motion, AnimatePresence, LayoutGroup } from "framer-motion";
import { SlidersHorizontal, Map, Grid3X3, X } from "lucide-react";
import PropertyCard from "@/components/PropertyCard";
import SkeletonCard from "@/components/SkeletonCard";
import FilterStrip from "@/components/FilterStrip";
import SearchFilters from "@/components/search/SearchFilters";
import PropertyMap from "@/components/search/PropertyMap";
import { properties } from "@/lib/data";
import { useStore } from "@/store/useStore";

const SORT_PILLS = [
  { label: "Newest", value: "newest" },
  { label: "Price ↑", value: "price-low" },
  { label: "Price ↓", value: "price-high" },
  { label: "Most Viewed", value: "most-viewed" },
  { label: "Highest ROI", value: "highest-roi" },
  { label: "Recommended", value: "recommended" },
] as const;

export default function SearchPage() {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [mapOpen, setMapOpen] = useState(false);
  const [selectedPropId, setSelectedPropId] = useState<string | null>(null);
  const [sort, setSort] = useState<string>("newest");
  const { filters, searchQuery } = useStore();

  const filtered = useMemo(() => {
    return properties
      .filter((p) => {
        if (filters.category !== "All" && p.category !== filters.category) return false;
        if (filters.types.length > 0 && !filters.types.includes(p.type)) return false;
        if (filters.city && p.city !== filters.city) return false;
        if (filters.community && p.community !== filters.community) return false;
        if (filters.priceMin > 0 && p.price < filters.priceMin) return false;
        if (filters.priceMax < 60000000 && p.price > filters.priceMax) return false;
        if (filters.bedrooms !== null && p.bedrooms !== filters.bedrooms) return false;
        if (filters.completionStatus !== "All" && p.completionStatus !== filters.completionStatus) return false;
        if (filters.furnishing !== "All" && p.furnishing !== filters.furnishing) return false;
        if (filters.views.length > 0 && !filters.views.some((v) => p.views.includes(v))) return false;
        if (filters.features.includes("hasPool") && !p.hasPool) return false;
        if (filters.features.includes("isPetFriendly") && !p.isPetFriendly) return false;
        if (filters.features.includes("isShortTerm") && !p.isShortTerm) return false;
        if (filters.features.includes("isFeatured") && !p.isFeatured) return false;
        if (searchQuery) {
          const q = searchQuery.toLowerCase();
          return (
            p.title.toLowerCase().includes(q) ||
            p.community.toLowerCase().includes(q) ||
            p.city.toLowerCase().includes(q) ||
            p.type.toLowerCase().includes(q)
          );
        }
        return true;
      })
      .sort((a, b) => {
        if (sort === "newest") return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
        if (sort === "price-low") return a.price - b.price;
        if (sort === "price-high") return b.price - a.price;
        if (sort === "most-viewed") return b.viewCount - a.viewCount;
        if (sort === "highest-roi") return (b.rentalYield || 0) - (a.rentalYield || 0);
        if (sort === "recommended") return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
        return 0;
      });
  }, [filters, searchQuery, sort]);

  return (
    <div className="min-h-screen bg-cream pt-20">
      {/* Top bar: filter strip + controls */}
      <div className="sticky top-20 z-30 bg-ivory/95 backdrop-blur-md border-b border-sand/40 shadow-sm">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center gap-3">
            <FilterStrip />
            <div className="flex-shrink-0 flex items-center gap-2">
              <button
                onClick={() => setFiltersOpen(!filtersOpen)}
                className="flex items-center gap-2 px-4 py-2 rounded-full border border-sand hover:border-gold hover:text-gold text-charcoal-light text-sm font-dm transition-colors duration-200"
              >
                <SlidersHorizontal size={15} />
                <span className="hidden sm:inline">Filters</span>
              </button>
              <button
                onClick={() => setMapOpen(!mapOpen)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-dm transition-colors duration-200 ${
                  mapOpen
                    ? "bg-gold text-ivory border-gold"
                    : "border-sand hover:border-gold hover:text-gold text-charcoal-light"
                }`}
              >
                <Map size={15} />
                <span className="hidden sm:inline">Map</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Result count + sort */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-6 gap-3">
          <div>
            <span className="font-cormorant text-2xl font-medium text-charcoal">
              {filtered.length.toLocaleString()}
            </span>
            <span className="font-dm text-charcoal-light ml-2 text-sm">
              properties found
            </span>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {SORT_PILLS.map(({ label, value }) => (
              <button
                key={value}
                onClick={() => setSort(value)}
                className={`px-3 py-1.5 rounded-full text-xs font-dm font-medium transition-all duration-200 ${
                  sort === value
                    ? "bg-charcoal text-ivory"
                    : "bg-cream text-charcoal-light hover:bg-sand/30 border border-sand"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Main content: grid + optional map */}
        <div className="flex gap-6">
          {/* Filters sidebar (desktop) */}
          <div className={`hidden lg:block flex-shrink-0 ${filtersOpen ? "w-72" : "w-0 overflow-hidden"} transition-all duration-300`}>
            {filtersOpen && <SearchFilters open={true} onClose={() => setFiltersOpen(false)} />}
          </div>

          {/* Mobile filters */}
          <SearchFilters open={filtersOpen && window?.innerWidth < 1024} onClose={() => setFiltersOpen(false)} />

          {/* Property grid */}
          <div className={`flex-1 min-w-0 ${mapOpen ? "hidden md:block md:w-1/2" : ""}`}>
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="w-24 h-24 rounded-full bg-sand/20 flex items-center justify-center mb-6 text-4xl">
                  🏡
                </div>
                <h3 className="font-cormorant text-3xl font-light text-charcoal mb-3">
                  No properties found
                </h3>
                <p className="font-dm text-charcoal-light mb-6">
                  Try adjusting your filters or search query
                </p>
              </div>
            ) : (
              <LayoutGroup>
                <motion.div
                  layout
                  className={`grid gap-5 ${
                    mapOpen
                      ? "grid-cols-1"
                      : "grid-cols-1 sm:grid-cols-2 xl:grid-cols-3"
                  }`}
                >
                  <AnimatePresence mode="popLayout">
                    {filtered.map((property, i) => (
                      <motion.div
                        key={property.id}
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.25, delay: i * 0.03 }}
                        onClick={() => setSelectedPropId(property.id)}
                      >
                        <PropertyCard
                          property={property}
                          index={i}
                          compact={mapOpen}
                        />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>
              </LayoutGroup>
            )}
          </div>

          {/* Map */}
          <AnimatePresence>
            {mapOpen && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 20 }}
                className="hidden md:block flex-shrink-0 w-1/2 sticky top-40 h-[calc(100vh-180px)] rounded-2xl overflow-hidden"
              >
                <PropertyMap
                  properties={filtered}
                  selectedId={selectedPropId}
                  onSelect={setSelectedPropId}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
