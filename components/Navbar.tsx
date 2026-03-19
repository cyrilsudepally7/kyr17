"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Demo",    href: "/demo" },
  { label: "Pricing", href: "/pricing" },
  { label: "FAQ",     href: "/faq" },
];

// KyrLogo — uses the actual logo PNG file
function KyrLogo({ size = 28 }: { size?: number; color?: string }) {
  return (
    <img
      src="/logo-k-transparent.png"
      alt="KYR"
      width={size}
      height={size}
      style={{ objectFit: "contain", display: "block" }}
    />
  );
}

export { KyrLogo };

export default function Navbar() {
  const [scrolled, setScrolled]        = useState(false);
  const [mobileOpen, setMobileOpen]    = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Floating navbar — Kinso style */}
      <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-4">
        <motion.nav
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="w-full max-w-5xl"
        >
          <div
            className={`flex items-center justify-between px-5 h-[56px] transition-all duration-300 ${
              scrolled
                ? "bg-white/95 shadow-[0_2px_20px_rgba(0,0,0,0.10)] backdrop-blur-md"
                : "bg-white/85 shadow-[0_1px_12px_rgba(0,0,0,0.07)] backdrop-blur-sm"
            }`}
            style={{
              borderRadius: 14,
              border: "1px solid rgba(0,0,0,0.07)",
            }}
          >
            {/* Logo */}
            <a href="/" className="flex items-center gap-2.5 shrink-0">
              <KyrLogo size={22} color="#111827" />
              <span className="text-[14.5px] font-bold tracking-tight text-gray-900">
                KYR Scaling
              </span>
            </a>

            {/* Centre links */}
            <div className="hidden md:flex items-center gap-0.5 absolute left-1/2 -translate-x-1/2">
              <a href="/solutions"
                className="px-3.5 py-2 text-[13.5px] font-medium text-gray-600 hover:text-gray-900 hover:bg-black/[0.04] rounded-lg transition-all duration-150">
                Solutions
              </a>

              {navLinks.map((link) => (
                <a key={link.label} href={link.href}
                  className="px-3.5 py-2 text-[13.5px] font-medium text-gray-600 hover:text-gray-900 hover:bg-black/[0.04] rounded-lg transition-all duration-150">
                  {link.label}
                </a>
              ))}
            </div>

            {/* Right — Contact Sales only */}
            <div className="hidden md:flex items-center gap-2 shrink-0">
              <a href="/contact"
                className="flex items-center gap-1.5 px-4 py-2 text-[13.5px] font-semibold text-white bg-gray-900 hover:bg-gray-800 transition-colors"
                style={{ borderRadius: 10 }}>
                Contact Sales
                <span className="text-gray-400 text-[13px]">›</span>
              </a>
            </div>

            <button className="md:hidden p-1.5 rounded-lg hover:bg-black/[0.05] transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </motion.nav>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
            className="fixed top-[76px] left-4 right-4 z-40 bg-white rounded-2xl shadow-xl border border-gray-100 p-4 md:hidden"
          >
            <div className="space-y-1">
              <a href="/solutions" onClick={() => setMobileOpen(false)}
                className="block px-3 py-2.5 text-[14px] font-medium text-gray-700 hover:bg-gray-50 rounded-xl transition-colors">
                Solutions
              </a>
              <div className="border-t border-gray-100 my-2" />
              {navLinks.map((link) => (
                <a key={link.label} href={link.href} onClick={() => setMobileOpen(false)}
                  className="block px-3 py-2.5 text-[14px] font-medium text-gray-700 hover:bg-gray-50 rounded-xl transition-colors">
                  {link.label}
                </a>
              ))}
              <div className="pt-2">
                <a href="/contact" onClick={() => setMobileOpen(false)}
                  className="flex justify-center py-2.5 rounded-xl text-[14px] font-semibold text-white bg-gray-900">
                  Get Started
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
