"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  TrendingUp, Users, Award, Copy, Check, Download,
  DollarSign, Target, Star, Trophy, ArrowUpRight, ChevronRight
} from "lucide-react";
import { affiliates } from "@/lib/data";
import { formatPrice } from "@/lib/data";

const DEMO_AFFILIATE = affiliates[0];
const LEADERBOARD = affiliates.sort((a, b) => b.totalEarned - a.totalEarned);

const tierColors: Record<string, string> = {
  Bronze: "text-amber-700 bg-amber-50 border-amber-200",
  Silver: "text-gray-600 bg-gray-50 border-gray-200",
  Gold: "text-yellow-600 bg-yellow-50 border-yellow-200",
  Platinum: "text-gold bg-gold/10 border-gold/30",
};

const tierThresholds: Record<string, number> = {
  Bronze: 0,
  Silver: 50000,
  Gold: 150000,
  Platinum: 300000,
};

const nextTier: Record<string, string> = {
  Bronze: "Silver",
  Silver: "Gold",
  Gold: "Platinum",
  Platinum: "Platinum",
};

export default function AffiliatePage() {
  const aff = DEMO_AFFILIATE;
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"overview" | "earnings" | "leaderboard">("overview");

  const copyReferral = () => {
    navigator.clipboard.writeText(`https://awhunter.ae/ref/${aff.referralCode}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const nextTierName = nextTier[aff.tier];
  const nextThreshold = tierThresholds[nextTierName] || tierThresholds.Platinum;
  const progressToNext = Math.min((aff.totalEarned / nextThreshold) * 100, 100);
  const qualifiedLeadsToBonus = 10 - (aff.qualifiedLeads % 10);

  return (
    <div className="min-h-screen bg-cream pt-20">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-dm font-medium tracking-[0.25em] uppercase text-gold mb-2 block">
              Affiliate Dashboard
            </span>
            <h1 className="font-cormorant text-4xl font-medium text-charcoal">
              Welcome, {aff.name.split(" ")[0]}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <span className={`px-4 py-2 rounded-full text-sm font-dm font-semibold border ${tierColors[aff.tier]}`}>
              {aff.tier} Affiliate
            </span>
            <button
              onClick={() => {}}
              className="btn-primary text-sm px-5 py-2.5 rounded-full"
            >
              Request Payout
            </button>
          </div>
        </div>

        {/* Commission formula */}
        <div className="bg-charcoal rounded-2xl p-6 sm:p-8 mb-8">
          <p className="text-xs font-dm text-sand/60 uppercase tracking-wider mb-3">Your Commission Formula</p>
          <div className="font-cormorant text-3xl sm:text-4xl text-ivory font-light">
            25% <span className="text-gold">×</span> 2% <span className="text-gold">×</span> Property Value{" "}
            <span className="text-gold">=</span>{" "}
            <span className="text-gold italic">Your Commission</span>
          </div>
          <p className="font-dm text-sm text-sand/60 mt-3">
            Example: For a AED 10,000,000 property → AED 10M × 2% = AED 200,000 (AWH fee) × 25% = <strong className="text-gold">AED 50,000 to you</strong>
          </p>
        </div>

        {/* Stats cards */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
          {[
            { label: "Total Clicks", value: aff.totalClicks.toLocaleString(), icon: TrendingUp, color: "text-blue-600" },
            { label: "Leads Generated", value: aff.leadsGenerated.toString(), icon: Users, color: "text-purple-600" },
            { label: "Qualified Leads", value: aff.qualifiedLeads.toString(), icon: Target, color: "text-amber-600" },
            { label: "Deals Closed", value: aff.dealsClosed.toString(), icon: Award, color: "text-emerald-600" },
            { label: "Total Earned", value: `AED ${(aff.totalEarned / 1000).toFixed(0)}K`, icon: DollarSign, color: "text-gold" },
          ].map(({ label, value, icon: Icon, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-ivory rounded-2xl p-5 border border-sand/40"
            >
              <Icon size={20} className={`${color} mb-3`} />
              <div className="font-cormorant text-3xl font-semibold text-charcoal leading-none">{value}</div>
              <div className="font-dm text-xs text-charcoal-light mt-1">{label}</div>
            </motion.div>
          ))}
        </div>

        {/* Referral link + tier progress */}
        <div className="grid sm:grid-cols-2 gap-6 mb-8">
          {/* Referral link */}
          <div className="bg-ivory rounded-2xl p-6 border border-sand/40">
            <h3 className="font-cormorant text-xl font-medium text-charcoal mb-4">Your Referral Link</h3>
            <div className="flex items-center gap-2 bg-cream rounded-xl border border-sand p-3 mb-4">
              <code className="flex-1 text-xs font-dm text-charcoal truncate">
                awhunter.ae/ref/{aff.referralCode}
              </code>
              <button
                onClick={copyReferral}
                className="flex-shrink-0 w-8 h-8 rounded-lg bg-gold flex items-center justify-center hover:bg-gold-dark transition-colors"
                aria-label="Copy link"
              >
                {copied ? <Check size={14} className="text-ivory" /> : <Copy size={14} className="text-ivory" />}
              </button>
            </div>
            <div className="flex gap-2">
              <button className="flex-1 flex items-center justify-center gap-2 text-xs font-dm font-medium border border-sand rounded-xl py-2 hover:border-gold hover:text-gold transition-colors text-charcoal-light">
                <Download size={13} />
                Marketing Kit
              </button>
              <button className="flex-1 flex items-center justify-center gap-2 text-xs font-dm font-medium border border-sand rounded-xl py-2 hover:border-gold hover:text-gold transition-colors text-charcoal-light">
                <ArrowUpRight size={13} />
                Share Link
              </button>
            </div>
          </div>

          {/* Tier progress */}
          <div className="bg-ivory rounded-2xl p-6 border border-sand/40">
            <h3 className="font-cormorant text-xl font-medium text-charcoal mb-1">Tier Progress</h3>
            <p className="font-dm text-xs text-charcoal-light mb-4">
              {aff.tier !== "Platinum"
                ? `AED ${((nextThreshold - aff.totalEarned) / 1000).toFixed(0)}K more to reach ${nextTierName}`
                : "You have reached the highest tier!"}
            </p>

            <div className="flex items-center justify-between mb-2">
              <span className={`text-xs font-dm font-semibold px-2.5 py-1 rounded-full border ${tierColors[aff.tier]}`}>
                {aff.tier}
              </span>
              {aff.tier !== "Platinum" && (
                <span className={`text-xs font-dm font-semibold px-2.5 py-1 rounded-full border ${tierColors[nextTierName]}`}>
                  {nextTierName}
                </span>
              )}
            </div>
            <div className="h-2 bg-sand/30 rounded-full overflow-hidden mb-4">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progressToNext}%` }}
                transition={{ duration: 1, delay: 0.5 }}
                className="h-full bg-gold rounded-full"
              />
            </div>

            {/* Bonus tracker */}
            <div className="bg-cream rounded-xl p-4 border border-sand/40">
              <div className="flex items-center gap-2 mb-2">
                <Trophy size={14} className="text-gold" />
                <span className="text-xs font-dm font-semibold text-charcoal">AED 1,000 Bonus Tracker</span>
              </div>
              <p className="text-xs font-dm text-charcoal-light mb-2">
                {qualifiedLeadsToBonus} more qualified leads until your next AED 1,000 bonus
              </p>
              <div className="h-1.5 bg-sand/30 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gold rounded-full transition-all duration-500"
                  style={{ width: `${((10 - qualifiedLeadsToBonus) / 10) * 100}%` }}
                />
              </div>
              <div className="flex justify-between mt-1">
                <span className="text-[10px] font-dm text-charcoal-light">0</span>
                <span className="text-[10px] font-dm text-charcoal-light">10</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs: earnings + leaderboard */}
        <div className="bg-ivory rounded-2xl border border-sand/40">
          <div className="flex border-b border-sand/40">
            {(["overview", "earnings", "leaderboard"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex-1 py-4 text-sm font-dm font-medium capitalize transition-colors ${
                  activeTab === tab
                    ? "text-gold border-b-2 border-gold"
                    : "text-charcoal-light hover:text-charcoal"
                }`}
              >
                {tab === "overview" ? "Performance" : tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          <div className="p-6">
            {activeTab === "earnings" && (
              <div>
                <h3 className="font-cormorant text-xl font-medium text-charcoal mb-4">Earnings History</h3>
                <div className="space-y-3">
                  {aff.earnings.map((e) => (
                    <div
                      key={e.id}
                      className="flex items-center justify-between py-4 border-b border-sand/30 last:border-0"
                    >
                      <div>
                        <div className="font-dm text-sm font-medium text-charcoal">{e.propertyTitle}</div>
                        <div className="font-dm text-xs text-charcoal-light mt-0.5">
                          {new Date(e.dealDate).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
                          {" · "}
                          Property value: AED {(e.propertyValue / 1000000).toFixed(1)}M
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-cormorant text-xl font-semibold text-charcoal">
                          AED {e.commission.toLocaleString()}
                        </div>
                        <span
                          className={`text-xs font-dm font-medium px-2 py-0.5 rounded-full ${
                            e.status === "Paid"
                              ? "bg-emerald-50 text-emerald-600"
                              : "bg-amber-50 text-amber-600"
                          }`}
                        >
                          {e.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "leaderboard" && (
              <div>
                <h3 className="font-cormorant text-xl font-medium text-charcoal mb-4">Monthly Leaderboard</h3>
                <div className="space-y-3">
                  {LEADERBOARD.map((a, i) => (
                    <div
                      key={a.id}
                      className={`flex items-center gap-4 p-4 rounded-xl ${
                        a.id === aff.id ? "bg-gold/10 border border-gold/30" : "bg-cream border border-sand/40"
                      }`}
                    >
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-dm font-bold ${
                          i === 0
                            ? "bg-yellow-400 text-white"
                            : i === 1
                            ? "bg-gray-300 text-gray-700"
                            : i === 2
                            ? "bg-amber-600 text-white"
                            : "bg-sand text-charcoal-light"
                        }`}
                      >
                        {i + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-dm font-medium text-charcoal text-sm truncate">{a.name}</div>
                        <div className="text-xs font-dm text-charcoal-light">
                          {a.dealsClosed} deals · {a.qualifiedLeads} qualified leads
                        </div>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <div className="font-cormorant text-lg font-semibold text-charcoal">
                          AED {(a.totalEarned / 1000).toFixed(0)}K
                        </div>
                        <span className={`text-xs font-dm font-medium px-2 py-0.5 rounded-full border ${tierColors[a.tier]}`}>
                          {a.tier}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "overview" && (
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-cormorant text-lg font-medium text-charcoal mb-3">Conversion Funnel</h4>
                  {[
                    { label: "Total Clicks", value: aff.totalClicks, color: "bg-blue-400" },
                    { label: "Leads Generated", value: aff.leadsGenerated, color: "bg-purple-400" },
                    { label: "Qualified Leads", value: aff.qualifiedLeads, color: "bg-amber-400" },
                    { label: "Deals Closed", value: aff.dealsClosed, color: "bg-emerald-400" },
                  ].map(({ label, value, color }) => (
                    <div key={label} className="mb-3">
                      <div className="flex justify-between mb-1">
                        <span className="text-xs font-dm text-charcoal-light">{label}</span>
                        <span className="text-xs font-dm font-medium text-charcoal">{value}</span>
                      </div>
                      <div className="h-2 bg-sand/30 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${color} rounded-full`}
                          style={{ width: `${(value / aff.totalClicks) * 100}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
                <div>
                  <h4 className="font-cormorant text-lg font-medium text-charcoal mb-3">Quick Actions</h4>
                  <div className="space-y-2">
                    {[
                      "Share a property listing",
                      "Download marketing materials",
                      "View commission calculator",
                      "Contact AWH support",
                    ].map((action) => (
                      <button
                        key={action}
                        className="w-full flex items-center justify-between p-3 rounded-xl bg-cream border border-sand hover:border-gold hover:text-gold transition-colors text-sm font-dm text-charcoal"
                      >
                        {action}
                        <ChevronRight size={14} />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
