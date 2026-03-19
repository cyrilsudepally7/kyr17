"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { useState } from "react";
import { ArrowRight, CheckCircle, Phone, Mail, Clock } from "lucide-react";

const callVolumes = [
  "Less than 20 calls/month",
  "20–50 calls/month",
  "51–100 calls/month",
  "101–200 calls/month",
  "201–500 calls/month",
  "500+ calls/month",
];

const hearAboutUs = [
  "Google Search",
  "Google Ads",
  "Facebook / Instagram",
  "LinkedIn",
  "Referral from a colleague",
  "Dental conference or event",
  "Podcast",
  "YouTube",
  "Email / Newsletter",
  "Other",
];

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    callVolume: "", heardAbout: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch("https://formspree.io/f/xeeeaylj", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          phone: form.phone,
          callVolume: form.callVolume,
          heardAbout: form.heardAbout,
        }),
      });
    } catch (_) {}
    setLoading(false);
    setSubmitted(true);
  };

  const set = (k: string, v: string) => setForm(prev => ({ ...prev, [k]: v }));

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "Inter, sans-serif" }}>
      <Navbar />

      <div className="relative pt-32 pb-20 overflow-hidden" style={{
        background: "radial-gradient(ellipse 80% 60% at 0% 30%, rgba(165,180,252,0.45) 0%, transparent 60%), radial-gradient(ellipse 70% 70% at 100% 60%, rgba(186,230,255,0.65) 0%, transparent 60%), linear-gradient(160deg, #eef2ff 0%, #e8f0fe 30%, #dbeafe 65%, #cce7ff 100%)",
      }}>
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.06) 1px, transparent 1px)", backgroundSize: "20px 20px" }}/>

        <div className="relative max-w-6xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

            {/* Left — copy */}
            <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 text-[11px] font-semibold uppercase tracking-widest" style={{ background: "rgba(37,99,235,0.08)", border: "1px solid rgba(37,99,235,0.18)", color: "#2563EB" }}>
                Contact Sales
              </div>
              <h1 className="text-[42px] md:text-[52px] font-bold tracking-[-0.03em] text-gray-900 mb-5 leading-tight">
                Let&apos;s talk about
                <br />
                <span style={{ background: "linear-gradient(120deg,#1e3a8a,#2563EB,#06B6D4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                  growing your practice
                </span>
              </h1>
              <p className="text-[16px] text-gray-500 leading-relaxed mb-10">
                Book a free 30-minute strategy call. We&apos;ll audit your current patient acquisition process and show you exactly where AI can add revenue — no pressure, no pitch.
              </p>

              <div className="space-y-4 mb-10">
                {[
                  { icon: Clock, text: "30-minute call, fully tailored to your practice" },
                  { icon: CheckCircle, text: "Live demo of the AI Receptionist with your practice name" },
                  { icon: Phone, text: "Custom ROI estimate based on your call volume" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: "rgba(37,99,235,0.1)" }}>
                      <Icon size={14} style={{ color: "#2563EB" }} />
                    </div>
                    <span className="text-[14px] text-gray-600">{text}</span>
                  </div>
                ))}
              </div>

              <div className="p-5 rounded-2xl" style={{ background: "rgba(255,255,255,0.7)", border: "1px solid rgba(37,99,235,0.1)" }}>
                <div className="text-[12px] font-bold text-gray-400 uppercase tracking-widest mb-3">Reach us directly</div>
                <div className="space-y-2">
                  <a href="mailto:sales@kyrscaling.com" className="flex items-center gap-2 text-[13.5px] text-blue-600 hover:text-blue-700 font-medium transition-colors">
                    <Mail size={13} /> sales@kyrscaling.com
                  </a>
                  <a href="mailto:contact@kyrscaling.com" className="flex items-center gap-2 text-[13.5px] text-blue-600 hover:text-blue-700 font-medium transition-colors">
                    <Mail size={13} /> contact@kyrscaling.com
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Right — form */}
            <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
              <div className="bg-white rounded-3xl shadow-[0_8px_48px_rgba(0,0,0,0.08)] border border-gray-100 p-8 md:p-10">
                {submitted ? (
                  <div className="text-center py-10">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5" style={{ background: "linear-gradient(120deg,#2563EB,#06B6D4)" }}>
                      <CheckCircle size={28} className="text-white" />
                    </div>
                    <h2 className="text-[24px] font-bold text-gray-900 mb-2">You&apos;re booked!</h2>
                    <p className="text-[14px] text-gray-500 leading-relaxed">
                      We&apos;ll reach out within 1 business day to confirm your call time. Check your email for a confirmation.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <div className="text-[20px] font-bold text-gray-900 mb-1">Book your strategy call</div>
                      <div className="text-[13px] text-gray-400">We typically respond within a few hours.</div>
                    </div>

                    {/* Name row */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[12px] font-semibold text-gray-600 mb-1.5">First name <span className="text-red-400">*</span></label>
                        <input required value={form.firstName} onChange={e => set("firstName", e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-[14px] text-gray-900 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                          placeholder="Sarah" />
                      </div>
                      <div>
                        <label className="block text-[12px] font-semibold text-gray-600 mb-1.5">Last name <span className="text-red-400">*</span></label>
                        <input required value={form.lastName} onChange={e => set("lastName", e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-gray-200 text-[14px] text-gray-900 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                          placeholder="Johnson" />
                      </div>
                    </div>

                    {/* Work email */}
                    <div>
                      <label className="block text-[12px] font-semibold text-gray-600 mb-1.5">Work email <span className="text-red-400">*</span></label>
                      <input required type="email" value={form.email} onChange={e => set("email", e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-[14px] text-gray-900 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                        placeholder="sarah@brightsmileclinic.com" />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-[12px] font-semibold text-gray-600 mb-1.5">Phone number <span className="text-gray-400 font-normal">(optional)</span></label>
                      <input type="tel" value={form.phone} onChange={e => set("phone", e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-[14px] text-gray-900 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all"
                        placeholder="+1 (555) 000-0000" />
                    </div>

                    {/* Call volume */}
                    <div>
                      <label className="block text-[12px] font-semibold text-gray-600 mb-1.5">Monthly inbound call volume (approx.) <span className="text-red-400">*</span></label>
                      <select required value={form.callVolume} onChange={e => set("callVolume", e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-[14px] text-gray-900 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all bg-white appearance-none cursor-pointer"
                        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%239ca3af' stroke-width='2'%3E%3Cpolyline points='6,9 12,15 18,9'/%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 14px center" }}>
                        <option value="" disabled>Select a range</option>
                        {callVolumes.map(v => <option key={v} value={v}>{v}</option>)}
                      </select>
                    </div>

                    {/* How did you hear */}
                    <div>
                      <label className="block text-[12px] font-semibold text-gray-600 mb-1.5">How did you hear about us? <span className="text-red-400">*</span></label>
                      <select required value={form.heardAbout} onChange={e => set("heardAbout", e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 text-[14px] text-gray-900 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all bg-white appearance-none cursor-pointer"
                        style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%239ca3af' stroke-width='2'%3E%3Cpolyline points='6,9 12,15 18,9'/%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 14px center" }}>
                        <option value="" disabled>Select an option</option>
                        {hearAboutUs.map(v => <option key={v} value={v}>{v}</option>)}
                      </select>
                    </div>

                    <button type="submit" disabled={loading}
                      className="w-full py-4 rounded-xl text-[14px] font-bold text-white flex items-center justify-center gap-2 transition-opacity hover:opacity-90 disabled:opacity-70"
                      style={{ background: "linear-gradient(120deg,#2563EB,#06B6D4)" }}>
                      {loading ? (
                        <><div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"/> Submitting...</>
                      ) : (
                        <>Book My Strategy Call <ArrowRight size={15} /></>
                      )}
                    </button>

                    <p className="text-center text-[11px] text-gray-400">
                      No commitment. We&apos;ll confirm within 1 business day.
                    </p>
                  </form>
                )}
              </div>
            </motion.div>

          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
