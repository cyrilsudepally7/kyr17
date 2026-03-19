"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus, Minus, ArrowRight, MessageSquare } from "lucide-react";

const categories = [
  {
    name: "Getting Started",
    color: "#2563EB",
    icon: "🚀",
    faqs: [
      {
        q: "How quickly can we get set up?",
        a: "Most practices are fully live within 5–7 business days. We handle the entire technical setup — connecting your PMS, configuring your phone system, and training the AI on your specific practice. You'll receive a dedicated onboarding specialist who will guide you through a 1-hour kickoff call and be available throughout the process.",
      },
      {
        q: "What does the onboarding process look like?",
        a: "Day 1: Kickoff call with your onboarding specialist. Days 2–4: We configure the AI, connect your PMS, and set up your call routing. Day 5: Live testing with your team. Days 6–7: Go-live with full monitoring from our team. You'll also get a 30-day check-in call to review performance and optimize.",
      },
      {
        q: "Do I need any special hardware or equipment?",
        a: "No. KYR Scaling works with your existing phone number and system. We use a call-forwarding setup that routes calls to your AI receptionist when you're unavailable — no hardware required.",
      },
      {
        q: "Can I try it before committing?",
        a: "We offer a complimentary 30-minute live demo where you can interact with the AI receptionist yourself and ask it questions about your practice. Book a call and we'll set this up for you.",
      },
    ],
  },
  {
    name: "The AI",
    color: "#0891b2",
    icon: "🤖",
    faqs: [
      {
        q: "Does the AI Receptionist actually sound human?",
        a: "Yes — this is one of the things we're most proud of. Our voice AI is specifically trained on dental practice conversations, not generic customer service scripts. Patients consistently describe it as natural and professional. We have hundreds of real call recordings available to listen to during your demo. You can also customize the voice name, personality, and specific responses to match your brand.",
      },
      {
        q: "What happens if the AI can't answer a question?",
        a: "The AI is designed to handle the vast majority of inbound calls autonomously. For complex clinical questions or situations requiring human judgment, it will offer to take a message or transfer to your front desk. You can configure exactly what triggers a live transfer in your dashboard.",
      },
      {
        q: "Can the AI book appointments directly into our system?",
        a: "Yes — real-time, two-way integration with your PMS. The AI can see your calendar availability and book appointments directly. No manual data entry required. It also confirms appointments, sends reminders, and handles cancellations.",
      },
      {
        q: "How does the AI handle upset or frustrated patients?",
        a: "The AI is trained to de-escalate and empathize before escalating. If a patient expresses significant frustration, it follows a specific protocol: acknowledge, apologize, and immediately route to a live team member with context about the conversation.",
      },
    ],
  },
  {
    name: "Integrations",
    color: "#1e40af",
    icon: "🔗",
    faqs: [
      {
        q: "Which practice management systems do you integrate with?",
        a: "All major dental PMS platforms: Dentrix, Eaglesoft, OpenDental, Curve Dental, eClinicalWorks, Cloud 9, OrthoTrac, Denticon, Dentrix Ascend, and more. If you're on a system we haven't listed, contact us — we add new integrations regularly.",
      },
      {
        q: "What if we change our PMS?",
        a: "We support transitions between PMS systems. Your onboarding specialist will coordinate the technical migration with your new system with no disruption to your AI receptionist.",
      },
      {
        q: "Does this work with our current phone system?",
        a: "Yes. We use call forwarding, which works with virtually all phone systems — traditional landlines, VoIP, and everything in between. No changes to your existing setup required.",
      },
    ],
  },
  {
    name: "Compliance & Security",
    color: "#7C3AED",
    icon: "🔒",
    faqs: [
      {
        q: "Is patient data safe and HIPAA compliant?",
        a: "Absolutely. HIPAA compliance is foundational to everything we build. All data is encrypted at rest (AES-256) and in transit (TLS 1.2+). We sign a Business Associate Agreement (BAA) with every practice. We undergo regular third-party security audits and our infrastructure is SOC 2 Type II certified.",
      },
      {
        q: "Who owns the patient data?",
        a: "You do. Always. KYR Scaling processes your patient data solely to provide you the service. We never sell data, use it for advertising, or share it with third parties outside of providing the service.",
      },
      {
        q: "What happens to our data if we cancel?",
        a: "Upon cancellation, we provide a complete data export within 7 business days. All your data is then permanently deleted from our systems within 30 days, and we'll send you written confirmation.",
      },
    ],
  },
  {
    name: "Pricing & Results",
    color: "#EA580C",
    icon: "💰",
    faqs: [
      {
        q: "What ROI should I realistically expect?",
        a: "Our average client sees a 35%+ increase in answered calls, 2–3x more consultations booked from existing leads, and 20–40% revenue growth within 90 days. With the average cosmetic case worth $5,000–$25,000, even one additional patient per week more than covers the platform cost. We share case study data during your demo.",
      },
      {
        q: "Is there a setup fee or long-term contract?",
        a: "No setup fee and no long-term contracts. The AI Receptionist plan is $497/month with a 30-day cancellation notice. That's it.",
      },
      {
        q: "How do you measure and report on performance?",
        a: "You get a monthly performance dashboard showing: total calls handled, booking rate, calls by hour/day, top call reasons, average conversation length, and revenue attributed to AI-booked appointments. We also conduct quarterly strategy reviews.",
      },
      {
        q: "What if we don't see results?",
        a: "We're confident in the platform, which is why there are no long-term contracts. If you're not seeing results after 60 days, your onboarding specialist will conduct a full configuration review and optimization session at no charge.",
      },
    ],
  },
];

