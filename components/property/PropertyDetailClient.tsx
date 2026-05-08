"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Heart, Share2, MessageCircle, Calendar, BedDouble, Bath,
  Square, MapPin, CheckCircle2, ChevronLeft, ChevronRight,
  Star, TrendingUp, Sparkles, X
} from "lucide-react";
import { Property } from "@/types";
import { formatPrice } from "@/lib/data";
import { useStore } from "@/store/useStore";
import PropertyCard from "@/components/PropertyCard";
import { cn } from "@/lib/utils";

const valueBadgeStyle: Record<string, string> = {
  "Below Market": "bg-emerald-50 text-emerald-700 border-emerald-200",
  "Fairly Priced": "bg-gold/10 text-gold-dark border-gold/30",
  "Above Market": "bg-rose-50 text-rose-600 border-rose-200",
};

interface Props {
  property: Property;
  similarProperties: Property[];
}

export default function PropertyDetailClient({ property, similarProperties }: Props) {
  const { currency, savedProperties, toggleSaved } = useStore();
  const isSaved = savedProperties.includes(property.id);
  const [currentImg, setCurrentImg] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<"overview" | "location" | "floorplan" | "market">("overview");
  const [scheduleOpen, setScheduleOpen] = useState(false);

  const price = formatPrice(property.price, currency);
  const pricePerSqft = formatPrice(property.pricePerSqft, currency);

  return (
    <div className="min-h-screen bg-cream pt-20">
      {/* Photo gallery */}
      <section className="relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1 h-[420px] sm:h-[560px] overflow-hidden">
          {/* Main image */}
          <div
            className="relative col-span-1 lg:col-span-2 cursor-pointer"
            onClick={() => { setCurrentImg(0); setLightboxOpen(true); }}
          >
            <Image
              src={property.images[0]}
              alt={property.title}
              fill
              className="object-cover hover:scale-[1.02] transition-transform duration-500"
              priority
              sizes="(max-width: 768px) 100vw, 66vw"
            />
          </div>

          {/* Side images */}
          <div className="hidden md:flex flex-col gap-1">
            {property.images.slice(1, 3).map((src, i) => (
              <div
                key={i}
                className="relative flex-1 cursor-pointer overflow-hidden"
                onClick={() => { setCurrentImg(i + 1); setLightboxOpen(true); }}
              >
                <Image
                  src={src}
                  alt={`${property.title} photo ${i + 2}`}
                  fill
                  className="object-cover hover:scale-[1.02] transition-transform duration-500"
                  sizes="33vw"
                />
                {i === 1 && property.images.length > 3 && (
                  <div className="absolute inset-0 bg-charcoal/50 flex items-center justify-center">
                    <span className="font-cormorant text-2xl text-ivory font-medium">
                      +{property.images.length - 3} Photos
                    </span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* AWH value score */}
        <div className="absolute top-4 left-4">
          <span
            className={cn(
              "px-3 py-1.5 rounded-full text-sm font-dm font-medium border backdrop-blur-sm",
              valueBadgeStyle[property.awhValueScore]
            )}
          >
            AWH Score: {property.awhValueScore}
          </span>
        </div>
      </section>

      {/* Sticky action bar */}
      <div className="sticky top-20 z-30 bg-ivory/95 backdrop-blur-md border-b border-sand/40 shadow-sm">
        <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="font-cormorant text-2xl sm:text-3xl font-semibold text-charcoal leading-none">
                {price}
              </div>
              <div className="text-xs font-dm text-charcoal-light mt-0.5">
                {pricePerSqft}/sqft
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setScheduleOpen(true)}
                className="btn-primary text-sm px-4 sm:px-6 py-2.5 rounded-full flex items-center gap-2"
              >
                <Calendar size={15} />
                <span className="hidden sm:inline">Schedule Viewing</span>
                <span className="sm:hidden">View</span>
              </button>
              <a
                href={`https://wa.me/97150000000?text=Enquiring about ${encodeURIComponent(property.title)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline text-sm px-4 sm:px-6 py-2.5 rounded-full flex items-center gap-2"
              >
                <MessageCircle size={15} />
                <span className="hidden sm:inline">WhatsApp</span>
              </a>
              <button
                onClick={() => toggleSaved(property.id)}
                className="w-10 h-10 rounded-full border border-sand flex items-center justify-center hover:border-gold transition-colors"
                aria-label={isSaved ? "Remove from saved" : "Save"}
              >
                <Heart
                  size={16}
                  className={isSaved ? "fill-gold text-gold" : "text-charcoal-light"}
                />
              </button>
              <button
                className="w-10 h-10 rounded-full border border-sand flex items-center justify-center hover:border-gold transition-colors"
                aria-label="Share"
              >
                <Share2 size={16} className="text-charcoal-light" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Main content */}
          <div className="lg:col-span-2">
            {/* Title & location */}
            <div className="mb-6">
              <div className="flex items-center gap-2 mb-2">
                <MapPin size={14} className="text-gold" />
                <span className="font-dm text-sm text-charcoal-light">
                  {property.address}
                </span>
                {property.isVerified && (
                  <span className="flex items-center gap-1 text-xs font-dm font-medium text-gold ml-2">
                    <CheckCircle2 size={13} className="fill-gold/20" />
                    Verified · {property.deedReference}
                  </span>
                )}
              </div>
              <h1 className="font-cormorant text-3xl sm:text-4xl font-medium text-charcoal leading-tight">
                {property.title}
              </h1>
            </div>

            {/* Key stats */}
            <div className="grid grid-cols-4 gap-4 mb-8 p-5 bg-ivory rounded-2xl border border-sand/40">
              <StatItem label="Bedrooms" value={property.bedrooms === 0 ? "Studio" : property.bedrooms.toString()} icon={<BedDouble size={18} className="text-gold" />} />
              <StatItem label="Bathrooms" value={property.bathrooms.toString()} icon={<Bath size={18} className="text-gold" />} />
              <StatItem label="Total Area" value={`${property.sqft.toLocaleString()} sqft`} icon={<Square size={18} className="text-gold" />} />
              <StatItem label="Price/sqft" value={pricePerSqft} icon={<TrendingUp size={18} className="text-gold" />} />
            </div>

            {/* Tabs */}
            <div className="mb-6">
              <div className="flex gap-1 p-1 bg-cream rounded-xl border border-sand/40">
                {(["overview", "location", "floorplan", "market"] as const).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={cn(
                      "flex-1 py-2.5 rounded-lg text-sm font-dm font-medium capitalize transition-all duration-200",
                      activeTab === tab
                        ? "bg-gold text-ivory shadow-sm"
                        : "text-charcoal-light hover:text-charcoal"
                    )}
                  >
                    {tab === "floorplan" ? "Floor Plan" : tab === "market" ? "Market Data" : tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            {/* Tab content */}
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {activeTab === "overview" && (
                  <div>
                    {/* AI Summary */}
                    <div className="bg-gradient-to-br from-gold/5 to-gold/10 border border-gold/20 rounded-2xl p-6 mb-6">
                      <div className="flex items-center gap-2 mb-3">
                        <Sparkles size={16} className="text-gold" />
                        <span className="text-xs font-dm font-semibold uppercase tracking-wider text-gold">
                          AI Property Summary
                        </span>
                      </div>
                      <p className="font-dm text-charcoal leading-relaxed text-sm">
                        {property.aiSummary}
                      </p>
                    </div>

                    <p className="font-dm text-charcoal-light leading-relaxed mb-6">
                      {property.description}
                    </p>

                    {/* Amenities */}
                    <h3 className="font-cormorant text-xl font-medium text-charcoal mb-4">
                      Amenities & Features
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-6">
                      {[...property.amenities, ...property.features].map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2 text-sm font-dm text-charcoal"
                        >
                          <CheckCircle2 size={14} className="text-gold flex-shrink-0" />
                          {item}
                        </div>
                      ))}
                    </div>

                    {/* Views */}
                    {property.views.length > 0 && (
                      <>
                        <h3 className="font-cormorant text-xl font-medium text-charcoal mb-4">
                          Views
                        </h3>
                        <div className="flex flex-wrap gap-2 mb-6">
                          {property.views.map((v) => (
                            <span
                              key={v}
                              className="px-3 py-1.5 rounded-full bg-cream border border-sand text-sm font-dm text-charcoal-light"
                            >
                              {v}
                            </span>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                )}

                {activeTab === "location" && (
                  <div>
                    <div className="bg-cream rounded-2xl p-6 border border-sand/40 text-center mb-6" style={{ height: "320px" }}>
                      <div className="h-full flex flex-col items-center justify-center gap-4">
                        <MapPin size={40} className="text-gold" />
                        <div>
                          <p className="font-cormorant text-2xl font-medium text-charcoal mb-1">
                            {property.community}
                          </p>
                          <p className="font-dm text-charcoal-light text-sm">{property.city}, UAE</p>
                          <p className="font-dm text-xs text-charcoal-light mt-2">
                            {property.coordinates.lat.toFixed(4)}°N, {property.coordinates.lng.toFixed(4)}°E
                          </p>
                        </div>
                        <a
                          href={`https://maps.google.com/?q=${property.coordinates.lat},${property.coordinates.lng}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn-outline text-sm px-4 py-2 rounded-full"
                        >
                          Open in Google Maps
                        </a>
                      </div>
                    </div>

                    <h3 className="font-cormorant text-xl font-medium text-charcoal mb-4">
                      Neighbourhood Highlights
                    </h3>
                    <p className="font-dm text-charcoal-light text-sm leading-relaxed">
                      {property.community} is one of {property.city}'s most prestigious addresses, offering world-class lifestyle amenities, excellent connectivity, and strong investment fundamentals. The area continues to attract high-calibre residents and investors from across the globe.
                    </p>
                  </div>
                )}

                {activeTab === "floorplan" && (
                  <div className="flex flex-col items-center justify-center py-16 text-center bg-cream rounded-2xl border border-dashed border-sand">
                    <Square size={48} className="text-sand mb-4" />
                    <h3 className="font-cormorant text-2xl font-medium text-charcoal mb-2">
                      Floor Plan Available
                    </h3>
                    <p className="font-dm text-charcoal-light text-sm mb-4">
                      Contact us to receive the detailed floor plan for this property.
                    </p>
                    <button
                      onClick={() => setScheduleOpen(true)}
                      className="btn-primary text-sm px-6 py-2.5 rounded-full"
                    >
                      Request Floor Plan
                    </button>
                  </div>
                )}

                {activeTab === "market" && (
                  <div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
                      {property.rentalYield && (
                        <MarketStat label="Rental Yield" value={`${property.rentalYield}%`} color="text-emerald-600" />
                      )}
                      {property.priceChangePercent && (
                        <MarketStat label="12M Price Change" value={`+${property.priceChangePercent}%`} color="text-emerald-600" />
                      )}
                      <MarketStat label="Price/sqft" value={pricePerSqft} color="text-gold" />
                      <MarketStat label="Views" value={property.viewCount.toLocaleString()} color="text-charcoal" />
                      <MarketStat label="Saves" value={property.saveCount.toLocaleString()} color="text-charcoal" />
                      <MarketStat label="Inquiries" value={property.inquiryCount.toLocaleString()} color="text-charcoal" />
                    </div>

                    <div className="bg-cream rounded-2xl p-5 border border-sand/40">
                      <h4 className="font-cormorant text-xl font-medium text-charcoal mb-4">
                        AWH Value Analysis
                      </h4>
                      <div className={cn(
                        "inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-dm font-medium border",
                        valueBadgeStyle[property.awhValueScore]
                      )}>
                        <Star size={14} />
                        {property.awhValueScore} — Based on comparable sales in {property.community}
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right sidebar */}
          <div className="lg:col-span-1">
            {/* Property details card */}
            <div className="bg-ivory rounded-2xl border border-sand/40 p-6 mb-6 sticky top-40">
              <h3 className="font-cormorant text-xl font-medium text-charcoal mb-5">
                Property Details
              </h3>
              <div className="space-y-3">
                {[
                  { label: "Type", value: property.type },
                  { label: "Status", value: property.completionStatus },
                  { label: "Category", value: property.category },
                  { label: "Furnishing", value: property.furnishing },
                  { label: "City", value: property.city },
                  { label: "Community", value: property.community },
                  property.developer ? { label: "Developer", value: property.developer } : null,
                  { label: "Listed", value: new Date(property.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) },
                  { label: "Reference", value: property.deedReference },
                ].filter(Boolean).map((item) => (
                  <div key={item!.label} className="flex items-start justify-between gap-4 py-2 border-b border-sand/40 last:border-0">
                    <span className="font-dm text-xs text-charcoal-light">{item!.label}</span>
                    <span className="font-dm text-xs font-medium text-charcoal text-right">{item!.value}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 space-y-3">
                <button
                  onClick={() => setScheduleOpen(true)}
                  className="w-full btn-primary text-sm py-3 rounded-full"
                >
                  Schedule a Viewing
                </button>
                <a
                  href={`https://wa.me/97150000000?text=I'm interested in ${encodeURIComponent(property.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 border border-gold text-gold hover:bg-gold hover:text-ivory text-sm py-3 rounded-full transition-colors duration-200 font-dm font-medium"
                >
                  <MessageCircle size={16} />
                  WhatsApp Agent
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Similar properties */}
        {similarProperties.length > 0 && (
          <section className="mt-16">
            <h2 className="section-title mb-8">Similar Properties</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {similarProperties.map((p, i) => (
                <PropertyCard key={p.id} property={p} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-charcoal/95 z-[100] flex items-center justify-center"
          >
            <button
              onClick={() => setLightboxOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              aria-label="Close"
            >
              <X size={24} className="text-ivory" />
            </button>

            <button
              onClick={() => setCurrentImg((i) => (i - 1 + property.images.length) % property.images.length)}
              className="absolute left-4 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              aria-label="Previous"
            >
              <ChevronLeft size={24} className="text-ivory" />
            </button>

            <div className="relative w-full max-w-4xl aspect-video mx-8">
              <Image
                src={property.images[currentImg]}
                alt={`Photo ${currentImg + 1}`}
                fill
                className="object-contain"
                sizes="100vw"
              />
            </div>

            <button
              onClick={() => setCurrentImg((i) => (i + 1) % property.images.length)}
              className="absolute right-4 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
              aria-label="Next"
            >
              <ChevronRight size={24} className="text-ivory" />
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 font-dm text-ivory/60 text-sm">
              {currentImg + 1} / {property.images.length}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Schedule viewing modal */}
      <AnimatePresence>
        {scheduleOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-charcoal/50 z-50"
              onClick={() => setScheduleOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed inset-x-4 top-1/2 -translate-y-1/2 max-w-md mx-auto bg-ivory rounded-2xl z-50 p-8 shadow-2xl"
            >
              <button
                onClick={() => setScheduleOpen(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-cream transition-colors"
              >
                <X size={18} className="text-charcoal" />
              </button>
              <h3 className="font-cormorant text-2xl font-medium text-charcoal mb-1">
                Schedule a Viewing
              </h3>
              <p className="font-dm text-sm text-charcoal-light mb-6">
                {property.title}
              </p>
              <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); setScheduleOpen(false); }}>
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full px-4 py-3 rounded-xl border border-sand text-sm font-dm bg-cream focus:outline-none focus:border-gold text-charcoal"
                  required
                />
                <input
                  type="tel"
                  placeholder="Phone number"
                  className="w-full px-4 py-3 rounded-xl border border-sand text-sm font-dm bg-cream focus:outline-none focus:border-gold text-charcoal"
                  required
                />
                <input
                  type="email"
                  placeholder="Email address"
                  className="w-full px-4 py-3 rounded-xl border border-sand text-sm font-dm bg-cream focus:outline-none focus:border-gold text-charcoal"
                />
                <input
                  type="date"
                  className="w-full px-4 py-3 rounded-xl border border-sand text-sm font-dm bg-cream focus:outline-none focus:border-gold text-charcoal"
                  min={new Date().toISOString().split("T")[0]}
                  required
                />
                <button type="submit" className="w-full btn-primary py-3 rounded-full text-sm">
                  Confirm Viewing Request
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

function StatItem({ label, value, icon }: { label: string; value: string; icon: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2 text-center">
      <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center">
        {icon}
      </div>
      <div className="font-cormorant text-lg font-medium text-charcoal leading-none">{value}</div>
      <div className="text-xs font-dm text-charcoal-light">{label}</div>
    </div>
  );
}

function MarketStat({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <div className="bg-cream rounded-xl p-4 border border-sand/40 text-center">
      <div className={`font-cormorant text-2xl font-medium ${color}`}>{value}</div>
      <div className="text-xs font-dm text-charcoal-light mt-1">{label}</div>
    </div>
  );
}
