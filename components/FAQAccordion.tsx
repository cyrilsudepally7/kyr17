"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence, useInView } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "How quickly can we get set up?",
    a: "Most practices are fully live within 5–7 business days. We handle the entire onboarding — from connecting your PMS and phone system to configuring your AI agents. You'll receive a dedicated onboarding specialist at every step.",
  },
  {
    q: "Does the AI Receptionist actually sound human?",
    a: "Yes. Our voice AI is trained specifically on dental practice conversations. Patients consistently rate the experience as natural and professional — we have hundreds of real call recordings to prove it. You can customize the voice, name, and personality to match your brand.",
  },
  {
    q: "Which practice management systems do you integrate with?",
    a: "All major dental PMS platforms: Dentrix, Eaglesoft, OpenDental, Curve Dental, Carestream, eClinicalWorks, Cloud 9, Denticon, OrthoTrac, PracticeWorks, Dolphin, Dentrix Ascend, and more.",
  },
  {
    q: "Is patient data safe and HIPAA compliant?",
    a: "Absolutely. HIPAA compliance is foundational to everything we build. All data is encrypted at rest and in transit, we sign a BAA with every practice, and we undergo regular third-party security audits.",
  },
  {
    q: "What ROI should I expect?",
    a: "Our average client sees a 35%+ increase in answered calls, 2–3x more consultations booked from existing leads, and 20–40% revenue growth within 90 days. With the average cosmetic case worth $5,000–$25,000, even one additional patient per week more than covers the platform cost.",
  },
];

function AccordionItem({
  item, index, isOpen, onToggle,
}: { item: (typeof faqs)[0]; index: number; isOpen: boolean; onToggle: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: index * 0.06 }}
      className={`border transition-all duration-200 ${
        isOpen ? "border-blue-200 shadow-sm" : "border-gray-200 hover:border-gray-300"
      } bg-white`}
      style={{ borderRadius: 6 }}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-5 text-left"
      >
        <span
          className={`text-[15px] font-semibold leading-snug transition-colors duration-150 ${
            isOpen ? "text-blue-600" : "text-gray-900"
          }`}
        >
          {item.q}
        </span>
        <span
          className={`w-7 h-7 flex items-center justify-center shrink-0 ml-4 transition-all duration-200 border ${
            isOpen
              ? "bg-blue-600 border-blue-600 text-white"
              : "bg-white border-gray-200 text-gray-400"
          }`}
          style={{ borderRadius: 4 }}
        >
          {isOpen ? <Minus size={13} /> : <Plus size={13} />}
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: [0.04, 0.62, 0.23, 0.98] }}
          >
            <div className="px-6 pb-5">
              <div className="w-full h-px bg-blue-100 mb-4" />
              <p className="text-[14px] text-gray-500 leading-relaxed">{item.a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section
      className="py-24 border-t"
      id="faq"
      style={{
        background: "linear-gradient(180deg, rgba(219,234,254,0.25) 0%, #f9fafb 100%)",
        borderTopColor: "rgba(37,99,235,0.08)",
      }}
    >
      <div className="max-w-3xl mx-auto px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.45 }}
          className="text-center mb-12"
        >
          <div
            className="inline-flex items-center gap-2 px-3 py-1 mb-5"
            style={{
              background: "linear-gradient(135deg, rgba(30,58,138,0.07), rgba(6,182,212,0.07))",
              border: "1px solid rgba(37,99,235,0.18)",
              borderRadius: 4,
            }}
          >
            <span className="text-[11px] font-bold uppercase tracking-widest"
              style={{
                background: "linear-gradient(120deg,#1e3a8a,#0369a1)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >FAQ</span>
          </div>
          <h2 className="text-[36px] md:text-[44px] font-bold tracking-[-0.03em] text-gray-900 leading-tight mb-3">
            Frequently asked questions
          </h2>
          <p className="text-[15px] text-gray-400">
            Everything you need to know before getting started.
          </p>
        </motion.div>

        <div className="space-y-2">
          {faqs.map((item, i) => (
            <AccordionItem
              key={i}
              item={item}
              index={i}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-8 text-[13px] text-gray-400"
        >
          Still have questions?{" "}
          <a
            href="/contact"
            className="font-semibold text-blue-600 hover:text-blue-700 transition-colors"
          >
            Talk to our team →
          </a>
        </motion.p>
      </div>
    </section>
  );
}
