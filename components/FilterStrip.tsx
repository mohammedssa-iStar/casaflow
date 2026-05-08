"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import {
  Building2, Home, Landmark, LayoutGrid, Castle,
  Waves, Droplets, PawPrint, Sofa, Clock, Star,
  Trees
} from "lucide-react";
import { useStore } from "@/store/useStore";
import { cn } from "@/lib/utils";

const filters = [
  { label: "Apartments", icon: Building2, key: "type", value: "Apartment" },
  { label: "Villas", icon: Home, key: "type", value: "Villa" },
  { label: "Off-Plan", icon: Landmark, key: "category", value: "Off-Plan" },
  { label: "Penthouses", icon: Castle, key: "type", value: "Penthouse" },
  { label: "Townhouses", icon: LayoutGrid, key: "type", value: "Townhouse" },
  { label: "Studios", icon: Building2, key: "type", value: "Studio" },
  { label: "Sea View", icon: Waves, key: "view", value: "Sea View" },
  { label: "Pool", icon: Droplets, key: "feature", value: "hasPool" },
  { label: "Pet Friendly", icon: PawPrint, key: "feature", value: "isPetFriendly" },
  { label: "Furnished", icon: Sofa, key: "furnishing", value: "Furnished" },
  { label: "Short-Term", icon: Clock, key: "feature", value: "isShortTerm" },
  { label: "Featured", icon: Star, key: "feature", value: "isFeatured" },
];

export default function FilterStrip() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const { filters: state, setFilters } = useStore();

  const isActive = (key: string, value: string) => {
    if (key === "type") return state.types.includes(value as any);
    if (key === "category") return state.category === value;
    if (key === "furnishing") return state.furnishing === value;
    if (key === "view") return state.views.includes(value as any);
    if (key === "feature") {
      return state.features.includes(value);
    }
    return false;
  };

  const handleToggle = (key: string, value: string) => {
    if (key === "type") {
      const types = state.types.includes(value as any)
        ? state.types.filter((t) => t !== value)
        : [...state.types, value as any];
      setFilters({ types });
    } else if (key === "category") {
      setFilters({ category: state.category === value ? "All" : value as any });
    } else if (key === "furnishing") {
      setFilters({ furnishing: state.furnishing === value ? "All" : value as any });
    } else if (key === "view") {
      const views = state.views.includes(value as any)
        ? state.views.filter((v) => v !== value)
        : [...state.views, value as any];
      setFilters({ views });
    } else if (key === "feature") {
      const features = state.features.includes(value)
        ? state.features.filter((f) => f !== value)
        : [...state.features, value];
      setFilters({ features });
    }
  };

  return (
    <div
      ref={scrollRef}
      className="flex items-center gap-2 overflow-x-auto scrollbar-hide py-2"
    >
      {filters.map(({ label, icon: Icon, key, value }) => {
        const active = isActive(key, value);
        return (
          <motion.button
            key={label}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleToggle(key, value)}
            className={cn(
              "filter-chip",
              active && "filter-chip-active"
            )}
          >
            <Icon size={15} />
            <span>{label}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
