"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Sparkles, Phone, RefreshCw, Star, Globe } from "lucide-react";

const tabs = [
  { id: "receptionist", label: "AI Receptionist", icon: Phone },
  { id: "followup",     label: "Follow Up Engine", icon: RefreshCw },
  { id: "reputation",   label: "Reputation Engine", icon: Star },
  { id: "geo",          label: "GEO & SEO",         icon: Globe },
];

const fadeUp = { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 } };
const stagger = { animate: { transition: { staggerChildren: 0.09 } } };

function DemoTeaser() {
  const router = useRouter();
  const [clinicName, setClinicName] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Pass clinic name to demo page via query param
    const query = clinicName ? `?clinic=${encodeURIComponent(clinicName)}` : "";
    router.push(`/demo${query}`);
  };

  return (
    <div
      className="rounded-2xl overflow-hidden shadow-[0_4px_40px_rgba(0,0,0,0.08)]"
      style={{ background: "white" }}
    >
      {/* Top bar */}
      <div
        className="px-8 py-5 border-b border-gray-100 flex items-center justify-between"
        style={{ background: "linear-gradient(135deg, rgba(37,99,235,0.03), rgba(6,182,212,0.03))" }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ background: "linear-gradient(120deg,#2563EB,#06B6D4)" }}
          >
            <Sparkles size={16} className="text-white" />
          </div>
          <div>
            <div className="text-[14px] font-bold text-gray-900">Try your personalized AI Receptionist</div>
            <div className="text-[12px] text-gray-400">Enter your clinic name → get a real number to call in 30 seconds</div>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-1.5 text-[11px] text-emerald-600 font-semibold">
          <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Live
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="px-8 py-6 flex flex-col md:flex-row gap-4 items-start md:items-end">
        <div className="flex-1 w-full">
          <label className="block text-[11.5px] font-semibold text-gray-500 mb-2 uppercase tracking-wide">
            Your clinic name
          </label>
          <input
            value={clinicName}
            onChange={e => setClinicName(e.target.value)}
            placeholder="Bright Smile Cosmetic Dentistry"
            className="w-full px-4 py-3.5 rounded-xl border border-gray-200 text-[14px] text-gray-900 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all placeholder:text-gray-300"
          />
        </div>

        <button
          type="submit"
          className="flex items-center gap-2 px-7 py-3.5 rounded-xl text-[14px] font-bold text-white whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
          style={{ background: "linear-gradient(120deg,#2563EB,#06B6D4)" }}
        >
          Build My Demo <ArrowRight size={15} />
        </button>
      </form>

      {/* Footer */}
      <div className="px-8 py-3 border-t border-gray-100 flex flex-wrap items-center gap-x-5 gap-y-1">
        {[
          "We scan your website",
          "AI configured in seconds",
          "Real number to call",
        ].map((step, i) => (
          <div key={step} className="flex items-center gap-1.5 text-[11.5px] text-gray-400">
            <span
              className="font-bold text-[10px] w-4 h-4 rounded-full flex items-center justify-center text-white"
              style={{ background: "linear-gradient(120deg,#2563EB,#06B6D4)" }}
            >
              {i + 1}
            </span>
            {step}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  const [activeTab, setActiveTab] = useState("receptionist");

  return (
    <div
      className="overflow-hidden relative"
      style={{
        background: `
          radial-gradient(ellipse 80% 60% at 0% 30%, rgba(165,180,252,0.45) 0%, transparent 60%),
          radial-gradient(ellipse 70% 70% at 100% 60%, rgba(186,230,255,0.65) 0%, transparent 60%),
          radial-gradient(ellipse 60% 50% at 50% 0%, rgba(219,234,254,0.5) 0%, transparent 60%),
          linear-gradient(160deg, #eef2ff 0%, #e8f0fe 30%, #dbeafe 65%, #cce7ff 100%)
        `,
      }}
    >
      {/* Dot grid */}
      <div className="absolute inset-0 pointer-events-none" style={{
        backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.07) 1px, transparent 1px)",
        backgroundSize: "20px 20px",
      }} />

      <div className="relative max-w-7xl mx-auto px-8 lg:px-16">
        {/* Headline */}
        <div className="pt-36 pb-12 max-w-[660px]">
          <motion.div variants={stagger} initial="initial" animate="animate">
            <motion.h1
              variants={fadeUp}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="font-bold leading-[1.06] tracking-[-0.03em] text-gray-900 mb-6"
              style={{ fontSize: "clamp(42px, 5.5vw, 66px)" }}
            >
              AI Growth Engine
              <br />
              for{" "}
              <span style={{
                background: "linear-gradient(120deg, #1e3a8a 0%, #2563EB 50%, #06B6D4 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}>
                Cosmetic
              </span>
              <br />
              Dental Practices
            </motion.h1>

            <motion.p
              variants={fadeUp}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="text-[16px] text-gray-500 font-normal leading-[1.75] mb-9 max-w-[500px]"
            >
              The only all-in-one platform built for cosmetic dental practices.
              We handle your calls, follow-ups, and marketing — redefining how
              practices grow with AI.
            </motion.p>

            <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
              <a href="/contact"
                className="inline-flex items-center px-7 py-3.5 text-[13.5px] font-bold text-white bg-gray-900 hover:bg-gray-800 transition-colors tracking-widest uppercase"
                style={{ borderRadius: 10 }}>
                Contact Sales
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.25 }}
        >
          {/* Tab bar */}
          <div className="flex border-b border-black/[0.07]">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex flex-1 items-center justify-center gap-2 px-4 py-3.5 text-[13px] font-medium transition-all duration-150 ${
                    isActive
                      ? "bg-white text-gray-900 border-t-2 border-t-blue-600"
                      : "text-gray-500 hover:text-gray-800 hover:bg-white/50"
                  }`}
                  style={{ borderRadius: "6px 6px 0 0" }}
                >
                  <Icon size={13} />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab content */}
          <div className="bg-white shadow-[0_4px_40px_rgba(0,0,0,0.08)]" style={{ borderRadius: "0 0 12px 12px" }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
              >
                {activeTab === "receptionist" ? (
                  /* AI Receptionist — demo teaser */
                  <div className="p-8">
                    <DemoTeaser />
                  </div>
                ) : (
                  /* Other tabs — coming soon */
                  <div className="flex flex-col items-center justify-center py-20 px-8" style={{ minHeight: 360 }}>
                    <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-5"
                      style={{ background: "linear-gradient(135deg,rgba(37,99,235,0.08),rgba(6,182,212,0.08))", border: "1px solid rgba(37,99,235,0.14)" }}>
                      {(() => { const Icon = tabs.find(t => t.id === activeTab)!.icon; return <Icon size={18} style={{ color: "#2563EB" }} />; })()}
                    </div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full mb-4"
                      style={{ background: "rgba(37,99,235,0.06)", border: "1px solid rgba(37,99,235,0.14)" }}>
                      <div className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#2563EB" }} />
                      <span className="text-[11px] font-bold text-blue-600 uppercase tracking-widest">Coming Soon</span>
                    </div>
                    <h3 className="text-[20px] font-bold text-gray-900 mb-2 tracking-tight">
                      Interactive Demo Coming Soon
                    </h3>
                    <p className="text-[14px] text-gray-400 text-center max-w-xs leading-relaxed mb-7">
                      We&apos;re building a live demo for {tabs.find(t => t.id === activeTab)?.label}. Book a call and we&apos;ll walk you through it live.
                    </p>
                    <a href="/contact"
                      className="flex items-center gap-2 px-6 py-3 text-[13px] font-semibold text-white"
                      style={{ background: "linear-gradient(120deg,#2563EB,#06B6D4)", borderRadius: 8 }}>
                      Book a Live Demo <ArrowRight size={13} />
                    </a>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>

        {/* Fade to white */}
        <div className="h-24 pointer-events-none" style={{
          background: "linear-gradient(to bottom, transparent 0%, rgba(255,255,255,0.6) 50%, #ffffff 100%)",
        }} />
      </div>

      {/* Full-width fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none" style={{
        background: "linear-gradient(to bottom, transparent 0%, rgba(255,255,255,0.85) 70%, #ffffff 100%)",
      }} />
    </div>
  );
}