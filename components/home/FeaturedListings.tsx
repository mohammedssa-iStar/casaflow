"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import PropertyCard from "@/components/PropertyCard";
import { properties } from "@/lib/data";
import { useStore } from "@/store/useStore";

const SORT_OPTIONS = [
  { label: "Featured", value: "featured" },
  { label: "Newest", value: "newest" },
  { label: "Price: Low–High", value: "price-low" },
  { label: "Price: High–Low", value: "price-high" },
  { label: "Highest Yield", value: "yield" },
] as const;

export default function FeaturedListings() {
  const [sort, setSort] = useState<string>("featured");
  const { filters } = useStore();

  const sorted = [...properties]
    .filter((p) => {
      if (filters.types.length > 0 && !filters.types.includes(p.type)) return false;
      if (filters.category !== "All" && p.category !== filters.category) return false;
      if (filters.furnishing !== "All" && p.furnishing !== filters.furnishing) return false;
      if (filters.views.length > 0 && !filters.views.some((v) => p.views.includes(v))) return false;
      if (filters.features.includes("hasPool") && !p.hasPool) return false;
      if (filters.features.includes("isPetFriendly") && !p.isPetFriendly) return false;
      if (filters.features.includes("isShortTerm") && !p.isShortTerm) return false;
      if (filters.features.includes("isFeatured") && !p.isFeatured) return false;
      return true;
    })
    .sort((a, b) => {
      if (sort === "featured") return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
      if (sort === "newest") return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      if (sort === "price-low") return a.price - b.price;
      if (sort === "price-high") return b.price - a.price;
      if (sort === "yield") return (b.rentalYield || 0) - (a.rentalYield || 0);
      return 0;
    })
    .slice(0, 9);

  return (
    <section className="py-16 sm:py-24">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-dm font-medium tracking-[0.25em] uppercase text-gold mb-2 block">
              Curated Selection
            </span>
            <h2 className="section-title">Featured Properties</h2>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {SORT_OPTIONS.map(({ label, value }) => (
              <motion.button
                key={value}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSort(value)}
                className={`px-4 py-2 rounded-full text-sm font-dm font-medium transition-all duration-200 ${
                  sort === value
                    ? "bg-gold text-ivory shadow-sm"
                    : "bg-cream text-charcoal-light hover:bg-sand/30 border border-sand"
                }`}
              >
                {label}
              </motion.button>
            ))}
          </div>
        </div>

        {/* Grid */}
        {sorted.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {sorted.map((property, i) => (
              <PropertyCard key={property.id} property={property} index={i} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-20 h-20 rounded-full bg-sand/20 flex items-center justify-center mb-4">
              <span className="text-3xl">🏛️</span>
            </div>
            <h3 className="font-cormorant text-2xl text-charcoal mb-2">No properties match</h3>
            <p className="font-dm text-charcoal-light text-sm">Try adjusting the filters above</p>
          </div>
        )}

        {/* View all CTA */}
        <div className="text-center mt-12">
          <Link
            href="/search"
            className="inline-flex items-center gap-2 btn-outline rounded-full px-8 py-3"
          >
            View All Properties
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
