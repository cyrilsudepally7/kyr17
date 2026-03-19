"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Phone, RefreshCw, Star, Globe } from "lucide-react";

const tabs = [
  {
    id: "receptionist",
    label: "AI Receptionist",
    icon: Phone,
    headline: "Your practice never misses a call again",
    sub: "A 24/7 AI voice agent that answers calls, books appointments, and qualifies patients — sounding exactly like your front desk.",
    features: ["24/7 inbound call handling", "Real-time calendar booking", "Insurance pre-qualification", "HIPAA-compliant conversations"],
    accent: "from-[#2563EB] to-[#06B6D4]",
    demo: { title: "Live Call Demo", visual: "receptionist" },
  },
  {
    id: "followup",
    label: "Follow Up Engine",
    icon: RefreshCw,
    headline: "Turn cold leads into booked consultations",
    sub: "Automated multi-touch SMS and email sequences that re-engage leads who never responded — without lifting a finger.",
    features: ["Multi-channel nurture (SMS + Email)", "AI-personalized messaging", "Consultation booking links", "Stops when patient responds"],
    accent: "from-[#06B6D4] to-[#10B981]",
    demo: { title: "Sequence Preview", visual: "followup" },
  },
  {
    id: "reputation",
    label: "Reputation Engine",
    icon: Star,
    headline: "Become the most-reviewed practice in your market",
    sub: "Automatically request reviews from happy patients, respond to feedback, and build a 5-star reputation on autopilot.",
    features: ["Post-visit review requests", "AI-generated response drafts", "Negative review alerts", "Multi-platform (Google, Yelp, ZocDoc)"],
    accent: "from-[#8B5CF6] to-[#2563EB]",
    demo: { title: "Review Dashboard", visual: "reputation" },
  },
  {
    id: "geo",
    label: "GEO & SEO",
    icon: Globe,
    headline: "Get found by patients searching AI and Google",
    sub: "Optimize your presence for ChatGPT, Perplexity, and AI Overviews — the new search frontier that 58% of patients use.",
    features: ["AI search optimization (GEO)", "Local SEO management", "Content generation for clinics", "Monthly ranking reports"],
    accent: "from-[#F59E0B] to-[#EF4444]",
    demo: { title: "Search Visibility", visual: "geo" },
  },
];

