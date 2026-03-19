"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Phone, Star, RefreshCw, Globe } from "lucide-react";

const items = [
  { icon: Phone,     label: "AI Receptionist" },
  { icon: RefreshCw, label: "Follow-Up Engine" },
  { icon: Star,      label: "Reputation Engine" },
  { icon: Globe,     label: "GEO & SEO" },
];

export default function CTASection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-28 relative overflow-hidden" id="contact">
      {/* Rich dark blue gradient — enterprise feel */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(140deg, #0f172a 0%, #1e3a8a 40%, #0c4a6e 75%, #0f172a 100%)",
        }}
      />
      {/* Very subtle radial accents */}
      <div className="absolute top-0 left-1/3 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(37,99,235,0.25) 0%, transparent 60%)" }} />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] rounded-full pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(6,182,212,0.18) 0%, transparent 60%)" }} />

      <div className="relative z-10 max-w-4xl mx-auto px-8 text-center">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55 }}
        >
          {/* Status pill */}
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-10 border border-white/10"
            style={{ background: "rgba(255,255,255,0.07)", borderRadius: 5 }}
          >
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[12px] font-medium text-white/60">Now accepting new practices</span>
          </div>

          <h2 className="text-[40px] md:text-[56px] font-bold tracking-[-0.04em] text-white leading-[0.97] mb-6">
            Ready to grow your
            <br />
            cosmetic practice
            <br />
            <span
              style={{
                background: "linear-gradient(120deg, #67e8f9 0%, #93c5fd 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              with AI?
            </span>
          </h2>

          <p className="text-[16px] text-white/50 max-w-2xl mx-auto leading-relaxed mb-10 font-normal">
            Automate your calls, follow-ups, reputation, and patient acquisition.
            KYR Scaling handles growth — you focus on transforming smiles.
          </p>

          {/* Feature pills — sharp */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 mb-10">
            {items.map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 px-4 py-2 border border-white/10"
                style={{ background: "rgba(255,255,255,0.07)", borderRadius: 5 }}
              >
                <Icon size={13} className="text-cyan-300" />
                <span className="text-[12.5px] font-medium text-white/75">{label}</span>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.a
              href="/contact"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="relative inline-flex items-center gap-2 px-8 py-3.5 text-[14px] font-bold text-white overflow-hidden group"
              style={{
                background: "linear-gradient(120deg,#2563EB,#06B6D4)",
                borderRadius: 6,
                boxShadow: "0 8px 32px -8px rgba(6,182,212,0.5)",
              }}
            >
              <span
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                style={{ background: "linear-gradient(120deg,#1d4ed8,#0891b2)" }}
              />
              <span className="relative">Contact Sales</span>
              <ArrowRight size={15} className="relative group-hover:translate-x-0.5 transition-transform" />
            </motion.a>

            <p className="text-[12px] text-white/30 font-normal">
              No commitment · Setup in 5 days · Cancel anytime
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
