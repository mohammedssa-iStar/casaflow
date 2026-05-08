"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Plus, Eye, Heart, MessageCircle, CheckCircle2, Clock,
  XCircle, BarChart2, Upload, ChevronRight, Star
} from "lucide-react";
import { properties, propertyOwners } from "@/lib/data";
import { formatPrice } from "@/lib/data";

const DEMO_OWNER = propertyOwners[0];
const OWNER_PROPERTIES = properties.filter((p) => p.ownerId === "owner-001").slice(0, 6);

const WIZARD_STEPS = ["Property Details", "Media Upload", "Pricing", "Deed Upload", "Review"];

const deedStatuses = {
  "awh-001": "Verified",
  "awh-010": "Verified",
  "awh-017": "Pending",
  "awh-019": "Verified",
  "awh-027": "Rejected",
  "awh-032": "Verified",
} as Record<string, string>;

const deedBadge: Record<string, string> = {
  Verified: "bg-emerald-50 text-emerald-600 border-emerald-200",
  Pending: "bg-amber-50 text-amber-600 border-amber-200",
  Rejected: "bg-rose-50 text-rose-600 border-rose-200",
};

const deedIcon: Record<string, React.ReactNode> = {
  Verified: <CheckCircle2 size={12} />,
  Pending: <Clock size={12} />,
  Rejected: <XCircle size={12} />,
};

