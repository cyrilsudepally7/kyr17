"use client";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Shield, Lock, FileCheck, Server, ArrowRight } from "lucide-react";

const pillars = [
  {
    icon: Lock,
    title: "Data Encryption",
    color: "#2563EB",
    points: [
      "All patient data encrypted at rest using AES-256",
      "All data in transit protected with TLS 1.2+",
      "Database-level encryption on all storage systems",
      "Encryption keys managed via dedicated KMS",
    ],
  },
  {
    icon: FileCheck,
    title: "Business Associate Agreement",
    color: "#0891b2",
    points: [
      "KYR Scaling signs a BAA with every practice client",
      "BAA covers all PHI processed through our platform",
      "Sub-processor BAAs maintained with all vendors",
      "Available for review before contract signing",
    ],
  },
  {
    icon: Server,
    title: "Access Controls",
    color: "#7C3AED",
    points: [
      "Role-based access control (RBAC) across all systems",
      "Multi-factor authentication required for all staff",
      "Minimum necessary access principle enforced",
      "Complete audit logs for all PHI access events",
    ],
  },
  {
    icon: Shield,
    title: "Breach Safeguards",
    color: "#EA580C",
    points: [
      "24/7 security monitoring and anomaly detection",
      "Breach notification procedures per HIPAA Rule",
      "Annual third-party penetration testing",
      "Incident response plan reviewed quarterly",
    ],
  },
];

export default function HIPAAPage() {
  return (
    <div className="min-h-screen bg-white" style={{ fontFamily: "Inter, sans-serif" }}>
      <Navbar />

      <div className="relative pt-32 pb-20 text-center px-8 overflow-hidden" style={{
        background: "radial-gradient(ellipse 80% 60% at 0% 30%, rgba(165,180,252,0.45) 0%, transparent 60%), radial-gradient(ellipse 70% 70% at 100% 60%, rgba(186,230,255,0.65) 0%, transparent 60%), linear-gradient(160deg, #eef2ff 0%, #e8f0fe 30%, #dbeafe 65%, #cce7ff 100%)",
      }}>
        <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle, rgba(0,0,0,0.06) 1px, transparent 1px)", backgroundSize: "20px 20px" }}/>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="relative max-w-3xl mx-auto">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-6" style={{ background: "linear-gradient(120deg,#2563EB,#06B6D4)" }}>
            <Shield size={26} className="text-white" />
          </div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-5 text-[11px] font-semibold uppercase tracking-widest" style={{ background: "rgba(37,99,235,0.08)", border: "1px solid rgba(37,99,235,0.18)", color: "#2563EB" }}>
            Compliance
          </div>
          <h1 className="text-[46px] md:text-[56px] font-bold tracking-[-0.03em] text-gray-900 mb-4 leading-tight">
            HIPAA Compliance
          </h1>
          <p className="text-[17px] text-gray-500 leading-relaxed">
            KYR Scaling is built with HIPAA compliance as a foundation — not an afterthought. Here is exactly how we protect patient health information.
          </p>
        </motion.div>
      </div>

      <div className="max-w-5xl mx-auto px-8 py-16">

        {/* Overview statement */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="p-8 rounded-2xl border border-blue-100 mb-16"
          style={{ background: "linear-gradient(135deg, rgba(37,99,235,0.04), rgba(6,182,212,0.04))" }}>
          <p className="text-[16px] text-gray-700 leading-relaxed">
            As a Business Associate under HIPAA, KYR Scaling is legally required to safeguard Protected Health Information (PHI) that we access, receive, maintain, or transmit on behalf of our dental practice clients. We take this responsibility seriously and implement administrative, physical, and technical safeguards that exceed the minimum requirements set forth by the HIPAA Security Rule.
          </p>
        </motion.div>

        {/* Pillars grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon;
            return (
              <motion.div key={pillar.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="border border-gray-100 rounded-2xl p-7"
                style={{ background: `linear-gradient(135deg, ${pillar.color}05, white)` }}>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0" style={{ background: `${pillar.color}15` }}>
                    <Icon size={16} style={{ color: pillar.color }} />
                  </div>
                  <h3 className="font-bold text-gray-900 text-[15px]">{pillar.title}</h3>
                </div>
                <ul className="space-y-2.5">
                  {pillar.points.map(p => (
                    <li key={p} className="flex items-start gap-2.5">
                      <div className="w-1.5 h-1.5 rounded-full mt-2 shrink-0" style={{ background: pillar.color }}/>
                      <span className="text-[13.5px] text-gray-600 leading-snug">{p}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        {/* BAA notice */}
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          className="p-8 rounded-2xl text-center"
          style={{ background: "linear-gradient(140deg, #0f172a, #1e3a8a 50%, #0c4a6e)" }}>
          <div className="text-white font-bold text-[20px] mb-2">Ready to get your BAA?</div>
          <p className="text-white/60 text-[14px] mb-6">Every KYR Scaling client receives a signed Business Associate Agreement before going live. Request yours during the onboarding process or contact us directly.</p>
          <a href="/contact" className="inline-flex items-center gap-2 px-7 py-3.5 text-[14px] font-bold text-white rounded-xl" style={{ background: "linear-gradient(120deg,#2563EB,#06B6D4)" }}>
            Contact Us <ArrowRight size={15} />
          </a>
        </motion.div>

        {/* Legal disclaimer */}
        <p className="text-[12px] text-gray-400 text-center mt-10 leading-relaxed max-w-2xl mx-auto">
          This page is provided for informational purposes. The information herein does not constitute legal advice. KYR Scaling makes reasonable efforts to maintain HIPAA compliance and update our practices as regulations evolve. Last reviewed: March 2026.
        </p>
      </div>

      <Footer />
    </div>
  );
}
