"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LogoCarousel from "@/components/LogoCarousel";
import MetricsBar from "@/components/MetricsBar";
import FAQAccordion from "@/components/FAQAccordion";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white overflow-x-hidden">
      <Navbar />
      {/* Hero + Carousel share one seamless gradient zone — no dividers */}
      <Hero />
      <LogoCarousel />
      {/* White content sections below */}
      <MetricsBar />
      <FAQAccordion />
      <CTASection />
      <Footer />
    </main>
  );
}
