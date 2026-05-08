"use client";
import { motion } from "framer-motion";
import { ShieldCheck, Users, Star, TrendingUp } from "lucide-react";

const signals = [
  { icon: ShieldCheck, value: "1,842", label: "Verified Properties", sub: "Title deed confirmed" },
  { icon: Users, value: "340+", label: "Affiliate Network", sub: "Active across UAE" },
  { icon: Star, value: "4.9/5", label: "Client Satisfaction", sub: "From 2,100+ reviews" },
  { icon: TrendingUp, value: "AED 12B+", label: "Transaction Value", sub: "Facilitated in 2024" },
];

export default function TrustSignals() {
  return (
    <section className="bg-charcoal py-8 sm:py-10">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {signals.map(({ icon: Icon, value, label, sub }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col items-center text-center lg:flex-row lg:items-center lg:text-left gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center flex-shrink-0">
                <Icon size={20} className="text-gold" />
              </div>
              <div>
                <div className="font-cormorant text-2xl font-semibold text-ivory leading-none">
                  {value}
                </div>
                <div className="text-xs font-dm font-medium text-sand mt-0.5">{label}</div>
                <div className="text-xs font-dm text-sand/50">{sub}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
