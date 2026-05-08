"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, BarChart2, Calculator, MapPin } from "lucide-react";
import { neighborhoodStats } from "@/lib/data";

const demandLabel = (score: number) => {
  if (score >= 95) return "Exceptional";
  if (score >= 88) return "Very High";
  if (score >= 80) return "High";
  return "Moderate";
};

const demandColor = (score: number) => {
  if (score >= 95) return "text-emerald-600 bg-emerald-50 border-emerald-200";
  if (score >= 88) return "text-blue-600 bg-blue-50 border-blue-200";
  if (score >= 80) return "text-amber-600 bg-amber-50 border-amber-200";
  return "text-charcoal-light bg-cream border-sand";
};

export default function MarketIndexPage() {
  const [propertyValue, setPropertyValue] = useState(5000000);
  const [rentalIncome, setRentalIncome] = useState(300000);
  const [financing, setFinancing] = useState(70);
  const [cityFilter, setCityFilter] = useState<"All" | "Dubai" | "Abu Dhabi">("All");

  const filteredStats = neighborhoodStats.filter(
    (n) => cityFilter === "All" || n.city === cityFilter
  );

  const loanAmount = propertyValue * (financing / 100);
  const downPayment = propertyValue - loanAmount;
  const annualInterest = loanAmount * 0.035;
  const grossYield = (rentalIncome / propertyValue) * 100;
  const netYield = ((rentalIncome - annualInterest - propertyValue * 0.01) / propertyValue) * 100;
  const fiveYearValue = propertyValue * Math.pow(1.12, 5);
  const fiveYearProfit = fiveYearValue - propertyValue + rentalIncome * 5;

  return (
    <div className="min-h-screen bg-cream pt-20">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="mb-10">
          <span className="text-xs font-dm font-medium tracking-[0.25em] uppercase text-gold mb-2 block">
            Market Intelligence
          </span>
          <h1 className="font-cormorant text-5xl font-light text-charcoal mb-3">
            AWH Market Index
          </h1>
          <p className="font-dm text-charcoal-light max-w-xl leading-relaxed">
            Real-time price intelligence across Abu Dhabi and Dubai's most prestigious communities. Data updated daily from verified transactions.
          </p>
        </div>

        {/* City filter */}
        <div className="flex gap-2 mb-8">
          {(["All", "Dubai", "Abu Dhabi"] as const).map((city) => (
            <button
              key={city}
              onClick={() => setCityFilter(city)}
              className={`px-4 py-2 rounded-full text-sm font-dm font-medium transition-all duration-200 ${
                cityFilter === city
                  ? "bg-gold text-ivory"
                  : "bg-ivory border border-sand text-charcoal-light hover:border-gold hover:text-gold"
              }`}
            >
              {city}
            </button>
          ))}
        </div>

        {/* Community cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {filteredStats.map(({ community, city, avgPricePerSqft, rentalYield, priceChangePercent, demandScore, totalListings }, i) => (
            <motion.div
              key={community}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-ivory rounded-2xl border border-sand/40 p-5 hover:border-gold/40 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <p className="text-xs font-dm text-charcoal-light">{city}</p>
                  <h3 className="font-cormorant text-lg font-medium text-charcoal leading-tight">
                    {community}
                  </h3>
                </div>
                <span
                  className={`text-xs font-dm font-medium px-2 py-1 rounded-full border flex-shrink-0 ml-2 ${demandColor(demandScore)}`}
                >
                  {demandLabel(demandScore)}
                </span>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-dm text-charcoal-light">Avg price/sqft</span>
                  <span className="font-dm text-sm font-semibold text-charcoal">
                    AED {avgPricePerSqft.toLocaleString()}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-dm text-charcoal-light">Rental yield</span>
                  <span className="font-dm text-sm font-semibold text-emerald-600">
                    {rentalYield}%
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-dm text-charcoal-light">12M change</span>
                  <span className="flex items-center gap-1 font-dm text-sm font-semibold text-emerald-600">
                    <TrendingUp size={12} />
                    +{priceChangePercent}%
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-dm text-charcoal-light">Demand score</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-1.5 bg-sand/30 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gold rounded-full"
                        style={{ width: `${demandScore}%` }}
                      />
                    </div>
                    <span className="font-dm text-xs font-semibold text-charcoal">{demandScore}</span>
                  </div>
                </div>
                <div className="pt-2 border-t border-sand/40">
                  <span className="text-xs font-dm text-charcoal-light">{totalListings} active listings</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ROI Calculator */}
        <div className="bg-charcoal rounded-2xl p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gold/20 flex items-center justify-center">
              <Calculator size={20} className="text-gold" />
            </div>
            <div>
              <h2 className="font-cormorant text-2xl font-medium text-ivory">Investment ROI Calculator</h2>
              <p className="font-dm text-xs text-sand/60">Calculate gross yield, net yield, and 5-year projection</p>
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Inputs */}
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-dm font-medium text-sand/70 uppercase tracking-wider mb-2">
                  Property Value (AED)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min={500000}
                    max={50000000}
                    step={100000}
                    value={propertyValue}
                    onChange={(e) => setPropertyValue(Number(e.target.value))}
                    className="flex-1 accent-gold"
                  />
                  <span className="font-cormorant text-xl text-gold font-medium w-28 text-right">
                    AED {(propertyValue / 1000000).toFixed(1)}M
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-dm font-medium text-sand/70 uppercase tracking-wider mb-2">
                  Expected Annual Rental Income (AED)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min={30000}
                    max={3000000}
                    step={10000}
                    value={rentalIncome}
                    onChange={(e) => setRentalIncome(Number(e.target.value))}
                    className="flex-1 accent-gold"
                  />
                  <span className="font-cormorant text-xl text-gold font-medium w-28 text-right">
                    AED {(rentalIncome / 1000).toFixed(0)}K
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-dm font-medium text-sand/70 uppercase tracking-wider mb-2">
                  Financing (% Mortgage)
                </label>
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min={0}
                    max={80}
                    step={5}
                    value={financing}
                    onChange={(e) => setFinancing(Number(e.target.value))}
                    className="flex-1 accent-gold"
                  />
                  <span className="font-cormorant text-xl text-gold font-medium w-28 text-right">
                    {financing}% LTV
                  </span>
                </div>
              </div>
            </div>

            {/* Results */}
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Down Payment", value: `AED ${(downPayment / 1000000).toFixed(2)}M`, sub: `${100 - financing}% equity` },
                { label: "Gross Yield", value: `${grossYield.toFixed(1)}%`, sub: "Annual rental / value", positive: true },
                { label: "Net Yield", value: `${netYield.toFixed(1)}%`, sub: "After financing & fees", positive: netYield > 0 },
                { label: "5-Year Value", value: `AED ${(fiveYearValue / 1000000).toFixed(1)}M`, sub: "At 12% avg growth", positive: true },
                { label: "5-Year Total Return", value: `AED ${(fiveYearProfit / 1000000).toFixed(1)}M`, sub: "Capital + rental income", positive: true },
                { label: "ROI", value: `${((fiveYearProfit / propertyValue) * 100).toFixed(0)}%`, sub: "5-year total ROI", positive: true },
              ].map(({ label, value, sub, positive }) => (
                <div key={label} className="bg-white/5 border border-white/10 rounded-xl p-4">
                  <div className={`font-cormorant text-2xl font-semibold ${positive ? "text-gold" : "text-ivory"}`}>
                    {value}
                  </div>
                  <div className="font-dm text-xs text-sand/80 mt-0.5">{label}</div>
                  <div className="font-dm text-[10px] text-sand/50 mt-0.5">{sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Heatmap placeholder */}
        <div className="mt-10 bg-ivory rounded-2xl border border-sand/40 p-8 text-center">
          <MapPin size={40} className="text-sand mx-auto mb-4" />
          <h3 className="font-cormorant text-2xl font-medium text-charcoal mb-2">Price Heatmap</h3>
          <p className="font-dm text-sm text-charcoal-light max-w-sm mx-auto">
            Interactive price heatmap powered by Mapbox. Configure your Mapbox API key to enable this feature.
          </p>
          <button className="mt-4 btn-outline text-sm px-6 py-2.5 rounded-full">
            View Search Map Instead
          </button>
        </div>
      </div>
    </div>
  );
}
