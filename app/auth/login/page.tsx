"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Mail, Globe, ArrowRight, ChevronLeft, Shield } from "lucide-react";

type Step = "method" | "phone" | "otp" | "email";

export default function LoginPage() {
  const [step, setStep] = useState<Step>("method");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendOTP = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setStep("otp");
  };

  const handleOTPChange = (value: string, idx: number) => {
    if (!/^\d*$/.test(value)) return;
    const newOtp = [...otp];
    newOtp[idx] = value.slice(-1);
    setOtp(newOtp);
    if (value && idx < 5) {
      document.getElementById(`otp-${idx + 1}`)?.focus();
    }
  };

  return (
    <div className="min-h-screen bg-cream flex">
      {/* Left side: branding */}
      <div
        className="hidden lg:flex lg:w-1/2 relative"
        style={{
          backgroundImage: "url(https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1200&q=85)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-charcoal/60" />
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <div>
            <div className="font-cormorant text-3xl font-light tracking-[0.25em] uppercase text-ivory">
              A W Hunter
            </div>
            <div className="text-[9px] tracking-[0.4em] uppercase font-dm font-medium text-gold mt-0.5">
              Luxury Real Estate
            </div>
          </div>
          <div>
            <blockquote className="font-cormorant text-3xl font-light text-ivory leading-relaxed mb-4">
              "Your exceptional home awaits — and it starts with a single sign-in."
            </blockquote>
            <div className="font-dm text-sm text-ivory/60">
              Access 2,907 verified luxury properties across the UAE
            </div>
          </div>
        </div>
      </div>

      {/* Right side: auth form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-dm text-charcoal-light hover:text-charcoal transition-colors mb-8"
            >
              <ChevronLeft size={16} />
              Back to Home
            </Link>

            <h1 className="font-cormorant text-4xl font-medium text-charcoal mb-2">
              {step === "otp" ? "Verify your number" : "Welcome back"}
            </h1>
            <p className="font-dm text-sm text-charcoal-light">
              {step === "otp"
                ? `We sent a 6-digit code to ${phone}`
                : "Sign in to access your property portfolio"}
            </p>
          </div>

          <AnimatePresence mode="wait">
            {step === "method" && (
              <motion.div
                key="method"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-3"
              >
                <button
                  onClick={() => setStep("phone")}
                  className="w-full flex items-center gap-4 p-4 rounded-2xl border-2 border-sand hover:border-gold transition-all duration-200 bg-ivory text-left group"
                >
                  <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                    <Phone size={18} className="text-gold" />
                  </div>
                  <div className="flex-1">
                    <div className="font-dm font-medium text-charcoal text-sm">Phone Number</div>
                    <div className="font-dm text-xs text-charcoal-light">OTP verification (Recommended)</div>
                  </div>
                  <ArrowRight size={16} className="text-charcoal-light group-hover:text-gold transition-colors" />
                </button>

                <button
                  onClick={() => setStep("email")}
                  className="w-full flex items-center gap-4 p-4 rounded-2xl border-2 border-sand hover:border-gold transition-all duration-200 bg-ivory text-left group"
                >
                  <div className="w-10 h-10 rounded-xl bg-sand/30 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                    <Mail size={18} className="text-charcoal-light group-hover:text-gold transition-colors" />
                  </div>
                  <div className="flex-1">
                    <div className="font-dm font-medium text-charcoal text-sm">Email & Password</div>
                    <div className="font-dm text-xs text-charcoal-light">Traditional sign-in</div>
                  </div>
                  <ArrowRight size={16} className="text-charcoal-light group-hover:text-gold transition-colors" />
                </button>

                <button
                  className="w-full flex items-center gap-4 p-4 rounded-2xl border-2 border-sand hover:border-gold transition-all duration-200 bg-ivory text-left group"
                >
                  <div className="w-10 h-10 rounded-xl bg-sand/30 flex items-center justify-center group-hover:bg-gold/20 transition-colors">
                    <Globe size={18} className="text-charcoal-light group-hover:text-gold transition-colors" />
                  </div>
                  <div className="flex-1">
                    <div className="font-dm font-medium text-charcoal text-sm">Continue with Google</div>
                    <div className="font-dm text-xs text-charcoal-light">Quick social sign-in</div>
                  </div>
                  <ArrowRight size={16} className="text-charcoal-light group-hover:text-gold transition-colors" />
                </button>

                <div className="pt-4 text-center">
                  <span className="font-dm text-sm text-charcoal-light">
                    Don&apos;t have an account?{" "}
                  </span>
                  <Link href="/auth/register" className="font-dm text-sm text-gold hover:text-gold-dark font-medium">
                    Create one
                  </Link>
                </div>
              </motion.div>
            )}

            {step === "phone" && (
              <motion.form
                key="phone"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                onSubmit={handleSendOTP}
                className="space-y-4"
              >
                <div>
                  <label className="block text-xs font-dm font-medium text-charcoal-light uppercase tracking-wider mb-2">
                    Phone Number
                  </label>
                  <div className="flex">
                    <span className="flex items-center px-4 bg-cream border border-r-0 border-sand rounded-l-xl text-sm font-dm text-charcoal-light">
                      +971
                    </span>
                    <input
                      type="tel"
                      placeholder="50 123 4567"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="flex-1 px-4 py-3 border border-sand rounded-r-xl text-sm font-dm bg-ivory focus:outline-none focus:border-gold text-charcoal"
                      required
                    />
                  </div>
                </div>

                <div className="flex items-center gap-2 text-xs font-dm text-charcoal-light bg-cream rounded-xl p-3">
                  <Shield size={14} className="text-gold flex-shrink-0" />
                  We&apos;ll send a one-time code via SMS to verify your number
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full btn-primary py-3 rounded-full text-sm"
                >
                  {loading ? "Sending code…" : "Send OTP"}
                </button>

                <button
                  type="button"
                  onClick={() => setStep("method")}
                  className="w-full text-sm font-dm text-charcoal-light hover:text-charcoal transition-colors"
                >
                  Back
                </button>
              </motion.form>
            )}

            {step === "otp" && (
              <motion.div
                key="otp"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <div className="flex items-center justify-center gap-2 mb-6">
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      id={`otp-${i}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOTPChange(e.target.value, i)}
                      className="w-12 h-14 text-center text-xl font-dm font-semibold border-2 border-sand rounded-xl bg-ivory focus:outline-none focus:border-gold text-charcoal transition-colors"
                    />
                  ))}
                </div>

                <button
                  onClick={() => {
                    setLoading(true);
                    setTimeout(() => {
                      setLoading(false);
                      window.location.href = "/";
                    }, 1000);
                  }}
                  disabled={otp.join("").length < 6 || loading}
                  className="w-full btn-primary py-3 rounded-full text-sm mb-3"
                >
                  {loading ? "Verifying…" : "Verify & Sign In"}
                </button>

                <button
                  onClick={() => setStep("phone")}
                  className="w-full text-sm font-dm text-charcoal-light hover:text-charcoal transition-colors"
                >
                  Didn&apos;t receive a code? Resend
                </button>
              </motion.div>
            )}

            {step === "email" && (
              <motion.form
                key="email"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-4"
                onSubmit={(e) => { e.preventDefault(); window.location.href = "/"; }}
              >
                <input
                  type="email"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-sand text-sm font-dm bg-ivory focus:outline-none focus:border-gold text-charcoal"
                  required
                />
                <input
                  type="password"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-sand text-sm font-dm bg-ivory focus:outline-none focus:border-gold text-charcoal"
                  required
                />
                <button type="submit" className="w-full btn-primary py-3 rounded-full text-sm">
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => setStep("method")}
                  className="w-full text-sm font-dm text-charcoal-light hover:text-charcoal transition-colors"
                >
                  Back
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
