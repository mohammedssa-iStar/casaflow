"use client";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { TrendingUp } from "lucide-react";
import { neighborhoodStats } from "@/lib/data";

const communityImages: Record<string, string> = {
  "Palm Jumeirah": "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=600&q=80",
  "Downtown Dubai": "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80",
  "Dubai Marina": "https://images.unsplash.com/photo-1570129477492-45c003edd2be?w=600&q=80",
  "Saadiyat Island": "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=600&q=80",
  "Al Reem Island": "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80",
  "Yas Island": "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80",
  "Business Bay": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
  "Al Maryah Island": "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80",
};

export default function CommunityShowcase() {
  return (
    <section className="py-16 sm:py-24 bg-ivory">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-12">
          <span className="text-xs font-dm font-medium tracking-[0.25em] uppercase text-gold mb-2 block">
            Prime Locations
          </span>
          <h2 className="section-title">Explore Communities</h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {neighborhoodStats.map(({ community, city, avgPricePerSqft, rentalYield, priceChangePercent, totalListings }, i) => {
            const imgSrc = communityImages[community] || "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80";
            return (
              <motion.div
                key={community}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={i === 0 ? "md:col-span-2 md:row-span-2" : ""}
              >
                <Link
                  href={`/search?community=${encodeURIComponent(community)}`}
                  className="group relative block rounded-2xl overflow-hidden h-48 md:h-full"
                  style={{ minHeight: i === 0 ? "400px" : "180px" }}
                >
                  <Image
                    src={imgSrc}
                    alt={community}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-charcoal/20 to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-xs font-dm text-ivory/70 mb-0.5">{city}</p>
                    <h3 className={`font-cormorant text-ivory font-medium leading-tight mb-2 ${i === 0 ? "text-2xl" : "text-lg"}`}>
                      {community}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-dm text-ivory/70">
                        AED {avgPricePerSqft.toLocaleString()}/sqft
                      </span>
                      <span className="flex items-center gap-1 text-xs font-dm font-medium text-emerald-400">
                        <TrendingUp size={11} />
                        +{priceChangePercent}%
                      </span>
                    </div>
                    <div className="mt-2 text-xs font-dm text-ivory/60">
                      {totalListings} listings · {rentalYield}% yield
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
