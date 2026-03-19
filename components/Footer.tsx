"use client";

import { KyrLogo } from "@/components/Navbar";
import { Phone, RefreshCw, Star, Globe, ArrowUpRight, Mail } from "lucide-react";

const solutions = [
  { icon: Phone,     label: "AI Receptionist", href: "/solutions#receptionist" },
  { icon: RefreshCw, label: "Follow Up Engine", href: "/solutions#followup" },
  { icon: Star,      label: "Reputation Engine",href: "/solutions#reputation" },
  { icon: Globe,     label: "GEO Optimizer",    href: "/solutions#geo" },
];
const company = [
  { label: "Demo",    href: "/demo" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ",     href: "/faq" },
  { label: "Contact", href: "/contact" },
];
const legal = [
  { label: "Privacy Policy",   href: "/privacy-policy" },
  { label: "Terms of Service", href: "/terms-of-service" },
  { label: "HIPAA Compliance", href: "/hipaa" },
];

export default function Footer() {
  return (
    <footer className="bg-[#020617] text-white">
      <div className="max-w-7xl mx-auto px-8 pt-14 pb-9">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <img src="/logo-k-transparent.png" alt="KYR" width={22} height={22} style={{ objectFit: "contain", filter: "brightness(0) invert(1)", opacity: 0.85 }} />
              <span className="text-[14px] font-bold text-white">KYR Scaling</span>
            </div>
            <p className="text-[12.5px] text-gray-500 leading-relaxed mb-5 max-w-[200px] font-normal">
              AI growth infrastructure for cosmetic dental practices.
            </p>
            <div className="space-y-2">
              <a href="mailto:contact@kyrscaling.com"
                className="flex items-center gap-1.5 text-[12.5px] font-medium text-blue-400 hover:text-blue-300 transition-colors">
                <Mail size={11} />
                contact@kyrscaling.com
              </a>
              <a href="mailto:sales@kyrscaling.com"
                className="flex items-center gap-1.5 text-[12.5px] font-medium text-blue-400 hover:text-blue-300 transition-colors">
                <Mail size={11} />
                sales@kyrscaling.com
              </a>
            </div>
          </div>

          {/* Solutions */}
          <div>
            <div className="text-[11px] font-bold text-gray-600 uppercase tracking-widest mb-4">Solutions</div>
            <ul className="space-y-2.5">
              {solutions.map(({ icon: Icon, label, href }) => (
                <li key={label}>
                  <a href={href} className="flex items-center gap-2 text-[13px] text-gray-500 hover:text-white transition-colors font-normal">
                    <Icon size={11} className="text-gray-600" />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <div className="text-[11px] font-bold text-gray-600 uppercase tracking-widest mb-4">Company</div>
            <ul className="space-y-2.5">
              {company.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className="text-[13px] text-gray-500 hover:text-white transition-colors font-normal">{label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <div className="text-[11px] font-bold text-gray-600 uppercase tracking-widest mb-4">Legal</div>
            <ul className="space-y-2.5">
              {legal.map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className="text-[13px] text-gray-500 hover:text-white transition-colors font-normal">{label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-7 border-t border-white/[0.06]">
          <p className="text-[12px] text-gray-600 font-normal">
            © {new Date().getFullYear()} KYR Scaling. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {[["#4ade80","HIPAA Compliant"],["#60a5fa","SOC 2 Type II"],["#a78bfa","99.9% Uptime"]].map(([c, l]) => (
              <span key={l} className="text-[11px] text-gray-600 flex items-center gap-1.5 font-normal">
                <span className="w-1.5 h-1.5 rounded-full inline-block" style={{ background: c }} />
                {l}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
