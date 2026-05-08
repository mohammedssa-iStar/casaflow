"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart, Verified, BedDouble, Bath, Square, MapPin } from "lucide-react";
import { Property } from "@/types";
import { formatPrice } from "@/lib/data";
import { useStore } from "@/store/useStore";
import { cn } from "@/lib/utils";

interface Props {
  property: Property;
  index?: number;
  compact?: boolean;
}

const valueBadgeStyle: Record<string, string> = {
  "Below Market": "bg-emerald-50 text-emerald-700 border-emerald-200",
  "Fairly Priced": "bg-gold/10 text-gold-dark border-gold/30",
  "Above Market": "bg-rose-50 text-rose-600 border-rose-200",
};

export default function PropertyCard({ property, index = 0, compact = false }: Props) {
  const { currency, savedProperties, toggleSaved } = useStore();
  const isSaved = savedProperties.includes(property.id);
  const [imgError, setImgError] = useState(false);

  const price = formatPrice(property.price, currency);
  const isRental = property.category === "Rent";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      className="group relative bg-ivory rounded-2xl overflow-hidden border border-sand/30 hover:border-gold/40 hover:shadow-[0_8px_40px_rgba(184,151,106,0.15)] transition-all duration-300 hover:-translate-y-1"
    >
      {/* Gold left border reveal on hover */}
      <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-gold scale-y-0 group-hover:scale-y-100 transition-transform duration-300 origin-bottom z-10" />

      {/* Image */}
      <Link href={`/properties/${property.id}`} className="block relative overflow-hidden">
        <div className={cn("relative overflow-hidden", compact ? "h-48" : "h-60")}>
          <Image
            src={imgError ? "/placeholder-property.jpg" : property.images[0]}
            alt={property.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            onError={() => setImgError(true)}
          />

          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 via-transparent to-transparent" />

          {/* Top badges */}
          <div className="absolute top-3 left-3 right-3 flex items-start justify-between">
            <div className="flex flex-wrap gap-1.5">
              {property.completionStatus === "Off-Plan" && (
                <span className="px-2.5 py-1 rounded-full text-xs font-dm font-semibold bg-gold text-ivory">
                  Off-Plan
                </span>
              )}
              {property.isShortTerm && (
                <span className="px-2.5 py-1 rounded-full text-xs font-dm font-semibold bg-charcoal/80 text-ivory backdrop-blur-sm">
                  Short-Term
                </span>
              )}
              {property.isFeatured && (
                <span className="px-2.5 py-1 rounded-full text-xs font-dm font-semibold bg-white/90 text-charcoal">
                  Featured
                </span>
              )}
            </div>

            {/* Save button */}
            <motion.button
              whileTap={{ scale: 0.8 }}
              onClick={(e) => {
                e.preventDefault();
                toggleSaved(property.id);
              }}
              className="w-8 h-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors duration-200 shadow-sm"
              aria-label={isSaved ? "Remove from saved" : "Save property"}
            >
              <Heart
                size={14}
                className={cn(
                  "transition-colors duration-200",
                  isSaved ? "fill-gold text-gold" : "text-charcoal-light"
                )}
              />
            </motion.button>
          </div>

          {/* AWH Value Score */}
          <div className="absolute bottom-3 left-3">
            <span
              className={cn(
                "px-2.5 py-1 rounded-full text-xs font-dm font-medium border",
                valueBadgeStyle[property.awhValueScore]
              )}
            >
              {property.awhValueScore}
            </span>
          </div>
        </div>
      </Link>

      {/* Content */}
      <div className="p-4">
        {/* Location */}
        <div className="flex items-center gap-1 mb-2">
          <MapPin size={12} className="text-gold flex-shrink-0" />
          <span className="text-xs font-dm text-charcoal-light truncate">
            {property.community}, {property.city}
          </span>
          {property.isVerified && (
            <span className="ml-auto flex-shrink-0 flex items-center gap-0.5 text-gold text-xs font-dm font-medium">
              <Verified size={12} className="fill-gold" />
              Verified
            </span>
          )}
        </div>

        {/* Title */}
        <Link href={`/properties/${property.id}`}>
          <h3 className="font-cormorant text-lg font-medium text-charcoal leading-snug mb-3 hover:text-gold transition-colors duration-200 line-clamp-2">
            {property.title}
          </h3>
        </Link>

        {/* Stats row */}
        <div className="flex items-center gap-4 mb-4 text-xs font-dm text-charcoal-light">
          {property.bedrooms > 0 && (
            <span className="flex items-center gap-1">
              <BedDouble size={13} className="text-sand" />
              {property.bedrooms} {property.bedrooms === 1 ? "Bed" : "Beds"}
            </span>
          )}
          {property.bedrooms === 0 && (
            <span className="flex items-center gap-1">
              <BedDouble size={13} className="text-sand" />
              Studio
            </span>
          )}
          <span className="flex items-center gap-1">
            <Bath size={13} className="text-sand" />
            {property.bathrooms} {property.bathrooms === 1 ? "Bath" : "Baths"}
          </span>
          <span className="flex items-center gap-1">
            <Square size={13} className="text-sand" />
            {property.sqft.toLocaleString()} sqft
          </span>
        </div>

        {/* Price */}
        <div className="flex items-end justify-between">
          <div>
            <div className="font-cormorant text-2xl font-semibold text-charcoal leading-none">
              {price}
            </div>
            {isRental && (
              <span className="text-xs font-dm text-charcoal-light">/ year</span>
            )}
            <div className="text-xs font-dm text-charcoal-light mt-0.5">
              {formatPrice(property.pricePerSqft, currency)}/sqft
            </div>
          </div>

          {property.rentalYield && (
            <div className="text-right">
              <div className="text-xs font-dm text-charcoal-light">Yield</div>
              <div className="text-sm font-dm font-semibold text-emerald-600">
                {property.rentalYield}%
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