function FAQItem({ q, a, color }: { q: string; a: string; color: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden transition-shadow hover:shadow-sm" style={{ borderColor: open ? `${color}30` : undefined }}>
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between px-5 py-4 text-left gap-4">
        <span className="text-[14px] font-semibold text-gray-900 leading-snug">{q}</span>
        <span className="w-7 h-7 flex items-center justify-center shrink-0 rounded-lg transition-all"
          style={{ background: open ? color : "#f3f4f6", color: open ? "white" : "#9ca3af" }}>
          {open ? <Minus size={13} /> : <Plus size={13} />}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.04, 0.62, 0.23, 0.98] }}>
            <div className="px-5 pb-4">
              <div className="h-px w-full mb-4" style={{ background: `${color}20` }}/>
              <p className="text-[13.5px] text-gray-500 leading-relaxed">{a}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQPage() {
  const [activeCategory, setActiveCategory] = useState("Getting Started");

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
            FAQ
          </div>
          <h1 className="text-[48px] md:text-[56px] font-bold tracking-[-0.03em] text-gray-900 mb-4 leading-tight">
            Everything you want
            <br />
            <span style={{ background: "linear-gradient(120deg,#1e3a8a,#2563EB,#06B6D4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              to know
            </span>
          </h1>
          <p className="text-[17px] text-gray-500 leading-relaxed">
            Real answers to the questions every practice owner asks before getting started.
          </p>
        </motion.div>
      </div>

      <div className="max-w-4xl mx-auto px-8 py-16">
        {/* Category tabs */}
        <div className="flex flex-wrap gap-2 mb-10 justify-center">
          {categories.map(cat => (
            <button key={cat.name} onClick={() => setActiveCategory(cat.name)}
              className="flex items-center gap-2 px-4 py-2 rounded-full text-[13px] font-medium transition-all"
              style={{
                background: activeCategory === cat.name ? cat.color : "white",
                color: activeCategory === cat.name ? "white" : "#6b7280",
                border: `1px solid ${activeCategory === cat.name ? cat.color : "#e5e7eb"}`,
              }}>
              <span>{cat.icon}</span>
              {cat.name}
            </button>
          ))}
        </div>

        {/* FAQ list */}
        {categories.map(cat => (
          <motion.div key={cat.name}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: activeCategory === cat.name ? 1 : 0, y: activeCategory === cat.name ? 0 : 12 }}
            className={activeCategory === cat.name ? "block" : "hidden"}
          >
            <div className="space-y-3">
              {cat.faqs.map(faq => (
                <FAQItem key={faq.q} q={faq.q} a={faq.a} color={cat.color} />
              ))}
            </div>
          </motion.div>
        ))}

        {/* Still have questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center p-10 rounded-3xl"
          style={{ background: "linear-gradient(135deg, rgba(37,99,235,0.05), rgba(6,182,212,0.05))", border: "1px solid rgba(37,99,235,0.1)" }}
        >
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-4" style={{ background: "linear-gradient(120deg,#2563EB,#06B6D4)" }}>
            <MessageSquare size={20} className="text-white" />
          </div>
          <h3 className="text-[22px] font-bold text-gray-900 mb-2">Still have questions?</h3>
          <p className="text-[14px] text-gray-500 mb-6 max-w-sm mx-auto">Book a 30-minute call and we'll answer everything — no pressure, no pitch.</p>
          <a href="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 text-[14px] font-bold text-white rounded-xl" style={{ background: "linear-gradient(120deg,#2563EB,#06B6D4)" }}>
            Talk to Our Team <ArrowRight size={15} />
          </a>
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}
