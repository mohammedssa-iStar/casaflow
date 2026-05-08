"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, SlidersHorizontal } from "lucide-react";
import { useStore } from "@/store/useStore";

const BED_OPTIONS = [0, 1, 2, 3, 4, 5];
const VIEWS = ["Sea View", "City View", "Garden View", "Pool View", "Canal View", "Community View"];
const DEVELOPERS = ["Aldar Properties", "Emaar Properties", "DAMAC", "Nakheel", "Omniyat", "Select Group", "TDIC", "Gulf Related"];

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function SearchFilters({ open, onClose }: Props) {
  const { filters, setFilters, resetFilters } = useStore();

  return (
    <>
      {/* Backdrop */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-charcoal/40 z-40 lg:hidden"
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      {/* Sidebar panel */}
      <AnimatePresence>
        {open && (
          <motion.aside
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed left-0 top-0 bottom-0 w-80 bg-ivory z-50 overflow-y-auto lg:static lg:z-auto lg:w-72 lg:block lg:translate-x-0 border-r border-sand/40"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal size={18} className="text-gold" />
                  <h3 className="font-cormorant text-xl font-medium text-charcoal">Filters</h3>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={resetFilters}
                    className="text-xs font-dm text-charcoal-light hover:text-gold transition-colors"
                  >
                    Reset all
                  </button>
                  <button
                    onClick={onClose}
                    className="lg:hidden p-1.5 rounded-lg hover:bg-cream transition-colors"
                    aria-label="Close filters"
                  >
                    <X size={18} className="text-charcoal" />
                  </button>
                </div>
              </div>

              {/* Category */}
              <FilterSection title="Category">
                <div className="flex flex-wrap gap-2">
                  {(["All", "Buy", "Rent", "Off-Plan"] as const).map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setFilters({ category: cat })}
                      className={`px-3 py-1.5 rounded-full text-xs font-dm font-medium border transition-all duration-200 ${
                        filters.category === cat
                          ? "bg-gold text-ivory border-gold"
                          : "border-sand text-charcoal-light hover:border-gold hover:text-gold"
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </FilterSection>

              {/* Property type */}
              <FilterSection title="Property Type">
                <div className="flex flex-wrap gap-2">
                  {(["Apartment", "Villa", "Penthouse", "Townhouse", "Studio"] as const).map((type) => (
                    <button
                      key={type}
                      onClick={() => {
                        const types = filters.types.includes(type)
                          ? filters.types.filter((t) => t !== type)
                          : [...filters.types, type];
                        setFilters({ types });
                      }}
                      className={`px-3 py-1.5 rounded-full text-xs font-dm font-medium border transition-all duration-200 ${
                        filters.types.includes(type)
                          ? "bg-gold text-ivory border-gold"
                          : "border-sand text-charcoal-light hover:border-gold hover:text-gold"
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </FilterSection>

              {/* Price range */}
              <FilterSection title="Price Range (AED)">
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    placeholder="Min"
                    value={filters.priceMin || ""}
                    onChange={(e) => setFilters({ priceMin: Number(e.target.value) })}
                    className="flex-1 px-3 py-2 rounded-xl border border-sand text-xs font-dm bg-cream focus:outline-none focus:border-gold text-charcoal"
                  />
                  <span className="text-sand text-xs">–</span>
                  <input
                    type="number"
                    placeholder="Max"
                    value={filters.priceMax === 60000000 ? "" : filters.priceMax}
                    onChange={(e) => setFilters({ priceMax: Number(e.target.value) || 60000000 })}
                    className="flex-1 px-3 py-2 rounded-xl border border-sand text-xs font-dm bg-cream focus:outline-none focus:border-gold text-charcoal"
                  />
                </div>
              </FilterSection>

              {/* Bedrooms */}
              <FilterSection title="Bedrooms">
                <div className="flex flex-wrap gap-2">
                  {BED_OPTIONS.map((n) => (
                    <button
                      key={n}
                      onClick={() => setFilters({ bedrooms: filters.bedrooms === n ? null : n })}
                      className={`w-10 h-10 rounded-xl text-sm font-dm font-medium border transition-all duration-200 ${
                        filters.bedrooms === n
                          ? "bg-gold text-ivory border-gold"
                          : "border-sand text-charcoal-light hover:border-gold hover:text-gold"
                      }`}
                    >
                      {n === 0 ? "S" : n + (n === 5 ? "+" : "")}
                    </button>
                  ))}
                </div>
              </FilterSection>

              {/* Completion status */}
              <FilterSection title="Completion">
                <div className="flex gap-2">
                  {(["All", "Ready", "Off-Plan"] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => setFilters({ completionStatus: s })}
                      className={`flex-1 py-2 rounded-xl text-xs font-dm font-medium border transition-all duration-200 ${
                        filters.completionStatus === s
                          ? "bg-gold text-ivory border-gold"
                          : "border-sand text-charcoal-light hover:border-gold hover:text-gold"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </FilterSection>

              {/* Furnishing */}
              <FilterSection title="Furnishing">
                <div className="flex flex-wrap gap-2">
                  {(["All", "Furnished", "Semi-Furnished", "Unfurnished"] as const).map((f) => (
                    <button
                      key={f}
                      onClick={() => setFilters({ furnishing: f })}
                      className={`px-3 py-1.5 rounded-full text-xs font-dm font-medium border transition-all duration-200 ${
                        filters.furnishing === f
                          ? "bg-gold text-ivory border-gold"
                          : "border-sand text-charcoal-light hover:border-gold hover:text-gold"
                      }`}
                    >
                      {f}
                    </button>
                  ))}
                </div>
              </FilterSection>

              {/* View type */}
              <FilterSection title="View Type">
                <div className="flex flex-wrap gap-2">
                  {VIEWS.map((v) => (
                    <button
                      key={v}
                      onClick={() => {
                        const views = filters.views.includes(v as any)
                          ? filters.views.filter((x) => x !== v)
                          : [...filters.views, v as any];
                        setFilters({ views });
                      }}
                      className={`px-3 py-1.5 rounded-full text-xs font-dm font-medium border transition-all duration-200 ${
                        filters.views.includes(v as any)
                          ? "bg-gold text-ivory border-gold"
                          : "border-sand text-charcoal-light hover:border-gold hover:text-gold"
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </FilterSection>

              {/* City */}
              <FilterSection title="City">
                <div className="flex gap-2">
                  {["", "Dubai", "Abu Dhabi"].map((city) => (
                    <button
                      key={city || "all"}
                      onClick={() => setFilters({ city })}
                      className={`flex-1 py-2 rounded-xl text-xs font-dm font-medium border transition-all duration-200 ${
                        filters.city === city
                          ? "bg-gold text-ivory border-gold"
                          : "border-sand text-charcoal-light hover:border-gold hover:text-gold"
                      }`}
                    >
                      {city || "All"}
                    </button>
                  ))}
                </div>
              </FilterSection>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}

function FilterSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-6">
      <h4 className="text-xs font-dm font-semibold uppercase tracking-wider text-charcoal-light mb-3">
        {title}
      </h4>
      {children}
    </div>
  );
}
