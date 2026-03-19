"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Phone, RefreshCw, Star, Globe, Check, ArrowRight } from "lucide-react";

const solutions = [
  {
    id: "receptionist",
    icon: Phone,
    tag: "24/7 Voice AI",
    title: "AI Receptionist",
    subtitle: "Never miss a call — or a case — again.",
    description: "Your AI receptionist answers every inbound call instantly, qualifies the patient, and books them directly into your schedule — day or night, without hiring anyone.",
    color: "#2563EB",
    stats: [{ value: "< 1s", label: "Answer time" }, { value: "94%", label: "Booking rate" }, { value: "24/7", label: "Availability" }],
    features: [
      "Natural, human-sounding AI voice trained on dental conversations",
      "Real-time calendar integration — books directly into your PMS",
      "Handles objections, FAQs, and insurance questions",
      "Seamless handoff to your front desk when needed",
      "Call recordings and transcripts in your dashboard",
      "HIPAA-compliant data handling at every step",
    ],
    useCases: ["After-hours booking", "Inbound qualification", "Emergency triage routing"],
  },
  {
    id: "followup",
    icon: RefreshCw,
    tag: "Automated Nurture",
    title: "Follow Up Engine",
    subtitle: "Convert leads who went cold — automatically.",
    description: "Most practices lose 60%+ of interested patients simply because no one followed up. Our multi-touch SMS and email sequences re-engage leads at exactly the right moment.",
    color: "#1e40af",
    stats: [{ value: "3x", label: "More conversions" }, { value: "9-day", label: "Nurture window" }, { value: "Auto", label: "Stop on reply" }],
    features: [
      "Pre-built sequences for consultation nurture, post-visit, and reactivation",
      "Personalized SMS + email at optimal send times",
      "Automatically stops when a patient responds or books",
      "A/B test message variants to improve conversion",
      "Lead scoring to prioritize your hottest prospects",
      "Full visibility into every lead's journey",
    ],
    useCases: ["Consultation nurture (Day 1–9)", "Post-consultation push", "Dormant patient reactivation"],
  },
  {
    id: "reputation",
    icon: Star,
    tag: "5-Star Growth",
    title: "Reputation Engine",
    subtitle: "Turn happy patients into your #1 sales tool.",
    description: "84% of patients choose their dentist based on online reviews. Our system automates review collection, catches unhappy patients before they post publicly, and responds to every review in your brand voice.",
    color: "#EA580C",
    stats: [{ value: "34%", label: "Review rate" }, { value: "4.9★", label: "Avg. rating" }, { value: "< 2hr", label: "Response time" }],
    features: [
      "Automated post-visit review request via SMS (2 hours after appointment)",
      "Negative sentiment intercept — catches unhappy patients before they go public",
      "AI-generated responses written in your practice's voice",
      "Multi-platform: Google, Yelp, Healthgrades, ZocDoc",
      "Weekly reputation score reporting in your dashboard",
      "Staff attribution — know which team members drive the best reviews",
    ],
    useCases: ["Post-appointment review collection", "Negative review intercept", "AI response management"],
  },
  {
    id: "geo",
    icon: Globe,
    tag: "AI Search Visibility",
    title: "GEO & SEO Optimizer",
    subtitle: "Get found on ChatGPT, Google, and everywhere patients search.",
    description: "58% of patients now start their dentist search through AI tools like ChatGPT and Perplexity. We optimize your practice for both traditional Google and next-gen AI search.",
    color: "#7C3AED",
    stats: [{ value: "Top 3", label: "Local pack rank" }, { value: "58%", label: "Search via AI" }, { value: "Weekly", label: "Content publishing" }],
    features: [
      "GEO optimization — ensure AI models cite and recommend your practice",
      "Local SEO domination with citation building and review velocity",
      "Weekly AI-generated blog content for topical authority",
      "Technical SEO audit and ongoing on-page optimization",
      "Google Business Profile management",
      "Monthly ranking reports with competitor comparison",
    ],
    useCases: ["ChatGPT & Perplexity citation optimization", "Google local pack ranking", "Dental content marketing"],
  },
];

