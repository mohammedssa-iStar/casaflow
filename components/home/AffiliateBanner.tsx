"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, DollarSign, Users, Award } from "lucide-react";

export default function AffiliateBanner() {
  return (
    <section className="py-16 sm:py-24 bg-charcoal relative overflow-hidden">
      {/* Decorative background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(45deg, #B8976A 0px, #B8976A 1px, transparent 1px, transparent 60px)`,
          }}
        />
      </div>

      <div className="relative max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-xs font-dm font-medium tracking-[0.25em] uppercase text-gold mb-4 block">
              Affiliate Programme
            </span>
            <h2 className="font-cormorant text-4xl sm:text-5xl font-light text-ivory leading-tight mb-4">
              Earn Exceptional
              <br />
              <span className="text-gold italic">Commissions</span>
            </h2>
            <p className="font-dm text-sand/70 leading-relaxed mb-8 max-w-md">
              Join the A W Hunter affiliate network and earn 25% of our 2% commission on every deal you close. For a AED 10M property, that's AED 50,000 in your pocket.
            </p>

            <div className="font-dm text-sand/60 text-sm mb-2">Commission formula:</div>
            <div className="inline-block bg-gold/10 border border-gold/30 rounded-xl px-5 py-3 mb-8">
              <span className="font-cormorant text-2xl font-medium text-gold">
                25% × 2% × Property Value = Your Commission
              </span>
            </div>

            <Link
              href="/affiliate"
              className="inline-flex items-center gap-2 btn-primary rounded-full px-8 py-3"
            >
              Become an Affiliate
              <ArrowRight size={16} />
            </Link>
          </motion.div>

          {/* Right: stats cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 gap-4"
          >
            {[
              {
                icon: DollarSign,
                title: "AED 324,000",
                subtitle: "Highest earner in 2024",
                detail: "18 deals closed · Platinum tier",
              },
              {
                icon: Users,
                title: "340+ Affiliates",
                subtitle: "Active across the UAE",
                detail: "Bronze to Platinum tiers",
              },
              {
                icon: Award,
                title: "AED 1,000 Bonus",
                subtitle: "Every 10 qualified leads",
                detail: "Plus monthly leaderboard prizes",
              },
            ].map(({ icon: Icon, title, subtitle, detail }) => (
              <div
                key={title}
                className="flex items-start gap-4 bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-gold/30 transition-colors duration-200"
              >
                <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Icon size={18} className="text-gold" />
                </div>
                <div>
                  <div className="font-cormorant text-xl font-semibold text-ivory">{title}</div>
                  <div className="font-dm text-sm text-sand/80 mt-0.5">{subtitle}</div>
                  <div className="font-dm text-xs text-sand/50 mt-0.5">{detail}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
