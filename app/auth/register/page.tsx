"use client";
import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ChevronLeft, User, Home, Users } from "lucide-react";

type Role = "buyer" | "owner" | "affiliate";

export default function RegisterPage() {
  const [role, setRole] = useState<Role>("buyer");
  const [step, setStep] = useState(1);

  const roles: { value: Role; label: string; desc: string; icon: typeof User }[] = [
    { value: "buyer", label: "Buyer / Renter", desc: "Browse and save properties, schedule viewings", icon: User },
    { value: "owner", label: "Property Owner", desc: "List your properties for free, manage enquiries", icon: Home },
    { value: "affiliate", label: "Affiliate", desc: "Earn commissions by referring buyers", icon: Users },
  ];

  return (
    <div className="min-h-screen bg-cream flex items-center justify-center p-6">
      <div className="w-full max-w-lg">
        <div className="mb-8">
          <Link
            href="/auth/login"
            className="inline-flex items-center gap-2 text-sm font-dm text-charcoal-light hover:text-charcoal transition-colors mb-6"
          >
            <ChevronLeft size={16} />
            Back to Sign In
          </Link>
          <h1 className="font-cormorant text-4xl font-medium text-charcoal mb-2">
            Create your account
          </h1>
          <p className="font-dm text-sm text-charcoal-light">
            Choose your account type to get started
          </p>
        </div>

        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-3"
          >
            {roles.map(({ value, label, desc, icon: Icon }) => (
              <button
                key={value}
                onClick={() => setRole(value)}
                className={`w-full flex items-center gap-4 p-5 rounded-2xl border-2 transition-all duration-200 text-left ${
                  role === value
                    ? "border-gold bg-gold/5"
                    : "border-sand bg-ivory hover:border-gold/50"
                }`}
              >
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    role === value ? "bg-gold" : "bg-cream"
                  }`}
                >
                  <Icon size={20} className={role === value ? "text-ivory" : "text-charcoal-light"} />
                </div>
                <div>
                  <div className="font-dm font-semibold text-charcoal">{label}</div>
                  <div className="font-dm text-xs text-charcoal-light mt-0.5">{desc}</div>
                </div>
              </button>
            ))}

            <button
              onClick={() => setStep(2)}
              className="w-full btn-primary py-3 rounded-full text-sm mt-4"
            >
              Continue as {roles.find((r) => r.value === role)?.label}
            </button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.form
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
            onSubmit={(e) => { e.preventDefault(); window.location.href = "/"; }}
          >
            <div className="grid grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First name"
                className="px-4 py-3 rounded-xl border border-sand text-sm font-dm bg-ivory focus:outline-none focus:border-gold text-charcoal"
                required
              />
              <input
                type="text"
                placeholder="Last name"
                className="px-4 py-3 rounded-xl border border-sand text-sm font-dm bg-ivory focus:outline-none focus:border-gold text-charcoal"
                required
              />
            </div>
            <div className="flex">
              <span className="flex items-center px-4 bg-cream border border-r-0 border-sand rounded-l-xl text-sm font-dm text-charcoal-light">
                +971
              </span>
              <input
                type="tel"
                placeholder="50 123 4567"
                className="flex-1 px-4 py-3 border border-sand rounded-r-xl text-sm font-dm bg-ivory focus:outline-none focus:border-gold text-charcoal"
                required
              />
            </div>
            <input
              type="email"
              placeholder="Email address (optional)"
              className="w-full px-4 py-3 rounded-xl border border-sand text-sm font-dm bg-ivory focus:outline-none focus:border-gold text-charcoal"
            />
            {role === "affiliate" && (
              <input
                type="text"
                placeholder="Referral code (if you have one)"
                className="w-full px-4 py-3 rounded-xl border border-sand text-sm font-dm bg-ivory focus:outline-none focus:border-gold text-charcoal"
              />
            )}
            <p className="text-xs font-dm text-charcoal-light">
              By creating an account, you agree to our{" "}
              <Link href="/privacy" className="text-gold hover:underline">Privacy Policy</Link>{" "}
              and{" "}
              <Link href="/terms" className="text-gold hover:underline">Terms of Service</Link>.
            </p>
            <button type="submit" className="w-full btn-primary py-3 rounded-full text-sm">
              Create Account
            </button>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="w-full text-sm font-dm text-charcoal-light hover:text-charcoal transition-colors"
            >
              Back
            </button>
          </motion.form>
        )}
      </div>
    </div>
  );
}