export default function SolutionsPage() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "Inter, sans-serif" }}>
      <Navbar />

      {/* Hero */}
      <div className="relative pt-32 pb-20 text-center px-8 overflow-hidden" style={{
        background: "radial-gradient(ellipse 80% 60% at 0% 30%, rgba(165,180,252,0.45) 0%, transparent 60%), radial-gradient(ellipse 70% 70% at 100% 60%, rgba(186,230,255,0.65) 0%, transparent 60%), linear-gradient(160deg, #eef2ff 0%, #e8f0fe 30%, #dbeafe 65%, #cce7ff 100%)",
      }}>
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.06) 1px, transparent 1px)", backgroundSize: "20px 20px" }}/>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="relative max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 text-[11px] font-semibold uppercase tracking-widest" style={{ background: "rgba(37,99,235,0.08)", border: "1px solid rgba(37,99,235,0.18)", color: "#2563EB" }}>
            Four AI-powered solutions
          </div>
          <h1 className="text-[48px] md:text-[60px] font-bold tracking-[-0.03em] text-gray-900 mb-5 leading-tight">
            Everything your practice needs<br />
            <span style={{ background: "linear-gradient(120deg,#1e3a8a,#2563EB,#06B6D4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
              to grow on autopilot
            </span>
          </h1>
          <p className="text-[17px] text-gray-500 leading-relaxed">
            One platform. Four AI systems answering calls, nurturing leads, building your reputation, and dominating search.
          </p>
        </motion.div>
      </div>

      {/* Solution sections */}
      <div className="max-w-6xl mx-auto px-8">
        {solutions.map((sol, i) => {
          const Icon = sol.icon;
          const isEven = i % 2 === 0;
          return (
            <motion.div
              key={sol.id}
              id={sol.id}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
              className="py-20 border-b border-gray-100 last:border-0"
            >
              <div className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} gap-16 items-start`}>
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: `${sol.color}12`, border: `1px solid ${sol.color}22` }}>
                      <Icon size={16} style={{ color: sol.color }} />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: sol.color }}>{sol.tag}</span>
                  </div>
                  <h2 className="text-[36px] font-bold tracking-[-0.025em] text-gray-900 mb-2 leading-tight">{sol.title}</h2>
                  <p className="text-[17px] font-semibold text-gray-400 mb-4">{sol.subtitle}</p>
                  <p className="text-[15px] text-gray-500 leading-relaxed mb-8 max-w-lg">{sol.description}</p>
                  <div className="flex gap-8 mb-8 pb-8 border-b border-gray-100">
                    {sol.stats.map(stat => (
                      <div key={stat.label}>
                        <div className="text-[30px] font-bold tracking-[-0.03em]" style={{ background: `linear-gradient(120deg, ${sol.color}, #06B6D4)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>{stat.value}</div>
                        <div className="text-[12px] text-gray-400 font-medium mt-0.5">{stat.label}</div>
                      </div>
                    ))}
                  </div>
                  <a href="/contact" className="inline-flex items-center gap-2 px-6 py-3 text-[13.5px] font-semibold text-white rounded-lg" style={{ background: `linear-gradient(120deg, ${sol.color}, #06B6D4)` }}>
                    Get Started <ArrowRight size={14} />
                  </a>
                </div>

                <div className="flex-1 w-full">
                  <div className="rounded-2xl border border-gray-100 p-8" style={{ background: `linear-gradient(135deg, ${sol.color}06, white)` }}>
                    <div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-5">What&apos;s included</div>
                    <ul className="space-y-3.5 mb-8">
                      {sol.features.map(f => (
                        <li key={f} className="flex items-start gap-3">
                          <div className="w-5 h-5 rounded-full flex items-center justify-center mt-0.5 shrink-0" style={{ background: `${sol.color}15` }}>
                            <Check size={10} style={{ color: sol.color }} />
                          </div>
                          <span className="text-[13.5px] text-gray-600 leading-snug">{f}</span>
                        </li>
                      ))}
                    </ul>
                    <div>
                      <div className="text-[11px] font-bold text-gray-400 uppercase tracking-widest mb-3">Common use cases</div>
                      <div className="flex flex-wrap gap-2">
                        {sol.useCases.map(u => (
                          <span key={u} className="px-3 py-1 text-[11.5px] font-medium rounded-full" style={{ background: `${sol.color}10`, color: sol.color, border: `1px solid ${sol.color}20` }}>
                            {u}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* CTA */}
      <div className="py-24 text-center px-8" style={{ background: "linear-gradient(140deg, #0f172a 0%, #1e3a8a 40%, #0c4a6e 75%, #0f172a 100%)" }}>
        <div className="absolute top-0 left-1/3 w-96 h-96 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(37,99,235,0.2) 0%, transparent 60%)" }}/>
        <div className="relative max-w-2xl mx-auto">
          <h2 className="text-[40px] font-bold text-white tracking-[-0.03em] mb-4 leading-tight">Ready to put all four to work?</h2>
          <p className="text-[16px] text-white/50 mb-8">Book a 30-minute call and we&apos;ll show you exactly how KYR Scaling works for your practice.</p>
          <a href="/contact" className="inline-flex items-center gap-2 px-8 py-4 text-[14px] font-bold text-white rounded-xl" style={{ background: "linear-gradient(120deg,#2563EB,#06B6D4)", boxShadow: "0 8px 32px -8px rgba(6,182,212,0.5)" }}>
            Book a Free Strategy Call <ArrowRight size={15} />
          </a>
        </div>
      </div>

      <Footer />
    </div>
  );
}