export default function OwnerPortalPage() {
  const [activeTab, setActiveTab] = useState<"listings" | "inquiries" | "analytics" | "new">("listings");
  const [wizardStep, setWizardStep] = useState(0);

  const totalViews = OWNER_PROPERTIES.reduce((s, p) => s + p.viewCount, 0);
  const totalSaves = OWNER_PROPERTIES.reduce((s, p) => s + p.saveCount, 0);
  const totalInquiries = OWNER_PROPERTIES.reduce((s, p) => s + p.inquiryCount, 0);

  return (
    <div className="min-h-screen bg-cream pt-20">
      <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-dm font-medium tracking-[0.25em] uppercase text-gold mb-2 block">
              Owner Portal
            </span>
            <h1 className="font-cormorant text-4xl font-medium text-charcoal">
              {DEMO_OWNER.name}
            </h1>
            <div className="flex items-center gap-2 mt-1">
              <CheckCircle2 size={14} className="text-emerald-500" />
              <span className="text-xs font-dm text-charcoal-light">Verified Property Owner</span>
            </div>
          </div>

          <button
            onClick={() => setActiveTab("new")}
            className="btn-primary text-sm px-6 py-3 rounded-full flex items-center gap-2"
          >
            <Plus size={16} />
            List New Property
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Active Listings", value: OWNER_PROPERTIES.length.toString(), icon: BarChart2, color: "text-gold" },
            { label: "Total Views", value: totalViews.toLocaleString(), icon: Eye, color: "text-blue-500" },
            { label: "Saves", value: totalSaves.toLocaleString(), icon: Heart, color: "text-rose-500" },
            { label: "Inquiries", value: totalInquiries.toString(), icon: MessageCircle, color: "text-purple-500" },
          ].map(({ label, value, icon: Icon, color }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-ivory rounded-2xl p-5 border border-sand/40"
            >
              <Icon size={20} className={`${color} mb-3`} />
              <div className="font-cormorant text-3xl font-semibold text-charcoal">{value}</div>
              <div className="font-dm text-xs text-charcoal-light mt-1">{label}</div>
            </motion.div>
          ))}
        </div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 bg-ivory border border-sand/40 rounded-xl mb-8 w-full sm:w-auto sm:inline-flex">
          {(["listings", "inquiries", "analytics", "new"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-sm font-dm font-medium capitalize transition-all duration-200 ${
                activeTab === tab
                  ? "bg-gold text-ivory shadow-sm"
                  : "text-charcoal-light hover:text-charcoal"
              }`}
            >
              {tab === "new" ? "New Listing" : tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "listings" && (
            <motion.div
              key="listings"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <div className="bg-ivory rounded-2xl border border-sand/40 overflow-hidden">
                <div className="p-5 border-b border-sand/40">
                  <h3 className="font-cormorant text-xl font-medium text-charcoal">My Listings</h3>
                  <p className="font-dm text-xs text-charcoal-light mt-0.5">
                    Unlimited free listings — no subscription required
                  </p>
                </div>
                <div className="divide-y divide-sand/30">
                  {OWNER_PROPERTIES.map((property) => {
                    const deedStatus = deedStatuses[property.id] || "Pending";
                    return (
                      <div key={property.id} className="p-5 flex items-center gap-4">
                        <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                          <Image
                            src={property.images[0]}
                            alt={property.title}
                            fill
                            className="object-cover"
                            sizes="64px"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <Link
                            href={`/properties/${property.id}`}
                            className="font-dm font-medium text-charcoal text-sm hover:text-gold transition-colors line-clamp-1"
                          >
                            {property.title}
                          </Link>
                          <div className="flex items-center gap-3 mt-1 flex-wrap">
                            <span className="text-xs font-dm text-charcoal-light">
                              {formatPrice(property.price, "AED")}
                            </span>
                            <span
                              className={`flex items-center gap-1 text-xs font-dm font-medium px-2 py-0.5 rounded-full border ${deedBadge[deedStatus]}`}
                            >
                              {deedIcon[deedStatus]}
                              {deedStatus}
                            </span>
                          </div>
                        </div>
                        <div className="hidden sm:flex items-center gap-6 text-xs font-dm text-charcoal-light flex-shrink-0">
                          <span className="flex items-center gap-1">
                            <Eye size={12} /> {property.viewCount.toLocaleString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <Heart size={12} /> {property.saveCount}
                          </span>
                          <span className="flex items-center gap-1">
                            <MessageCircle size={12} /> {property.inquiryCount}
                          </span>
                        </div>
                        <div className="flex-shrink-0 flex items-center gap-2">
                          <button className="text-xs font-dm text-charcoal-light hover:text-gold transition-colors border border-sand rounded-lg px-3 py-1.5">
                            Edit
                          </button>
                          <button className="text-xs font-dm text-gold border border-gold rounded-lg px-3 py-1.5 hover:bg-gold hover:text-ivory transition-colors">
                            Boost
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "inquiries" && (
            <motion.div
              key="inquiries"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-ivory rounded-2xl border border-sand/40 p-6"
            >
              <h3 className="font-cormorant text-xl font-medium text-charcoal mb-4">Inquiry Inbox</h3>
              <div className="space-y-4">
                {[
                  { name: "Rashid Al Mansoori", property: "Sky Penthouse with Full Sea Panorama", time: "2 hours ago", msg: "I'd like to schedule a viewing this weekend. Are you available on Saturday?" },
                  { name: "Sarah Thompson", property: "Saadiyat Beach Estate", time: "Yesterday", msg: "Very interested in the property. Can you share the floor plan?" },
                  { name: "James Chen", property: "Rosewood Residences", time: "2 days ago", msg: "Is the price negotiable? Happy to discuss further." },
                ].map((inquiry) => (
                  <div key={inquiry.name} className="flex items-start gap-4 p-4 bg-cream rounded-xl border border-sand/40">
                    <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center text-gold font-cormorant font-semibold flex-shrink-0">
                      {inquiry.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-dm font-medium text-charcoal text-sm">{inquiry.name}</span>
                        <span className="text-xs font-dm text-charcoal-light">{inquiry.time}</span>
                      </div>
                      <p className="text-xs font-dm text-charcoal-light mt-0.5 mb-1">{inquiry.property}</p>
                      <p className="text-sm font-dm text-charcoal line-clamp-2">{inquiry.msg}</p>
                    </div>
                    <button className="flex-shrink-0 btn-primary text-xs px-3 py-1.5 rounded-full">
                      Reply
                    </button>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "analytics" && (
            <motion.div
              key="analytics"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-ivory rounded-2xl border border-sand/40 p-6"
            >
              <h3 className="font-cormorant text-xl font-medium text-charcoal mb-6">Listing Analytics</h3>
              <div className="space-y-4">
                {OWNER_PROPERTIES.map((p) => (
                  <div key={p.id} className="p-4 bg-cream rounded-xl border border-sand/40">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-dm text-sm font-medium text-charcoal line-clamp-1 flex-1">
                        {p.title}
                      </span>
                      <Link href={`/properties/${p.id}`} className="text-xs text-gold hover:underline ml-2 flex-shrink-0">
                        View
                      </Link>
                    </div>
                    <div className="grid grid-cols-3 gap-3 text-center">
                      {[
                        { label: "Views", value: p.viewCount.toLocaleString() },
                        { label: "Saves", value: p.saveCount.toString() },
                        { label: "Enquiries", value: p.inquiryCount.toString() },
                      ].map(({ label, value }) => (
                        <div key={label}>
                          <div className="font-cormorant text-xl font-semibold text-charcoal">{value}</div>
                          <div className="text-xs font-dm text-charcoal-light">{label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "new" && (
            <motion.div
              key="new"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-ivory rounded-2xl border border-sand/40 p-6"
            >
              <h3 className="font-cormorant text-2xl font-medium text-charcoal mb-2">List a New Property</h3>
              <p className="font-dm text-sm text-charcoal-light mb-6">
                Free listings — no subscription required. Deed verification included.
              </p>

              {/* Wizard steps */}
              <div className="flex items-center gap-2 mb-8 overflow-x-auto scrollbar-hide pb-2">
                {WIZARD_STEPS.map((label, i) => (
                  <div key={label} className="flex items-center gap-2 flex-shrink-0">
                    <button
                      onClick={() => setWizardStep(i)}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-dm font-medium transition-all ${
                        wizardStep === i
                          ? "bg-gold text-ivory"
                          : wizardStep > i
                          ? "bg-emerald-100 text-emerald-700"
                          : "bg-cream border border-sand text-charcoal-light"
                      }`}
                    >
                      <span className="w-4 h-4 rounded-full flex items-center justify-center text-[10px] bg-white/20">
                        {wizardStep > i ? "✓" : i + 1}
                      </span>
                      {label}
                    </button>
                    {i < WIZARD_STEPS.length - 1 && (
                      <ChevronRight size={14} className="text-sand flex-shrink-0" />
                    )}
                  </div>
                ))}
              </div>

              {/* Step content */}
              {wizardStep === 0 && (
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-dm font-semibold uppercase tracking-wider text-charcoal-light mb-2">
                      Property Title
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Stunning Sea-View Penthouse in Al Reem Island"
                      className="w-full px-4 py-3 rounded-xl border border-sand text-sm font-dm bg-cream focus:outline-none focus:border-gold text-charcoal"
                    />
                  </div>
                  {[
                    { label: "Property Type", placeholder: "Apartment", type: "select" },
                    { label: "Category", placeholder: "Buy", type: "select" },
                    { label: "City", placeholder: "Abu Dhabi / Dubai", type: "select" },
                    { label: "Community", placeholder: "Al Reem Island", type: "text" },
                    { label: "Bedrooms", placeholder: "3", type: "number" },
                    { label: "Bathrooms", placeholder: "3", type: "number" },
                    { label: "Area (sqft)", placeholder: "1,800", type: "number" },
                    { label: "Completion Status", placeholder: "Ready", type: "select" },
                  ].map(({ label, placeholder, type }) => (
                    <div key={label}>
                      <label className="block text-xs font-dm font-semibold uppercase tracking-wider text-charcoal-light mb-2">
                        {label}
                      </label>
                      <input
                        type={type === "select" ? "text" : type}
                        placeholder={placeholder}
                        className="w-full px-4 py-3 rounded-xl border border-sand text-sm font-dm bg-cream focus:outline-none focus:border-gold text-charcoal"
                      />
                    </div>
                  ))}
                </div>
              )}

              {wizardStep === 1 && (
                <div>
                  <div className="border-2 border-dashed border-sand rounded-2xl p-10 text-center hover:border-gold transition-colors cursor-pointer">
                    <Upload size={32} className="text-sand mx-auto mb-3" />
                    <p className="font-cormorant text-xl font-medium text-charcoal mb-1">
                      Upload Property Photos
                    </p>
                    <p className="font-dm text-sm text-charcoal-light mb-4">
                      Drag and drop or click to upload. Max 20 photos, 10MB each.
                    </p>
                    <button className="btn-outline text-sm px-6 py-2.5 rounded-full">
                      Choose Files
                    </button>
                  </div>
                </div>
              )}

              {wizardStep === 2 && (
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { label: "Asking Price (AED)", placeholder: "3,500,000" },
                    { label: "Price per sqft (AED)", placeholder: "1,800" },
                    { label: "Service Charge (AED/year)", placeholder: "25,000" },
                  ].map(({ label, placeholder }) => (
                    <div key={label}>
                      <label className="block text-xs font-dm font-semibold uppercase tracking-wider text-charcoal-light mb-2">
                        {label}
                      </label>
                      <input
                        type="number"
                        placeholder={placeholder}
                        className="w-full px-4 py-3 rounded-xl border border-sand text-sm font-dm bg-cream focus:outline-none focus:border-gold text-charcoal"
                      />
                    </div>
                  ))}
                </div>
              )}

              {wizardStep === 3 && (
                <div>
                  <p className="font-dm text-sm text-charcoal-light mb-6">
                    Upload a copy of your title deed for verification. Your deed is handled securely and never shared publicly.
                  </p>
                  <div className="border-2 border-dashed border-sand rounded-2xl p-10 text-center hover:border-gold transition-colors cursor-pointer">
                    <Upload size={32} className="text-sand mx-auto mb-3" />
                    <p className="font-cormorant text-xl font-medium text-charcoal mb-1">
                      Upload Title Deed
                    </p>
                    <p className="font-dm text-sm text-charcoal-light mb-4">PDF or JPG, max 10MB</p>
                    <button className="btn-outline text-sm px-6 py-2.5 rounded-full">
                      Upload Deed
                    </button>
                  </div>
                </div>
              )}

              {wizardStep === 4 && (
                <div className="text-center py-8">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle2 size={28} className="text-emerald-500" />
                  </div>
                  <h3 className="font-cormorant text-2xl font-medium text-charcoal mb-2">
                    Ready to Submit
                  </h3>
                  <p className="font-dm text-sm text-charcoal-light mb-6">
                    Your listing will be reviewed and published within 24 hours.
                  </p>
                  <button className="btn-primary px-8 py-3 rounded-full text-sm">
                    Submit Listing
                  </button>
                </div>
              )}

              {/* Wizard navigation */}
              <div className="flex items-center justify-between mt-8">
                <button
                  onClick={() => setWizardStep(Math.max(0, wizardStep - 1))}
                  disabled={wizardStep === 0}
                  className="font-dm text-sm text-charcoal-light hover:text-charcoal transition-colors disabled:opacity-40"
                >
                  Back
                </button>
                {wizardStep < WIZARD_STEPS.length - 1 && (
                  <button
                    onClick={() => setWizardStep(Math.min(WIZARD_STEPS.length - 1, wizardStep + 1))}
                    className="btn-primary text-sm px-6 py-2.5 rounded-full"
                  >
                    Continue
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