function DemoVisual({ visual, accent }: { visual: string; accent: string }) {
  const visuals: Record<string, React.ReactNode> = {
    receptionist: (
      <div className="space-y-3">
        <div className="flex items-center gap-3 mb-5">
          <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${accent} flex items-center justify-center shadow-sm`}>
            <Phone size={16} className="text-white" />
          </div>
          <div>
            <div className="text-[13px] font-semibold text-gray-800">KYR AI Receptionist</div>
            <div className="text-[12px] text-emerald-500 font-medium flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse" />
              Online · Answering calls
            </div>
          </div>
        </div>
        {[
          { role: "patient", msg: "Hi, I'd like to schedule a veneer consultation." },
          { role: "ai",      msg: "Of course! Are you a new or existing patient?" },
          { role: "patient", msg: "I'm new — I found you on Google." },
          { role: "ai",      msg: "Wonderful! We have openings Thursday at 2pm or Friday at 10am. Which works for you?" },
        ].map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: line.role === "ai" ? -10 : 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.15 }}
            className={`flex ${line.role === "patient" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[75%] px-4 py-2.5 rounded-2xl text-[13px] leading-snug ${
                line.role === "ai"
                  ? "bg-white border border-gray-100 text-gray-700 shadow-sm"
                  : `bg-gradient-to-r ${accent} text-white shadow-sm`
              }`}
            >
              {line.msg}
            </div>
          </motion.div>
        ))}
      </div>
    ),
    followup: (
      <div className="space-y-3">
        <div className="text-[12px] font-bold text-gray-400 uppercase tracking-wider mb-4">Active Sequence — Veneer Inquiry</div>
        {[
          { step: 1, channel: "SMS",   time: "Immediately", msg: "Hey Sarah! Thanks for your interest in our smile transformation program. Want to book a free consult this week?", sent: true },
          { step: 2, channel: "Email", time: "Day 2",        msg: "Subject: Your dream smile is closer than you think ✨", sent: true },
          { step: 3, channel: "SMS",   time: "Day 5",        msg: "Still thinking it over? We saved a spot for you this Thursday.", sent: false },
          { step: 4, channel: "Email", time: "Day 9",        msg: "Last chance — our consultation calendar fills up fast...", sent: false },
        ].map((item, i) => (
          <div key={i} className={`flex items-start gap-3 p-3.5 rounded-xl border ${item.sent ? "bg-white border-gray-100 shadow-sm" : "bg-gray-50/50 border-dashed border-gray-200"}`}>
            <div className={`w-5 h-5 rounded-full text-white text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5 ${item.sent ? `bg-gradient-to-br ${accent}` : "bg-gray-200 text-gray-400"}`}>{item.step}</div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-[11px] font-bold text-gray-500 uppercase">{item.channel}</span>
                <span className="text-[11px] text-gray-300">·</span>
                <span className="text-[11px] text-gray-400">{item.time}</span>
                {item.sent && <span className="text-[10px] font-bold text-emerald-500 ml-auto">✓ Sent</span>}
              </div>
              <p className="text-[12px] text-gray-600 truncate">{item.msg}</p>
            </div>
          </div>
        ))}
      </div>
    ),
    reputation: (
      <div className="space-y-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="text-[24px] font-extrabold text-gray-900">4.9 ★</div>
            <div className="text-[12px] text-gray-400">128 Google reviews</div>
          </div>
          <div className="text-right">
            <div className="text-[13px] font-semibold text-emerald-500">+14 this month</div>
            <div className="text-[12px] text-gray-400">via KYR Reputation Engine</div>
          </div>
        </div>
        {[
          { name: "Jennifer M.", stars: 5, review: "The AI receptionist booked my appointment at 11pm. I woke up to a confirmation. Incredible!", time: "2 days ago" },
          { name: "Robert K.",   stars: 5, review: "My veneers look absolutely stunning. The team is world-class and communication was seamless.",  time: "5 days ago" },
          { name: "Amanda T.",   stars: 5, review: "Zero wait time, beautiful office, and the results were beyond my expectations.",                  time: "1 week ago" },
        ].map((r, i) => (
          <div key={i} className="p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[13px] font-semibold text-gray-800">{r.name}</span>
              <span className="text-[11px] text-gray-300">{r.time}</span>
            </div>
            <div className="text-amber-400 text-[13px] mb-1.5">{"★".repeat(r.stars)}</div>
            <p className="text-[12px] text-gray-500 leading-snug">{r.review}</p>
          </div>
        ))}
      </div>
    ),
    geo: (
      <div className="space-y-4">
        <div className="text-[12px] font-bold text-gray-400 uppercase tracking-wider mb-4">AI Search Rankings</div>
        {[
          { engine: "ChatGPT",          query: "best cosmetic dentist near Dallas TX", rank: "#1",      trend: "↑2" },
          { engine: "Perplexity",        query: "veneers consultation Dallas",          rank: "#1",      trend: "↑5" },
          { engine: "Google AI Overview",query: "cosmetic dental practice Dallas",      rank: "Featured",trend: "New" },
          { engine: "Google Organic",    query: "smile transformation dental Dallas",   rank: "#3",      trend: "↑8" },
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
            <div className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-[11px] font-bold text-blue-400 shrink-0">
              {item.engine.split(" ")[0].slice(0, 2).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[12px] font-semibold text-gray-700">{item.engine}</div>
              <div className="text-[11px] text-gray-400 truncate">"{item.query}"</div>
            </div>
            <div className="text-right shrink-0">
              <div
                className="text-[14px] font-extrabold"
                style={{
                  background: "linear-gradient(120deg,#2563EB,#06B6D4)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >{item.rank}</div>
              <div className="text-[11px] text-emerald-500 font-semibold">{item.trend}</div>
            </div>
          </div>
        ))}
      </div>
    ),
  };
  return <>{visuals[visual] || null}</>;
}

export default function SolutionTabs() {
  const [active, setActive] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const tab = tabs[active];

  return (
    <section className="py-28 relative overflow-hidden" id="demo">
      {/* Section background with blue gradient wash */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, #ffffff 0%, #EFF6FF 30%, #ECFEFF 70%, #ffffff 100%)",
        }}
      />
      {/* Mesh blobs */}
      <div
        className="absolute top-20 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(6,182,212,0.08) 0%, transparent 65%)" }}
      />
      <div
        className="absolute bottom-10 left-0 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(37,99,235,0.07) 0%, transparent 65%)" }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6"
            style={{ background: "rgba(37,99,235,0.07)", border: "1px solid rgba(37,99,235,0.15)" }}
          >
            <span className="text-[12px] font-bold text-blue-600 uppercase tracking-wider">The Solution</span>
          </div>
          <h2 className="text-[40px] md:text-[54px] font-extrabold tracking-[-0.03em] text-gray-900 leading-tight mb-4">
            Four engines.{" "}
            <span
              style={{
                background: "linear-gradient(120deg,#2563EB 10%,#06B6D4 90%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              One platform.
            </span>
          </h2>
          <p className="text-[17px] text-gray-400 font-light max-w-xl mx-auto">
            Every tool your cosmetic practice needs to capture, convert, and retain patients.
          </p>
        </motion.div>

        {/* Tabs row */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
          {tabs.map((t, i) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setActive(i)}
                className={`relative flex items-center gap-2 px-5 py-2.5 rounded-xl text-[14px] font-semibold transition-all duration-200 ${
                  active === i
                    ? "text-white shadow-[0_4px_20px_-4px_rgba(37,99,235,0.4)]"
                    : "text-gray-500 hover:text-gray-900 hover:bg-white/80 border border-transparent hover:border-gray-200"
                }`}
              >
                {active === i && (
                  <motion.span
                    layoutId="tab-bg"
                    className={`absolute inset-0 rounded-xl bg-gradient-to-r ${t.accent}`}
                  />
                )}
                <Icon size={15} className="relative z-10" />
                <span className="relative z-10">{t.label}</span>
              </button>
            );
          })}
        </div>

        {/* Main card */}
        <div className="rounded-3xl bg-white border border-blue-100/60 shadow-[0_8px_60px_-16px_rgba(37,99,235,0.12)] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="grid grid-cols-1 lg:grid-cols-2"
            >
              {/* Left — copy */}
              <div className="p-10 lg:p-14 flex flex-col justify-center">
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${tab.accent} flex items-center justify-center mb-8 shadow-md`}
                >
                  <tab.icon size={22} className="text-white" />
                </div>
                <h3 className="text-[28px] md:text-[34px] font-extrabold tracking-[-0.02em] text-gray-900 leading-tight mb-4">
                  {tab.headline}
                </h3>
                <p className="text-[16px] text-gray-500 leading-relaxed mb-8 font-light">{tab.sub}</p>
                <ul className="space-y-3 mb-10">
                  {tab.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-[14px] text-gray-700">
                      <span className={`w-5 h-5 rounded-full bg-gradient-to-br ${tab.accent} flex items-center justify-center shrink-0`}>
                        <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                          <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="/contact"
                  className={`self-start inline-flex items-center gap-2 px-6 py-3 rounded-xl text-[14px] font-semibold text-white bg-gradient-to-r ${tab.accent} shadow-md hover:opacity-90 transition-opacity`}
                >
                  Get started →
                </a>
              </div>

              {/* Right — demo */}
              <div
                className="p-8 lg:p-12 border-t lg:border-t-0 lg:border-l border-blue-50"
                style={{ background: "linear-gradient(135deg, #F0F7FF 0%, #EFF6FF 50%, #ECFEFF 100%)" }}
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-[12px] font-bold text-gray-400 uppercase tracking-wider">{tab.demo.title}</span>
                  <div className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[11px] text-gray-400">Live demo</span>
                  </div>
                </div>
                <div className="bg-white rounded-2xl border border-blue-100/50 shadow-sm p-5 min-h-[360px]">
                  <DemoVisual visual={tab.demo.visual} accent={tab.accent} />
                </div>
                <p className="text-[11px] text-gray-300 text-center mt-4">
                  ⓘ Simplified demo. Full platform available after onboarding.
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
