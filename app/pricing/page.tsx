"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Check, ArrowRight, Phone, RefreshCw, Star, Globe, Zap, Shield, Clock } from "lucide-react";

const included = [
  "AI receptionist available 24 hours a day, 7 days a week",
  "Unlimited inbound call answering",
  "Real-time PMS calendar integration",
  "Natural voice AI trained on dental conversations",
  "Live call recordings and full transcripts",
  "Appointment confirmation & reminder SMS",
  "HIPAA-compliant infrastructure",
  "Dedicated onboarding specialist",
  "Setup completed in 5 business days",
  "Monthly performance reports",
  "Priority support via email & phone",
  "Cancel anytime, no long-term contracts",
];

const comingSoon = [
  { icon: RefreshCw, title: "Follow Up Engine", desc: "Multi-touch SMS & email nurture sequences", color: "#1e40af" },
  { icon: Star, title: "Reputation Engine", desc: "Automated review collection & AI responses", color: "#EA580C" },
  { icon: Globe, title: "GEO & SEO Optimizer", desc: "AI search visibility & local SEO domination", color: "#7C3AED" },
];

const faqs = [
  { q: "Is there a setup fee?", a: "No setup fee. Your $497/month covers everything including full onboarding and configuration." },
  { q: "How long does setup take?", a: "Most practices are live within 5 business days. We handle the full technical setup — you just show up for a 1-hour onboarding call." },
  { q: "Can I cancel anytime?", a: "Yes. No long-term contracts. Cancel with 30 days notice and we'll close out your account with zero penalties." },
  { q: "What PMS systems do you integrate with?", a: "Dentrix, Eaglesoft, OpenDental, Curve Dental, eClinicalWorks, Cloud 9, OrthoTrac, Denticon, Dentrix Ascend, and more." },
  { q: "Is this HIPAA compliant?", a: "Yes — fully. We sign a BAA with every practice, all data is encrypted at rest and in transit, and we undergo regular third-party security audits." },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "Inter, sans-serif" }}>
      <Navbar />

      {/* Hero */}
      <div className="relative pt-32 pb-20 text-center px-8 overflow-hidden" style={{
        background: "radial-gradient(ellipse 80% 60% at 0% 30%, rgba(165,180,252,0.45) 0%, transparent 60%), radial-gradient(ellipse 70% 70% at 100% 60%, rgba(186,230,255,0.65) 0%, transparent 60%), linear-gradient(160deg, #eef2ff 0%, #e8f0fe 30%, #dbeafe 65%, #cce7ff 100%)",
      }}>
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.06) 1px, transparent 1px)", backgroundSize: "20px 20px" }}/>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="relative max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5 text-[11px] font-semibold uppercase tracking-widest" style={{ background: "rgba(37,99,235,0.08)", border: "1px solid rgba(37,99,235,0.18)", color: "#2563EB" }}>
            Simple, transparent pricing
          </div>
          <h1 className="text-[48px] md:text-[58px] font-bold tracking-[-0.03em] text-gray-900 mb-4 leading-tight">
            One price.<br />
            <span style={{ background: "linear-gradient(120deg,#1e3a8a,#2563EB,#06B6D4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              Zero surprises.
            </span>
          </h1>
          <p className="text-[17px] text-gray-500 leading-relaxed">
            Start with AI Receptionist and add more solutions as they launch. Cancel anytime.
          </p>
        </motion.div>
      </div>

      <div className="max-w-5xl mx-auto px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Main pricing card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative rounded-3xl overflow-hidden"
            style={{ background: "linear-gradient(140deg, #0f172a, #1e3a8a 50%, #0c4a6e)", boxShadow: "0 24px 80px -12px rgba(37,99,235,0.4)" }}
          >
            {/* Glow */}
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(6,182,212,0.2) 0%, transparent 60%)" }}/>

            <div className="relative p-8 md:p-10">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-6" style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)" }}>
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"/>
                <span className="text-[11px] font-semibold text-white/80">Now available</span>
              </div>

              {/* Icon + name */}
              <div className="flex items-center gap-3 mb-6">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center" style={{ background: "rgba(37,99,235,0.3)", border: "1px solid rgba(37,99,235,0.4)" }}>
                  <Phone size={20} className="text-cyan-300" />
                </div>
                <div>
                  <div className="text-white font-bold text-[16px]">AI Receptionist</div>
                  <div className="text-white/50 text-[12px]">24/7 voice AI for dental practices</div>
                </div>
              </div>

              {/* Price */}
              <div className="mb-8">
                <div className="flex items-end gap-2 mb-1">
                  <span className="text-[64px] font-extrabold text-white tracking-[-0.04em] leading-none">$497</span>
                  <span className="text-white/60 text-[16px] mb-2">/month</span>
                </div>
                <div className="text-white/40 text-[13px]">No setup fee · No contracts · Cancel anytime</div>
              </div>

              {/* ROI callout */}
              <div className="rounded-xl p-4 mb-8" style={{ background: "rgba(6,182,212,0.1)", border: "1px solid rgba(6,182,212,0.2)" }}>
                <div className="text-cyan-300 text-[12px] font-semibold mb-1">💡 The math is simple</div>
                <div className="text-white/70 text-[13px] leading-relaxed">
                  One additional cosmetic case per month — averaging $5,000–$25,000 — more than pays for the entire platform. Most practices see 3–5 extra cases in their first 30 days.
                </div>
              </div>

              {/* CTA */}
              <a href="/contact"
                className="flex items-center justify-center gap-2 w-full py-4 text-[15px] font-bold text-gray-900 rounded-xl transition-all hover:opacity-90"
                style={{ background: "linear-gradient(120deg,#67e8f9,#93c5fd)" }}>
                Get Started Today <ArrowRight size={16} />
              </a>
              <p className="text-center text-white/30 text-[12px] mt-3">Setup in 5 business days. Dedicated onboarding included.</p>
            </div>
          </motion.div>

          {/* What's included */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="text-[12px] font-bold text-gray-400 uppercase tracking-widest mb-5">Everything included</div>
            <ul className="space-y-3">
              {included.map(item => (
                <li key={item} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full flex items-center justify-center mt-0.5 shrink-0" style={{ background: "rgba(37,99,235,0.1)" }}>
                    <Check size={10} style={{ color: "#2563EB" }} />
                  </div>
                  <span className="text-[13.5px] text-gray-600">{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 grid grid-cols-3 gap-3">
              {[
                { icon: Shield, label: "HIPAA", sub: "Compliant" },
                { icon: Zap, label: "< 1s", sub: "Response" },
                { icon: Clock, label: "24/7", sub: "Available" },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="text-center p-4 rounded-xl border border-gray-100 bg-gray-50/50">
                  <Icon size={16} className="mx-auto mb-2 text-blue-500" />
                  <div className="text-[15px] font-bold text-gray-900">{label}</div>
                  <div className="text-[11px] text-gray-400">{sub}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Coming Soon section */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-20"
        >
          <div className="flex items-center gap-4 mb-8">
            <div className="flex-1 h-px bg-gray-200" />
            <div className="px-4 py-1.5 text-[10.5px] font-semibold tracking-[0.18em] text-gray-400 uppercase whitespace-nowrap bg-white border border-gray-200 rounded-full">
              More Solutions Coming Soon
            </div>
            <div className="flex-1 h-px bg-gray-200" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {comingSoon.map(({ icon: Icon, title, desc, color }) => (
              <div key={title} className="border border-gray-100 rounded-2xl p-6" style={{ background: `linear-gradient(135deg, ${color}04, white)` }}>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full mb-4" style={{ background: `${color}08`, border: `1px solid ${color}15` }}>
                  <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: color }}/>
                  <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color }}>Coming Soon</span>
                </div>
                <div className="flex items-center gap-2.5 mb-2">
                  <Icon size={15} style={{ color }} />
                  <div className="font-semibold text-gray-900 text-[14px]">{title}</div>
                </div>
                <p className="text-[13px] text-gray-400">{desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* FAQ */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-20"
        >
          <h2 className="text-[28px] font-bold text-gray-900 tracking-tight mb-8 text-center">Pricing questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {faqs.map(({ q, a }) => (
              <div key={q} className="border border-gray-100 rounded-xl p-5">
                <div className="font-semibold text-gray-900 text-[14px] mb-2">{q}</div>
                <p className="text-[13px] text-gray-500 leading-relaxed">{a}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* CTA */}
      <div className="py-20 text-center px-8" style={{ background: "linear-gradient(140deg, #0f172a 0%, #1e3a8a 40%, #0c4a6e 75%, #0f172a 100%)" }}>
        <div className="max-w-xl mx-auto">
          <h2 className="text-[36px] font-bold text-white tracking-[-0.03em] mb-4">Ready to stop missing patients?</h2>
          <p className="text-[15px] text-white/50 mb-8">Setup takes 5 days. ROI shows up in the first week.</p>
          <a href="/contact" className="inline-flex items-center gap-2 px-8 py-4 text-[14px] font-bold text-white rounded-xl" style={{ background: "linear-gradient(120deg,#2563EB,#06B6D4)", boxShadow: "0 8px 32px -8px rgba(6,182,212,0.5)" }}>
            Get Started — $497/month <ArrowRight size={15} />
          </a>
        </div>
      </div>

      <Footer />
    </div>
  );
}
