"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Phone, CheckCircle, Sparkles, Globe, Mail, Building2 } from "lucide-react";

type Step = "form" | "loading" | "success";

function LoadingStepItem({ label, delay }: { label: string; delay: number }) {
  const [state, setState] = useState<"waiting" | "active" | "done">("waiting");

  useEffect(() => {
    const t1 = setTimeout(() => setState("active"), delay);
    const t2 = setTimeout(() => setState("done"), delay + 700);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [delay]);

  return (
    <div className="flex items-center gap-3">
      <div className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-all duration-300"
        style={{
          background: state === "done"
            ? "linear-gradient(120deg,#2563EB,#06B6D4)"
            : state === "active" ? "rgba(37,99,235,0.15)" : "#f3f4f6",
        }}>
        {state === "done"
          ? <CheckCircle size={11} className="text-white" />
          : state === "active"
          ? <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
          : <div className="w-2 h-2 rounded-full bg-gray-300" />}
      </div>
      <span className={`text-[13px] transition-colors duration-300 ${
        state === "done" ? "text-gray-700 font-medium" : state === "active" ? "text-blue-600 font-medium" : "text-gray-400"
      }`}>
        {label}
      </span>
    </div>
  );
}

function DemoPageInner() {
  const [step, setStep] = useState<Step>("form");
  const [form, setForm] = useState({ clinicName: "", website: "", email: "", phone: "" });
  const set = (k: string, v: string) => setForm(prev => ({ ...prev, [k]: v }));
  const searchParams = useSearchParams();
  useEffect(() => {
    const clinic = searchParams.get("clinic");
    if (clinic) setForm(prev => ({ ...prev, clinicName: clinic }));
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStep("loading");
    try {
      await fetch("https://formspree.io/f/xyknland", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clinicName: form.clinicName,
          website: form.website,
          email: form.email,
          phone: form.phone,
        }),
      });
    } catch (_) {}
    setTimeout(() => setStep("success"), 3800);
  };

  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "Inter, sans-serif" }}>
      <Navbar />

      <div
        className="relative pt-32 pb-20 overflow-hidden"
        style={{
          background: "radial-gradient(ellipse 80% 60% at 0% 30%, rgba(165,180,252,0.45) 0%, transparent 60%), radial-gradient(ellipse 70% 70% at 100% 60%, rgba(186,230,255,0.65) 0%, transparent 60%), linear-gradient(160deg, #eef2ff 0%, #e8f0fe 30%, #dbeafe 65%, #cce7ff 100%)",
        }}
      >
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.06) 1px, transparent 1px)", backgroundSize: "20px 20px" }} />

        <div className="relative max-w-6xl mx-auto px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Left — copy */}
            <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6 text-[11px] font-semibold uppercase tracking-widest"
                style={{ background: "rgba(37,99,235,0.08)", border: "1px solid rgba(37,99,235,0.18)", color: "#2563EB" }}>
                Live Interactive Demo
              </div>

              <h1 className="text-[42px] md:text-[52px] font-bold tracking-[-0.03em] text-gray-900 mb-5 leading-tight">
                Talk to your own
                <br />
                <span style={{ background: "linear-gradient(120deg,#1e3a8a,#2563EB,#06B6D4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                  AI Receptionist
                </span>
              </h1>

              <p className="text-[16px] text-gray-500 leading-relaxed mb-10">
                Enter your clinic&apos;s details and we&apos;ll build a personalized AI receptionist for you on the spot. You&apos;ll receive a real phone number to call — and your AI will already know your practice.
              </p>

              <div className="space-y-4">
                {[
                  { icon: Globe,    text: "We scan your website to learn your practice" },
                  { icon: Sparkles, text: "Your AI is configured in seconds" },
                  { icon: Phone,    text: "Call your custom number and experience it live" },
                  { icon: Mail,     text: "Get added to our list for updates and growth tips" },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                      style={{ background: "rgba(37,99,235,0.1)" }}>
                      <Icon size={14} style={{ color: "#2563EB" }} />
                    </div>
                    <span className="text-[14px] text-gray-600">{text}</span>
                  </div>
                ))}
              </div>

              {/* Social proof pill */}
              <div className="mt-10 inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl"
                style={{ background: "rgba(255,255,255,0.7)", border: "1px solid rgba(37,99,235,0.12)" }}>
                <div className="flex -space-x-1.5">
                  {["#2563EB","#06B6D4","#7C3AED"].map(c => (
                    <div key={c} className="w-6 h-6 rounded-full border-2 border-white" style={{ background: c }} />
                  ))}
                </div>
                <span className="text-[12.5px] text-gray-600 font-medium">
                  Join practices already using KYR AI
                </span>
              </div>
            </motion.div>

            {/* Right — form card */}
            <motion.div initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
              <div className="bg-white rounded-3xl shadow-[0_8px_48px_rgba(0,0,0,0.09)] border border-gray-100 overflow-hidden">
                <AnimatePresence mode="wait">

                  {/* FORM */}
                  {step === "form" && (
                    <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                      {/* Header bar */}
                      <div className="px-8 pt-8 pb-4 border-b border-gray-50">
                        <div className="text-[20px] font-bold text-gray-900 mb-1">Get your personalized demo</div>
                        <div className="text-[13px] text-gray-400">30 seconds to set up. Your number arrives instantly.</div>
                      </div>

                      <form onSubmit={handleSubmit} className="px-8 py-6 space-y-4">
                        <div>
                          <label className="block text-[12px] font-semibold text-gray-600 mb-1.5">
                            Clinic name <span className="text-red-400">*</span>
                          </label>
                          <input required value={form.clinicName} onChange={e => set("clinicName", e.target.value)}
                            placeholder="Bright Smile Cosmetic Dentistry"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-[14px] text-gray-900 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all placeholder:text-gray-300" />
                        </div>

                        <div>
                          <label className="block text-[12px] font-semibold text-gray-600 mb-1.5">
                            Practice website <span className="text-red-400">*</span>
                          </label>
                          <input required type="url" value={form.website} onChange={e => set("website", e.target.value)}
                            placeholder="https://brightsmileclinic.com"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-[14px] text-gray-900 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all placeholder:text-gray-300" />
                          <p className="text-[11px] text-gray-400 mt-1.5">We&apos;ll use this to personalize your AI receptionist.</p>
                        </div>

                        <div>
                          <label className="block text-[12px] font-semibold text-gray-600 mb-1.5">
                            Email address <span className="text-red-400">*</span>
                          </label>
                          <input required type="email" value={form.email} onChange={e => set("email", e.target.value)}
                            placeholder="you@yourclinic.com"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-[14px] text-gray-900 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all placeholder:text-gray-300" />
                        </div>

                        <div>
                          <label className="block text-[12px] font-semibold text-gray-600 mb-1.5">
                            Phone number <span className="text-gray-400 font-normal">(optional)</span>
                          </label>
                          <input type="tel" value={form.phone} onChange={e => set("phone", e.target.value)}
                            placeholder="+1 (555) 000-0000"
                            className="w-full px-4 py-3 rounded-xl border border-gray-200 text-[14px] text-gray-900 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition-all placeholder:text-gray-300" />
                        </div>

                        <p className="text-[11px] text-gray-400 leading-relaxed">
                          By submitting you agree to join the KYR Scaling mailing list. We'll email your custom demo phone number within 15 minutes. Unsubscribe anytime.
                        </p>

                        <button type="submit"
                          className="w-full py-4 rounded-xl text-[14px] font-bold text-white flex items-center justify-center gap-2 hover:opacity-90 transition-opacity"
                          style={{ background: "linear-gradient(120deg,#2563EB,#06B6D4)" }}>
                          Build My AI Receptionist <ArrowRight size={15} />
                        </button>
                      </form>
                    </motion.div>
                  )}

                  {/* LOADING */}
                  {step === "loading" && (
                    <motion.div key="loading" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      className="px-8 py-14 text-center">
                      <div className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6"
                        style={{ background: "linear-gradient(120deg,#2563EB,#06B6D4)" }}>
                        <Sparkles size={26} className="text-white animate-pulse" />
                      </div>
                      <h2 className="text-[20px] font-bold text-gray-900 mb-2">Building your AI receptionist…</h2>
                      <p className="text-[13.5px] text-gray-400 mb-8 max-w-[260px] mx-auto leading-relaxed">
                        Scanning <span className="font-semibold text-gray-700">{form.clinicName}</span> and configuring your personalized demo.
                      </p>

                      <div className="space-y-3 text-left max-w-[260px] mx-auto">
                        {[
                          { label: "Scanning your website",            delay: 0 },
                          { label: "Learning your services & team",    delay: 900 },
                          { label: "Configuring voice & personality",  delay: 1900 },
                          { label: "Assigning your demo number",       delay: 2900 },
                        ].map(item => (
                          <LoadingStepItem key={item.label} label={item.label} delay={item.delay} />
                        ))}
                      </div>
                    </motion.div>
                  )}

                  {/* SUCCESS */}
                  {step === "success" && (
                    <motion.div key="success" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.25 }} className="px-8 py-10 text-center">
                      <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
                        style={{ background: "linear-gradient(120deg,#2563EB,#06B6D4)" }}>
                        <CheckCircle size={28} className="text-white" />
                      </div>

                      <h2 className="text-[22px] font-bold text-gray-900 mb-2">Your AI receptionist is ready!</h2>
                      <p className="text-[13.5px] text-gray-400 mb-7 max-w-[280px] mx-auto leading-relaxed">
                        Your custom demo phone number will arrive at{" "}
                        <span className="font-semibold text-gray-700">{form.email}</span> within 15 minutes. Watch your inbox.
                      </p>

                      {/* Demo number callout */}
                      <div className="rounded-2xl p-5 mb-7 text-center"
                        style={{ background: "linear-gradient(135deg,rgba(37,99,235,0.06),rgba(6,182,212,0.06))", border: "1px solid rgba(37,99,235,0.15)" }}>
                        <div className="flex items-center justify-center gap-2 mb-1">
                          <Phone size={14} style={{ color: "#2563EB" }} />
                          <div className="text-[11px] font-bold text-blue-600 uppercase tracking-widest">Your demo number</div>
                        </div>
                        <div className="text-[22px] font-bold text-gray-900">Arriving within 15 min</div>
                        <div className="text-[12px] text-gray-400 mt-0.5">Personalized for {form.clinicName}</div>
                      </div>

                      {/* Tips */}
                      <div className="space-y-2 text-left mb-7">
                        {[
                          "Call and introduce yourself as a new patient",
                          "Ask about services, pricing, or try to book an appointment",
                          "Your AI already knows your practice — see it handle real scenarios",
                        ].map((tip, i) => (
                          <div key={i} className="flex items-start gap-2.5 text-[12.5px] text-gray-600">
                            <span className="font-bold text-blue-500 shrink-0">{i + 1}.</span>
                            {tip}
                          </div>
                        ))}
                      </div>

                      <div className="flex flex-col gap-2.5">
                        <a href="/contact"
                          className="flex items-center justify-center gap-2 py-3.5 rounded-xl text-[14px] font-bold text-white"
                          style={{ background: "linear-gradient(120deg,#2563EB,#06B6D4)" }}>
                          Ready to go live? Contact Sales <ArrowRight size={14} />
                        </a>
                        <button onClick={() => { setStep("form"); setForm({ clinicName: "", website: "", email: "", phone: "" }); }}
                          className="py-2.5 text-[12.5px] font-medium text-gray-400 hover:text-gray-600 transition-colors">
                          Try with a different clinic
                        </button>
                      </div>
                    </motion.div>
                  )}

                </AnimatePresence>
              </div>
            </motion.div>

          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default function DemoPage() {
  return (
    <Suspense>
      <DemoPageInner />
    </Suspense>
  );
}
