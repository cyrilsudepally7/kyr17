"use client";

import { useEffect, useRef, useState } from "react";

const metrics = [
  {
    target: 67,
    suffix: "%",
    label: "Calls Go Unanswered",
    description: "The average practice misses 2 out of 3 after-hours calls — each a potential $15K+ case.",
    solution: "AI Receptionist",
    color: "#2563EB",
    bg: "rgba(37,99,235,0.06)",
    border: "rgba(37,99,235,0.14)",
  },
  {
    target: 60,
    suffix: "%",
    label: "Leads Ghost After First Call",
    description: "Without automated nurture, interested patients book with whoever follows up first.",
    solution: "Follow-Up Engine",
    color: "#1e3a8a",
    bg: "rgba(30,58,138,0.06)",
    border: "rgba(30,58,138,0.14)",
  },
  {
    target: 84,
    suffix: "%",
    label: "Trust Online Reviews",
    description: "Patients choose their dentist based on Google reviews — your reputation is your top sales tool.",
    solution: "Reputation Engine",
    color: "#EA580C",
    bg: "rgba(234,88,12,0.06)",
    border: "rgba(234,88,12,0.14)",
  },
  {
    target: 58,
    suffix: "%",
    label: "Search Through AI Now",
    description: "A growing majority find dentists through ChatGPT and Perplexity instead of scrolling Google.",
    solution: "GEO & SEO",
    color: "#7C3AED",
    bg: "rgba(124,58,237,0.06)",
    border: "rgba(124,58,237,0.14)",
  },
];

function useCountUp(target: number, duration = 1600, start = false) {
  const [count, setCount] = useState(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;

    const tick = (now: number) => {
      if (!startTime) startTime = now;
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(tick);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); };
  }, [start, target, duration]);

  return count;
}

function StatCard({ metric, index }: { metric: typeof metrics[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [animated, setAnimated] = useState(false);
  const count = useCountUp(metric.target, 1400 + index * 100, visible && !animated);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated) {
          // Stagger card entrance
          setTimeout(() => {
            setVisible(true);
            // Mark as done after animation completes so it stays at target
            setTimeout(() => setAnimated(true), 1600 + index * 100 + 200);
          }, index * 100);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [index, animated]);

  const displayNumber = animated ? metric.target : count;

  return (
    <div
      ref={cardRef}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: `opacity 0.55s ease ${index * 0.1}s, transform 0.55s ease ${index * 0.1}s`,
        background: "#ffffff",
        border: "1px solid rgba(0,0,0,0.07)",
        borderRadius: 12,
        padding: "32px 28px",
        boxShadow: "0 2px 16px rgba(0,0,0,0.04)",
        display: "flex",
        flexDirection: "column" as const,
      }}
    >
      {/* Top accent bar — gradient */}
      <div style={{
        width: 32,
        height: 3,
        borderRadius: 2,
        background: "linear-gradient(90deg, #2563EB, #06B6D4)",
        marginBottom: 20,
      }}/>

      {/* Animated number */}
      <div style={{
        fontSize: "clamp(48px, 5vw, 64px)",
        fontWeight: 700,
        background: "linear-gradient(120deg, #2563EB 20%, #06B6D4 90%)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
        letterSpacing: "-0.04em",
        lineHeight: 1,
        marginBottom: 14,
        fontFamily: "Inter, sans-serif",
        fontVariantNumeric: "tabular-nums",
      }}>
        {displayNumber}{metric.suffix}
      </div>

      {/* Label */}
      <div style={{
        fontSize: 15,
        fontWeight: 700,
        color: "#111827",
        lineHeight: 1.35,
        marginBottom: 10,
        fontFamily: "Inter, sans-serif",
      }}>
        {metric.label}
      </div>

      {/* Description */}
      <div style={{
        fontSize: 13,
        color: "#6b7280",
        lineHeight: 1.7,
        fontFamily: "Inter, sans-serif",
        fontWeight: 400,
        flexGrow: 1,
        marginBottom: 20,
      }}>
        {metric.description}
      </div>

      {/* Solution tag */}
      <div style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        padding: "4px 10px",
        borderRadius: 5,
        background: metric.bg,
        border: `1px solid ${metric.border}`,
        width: "fit-content",
      }}>
        <div style={{ width: 5, height: 5, borderRadius: "50%", background: metric.color }}/>
        <span style={{
          fontSize: 11,
          fontWeight: 600,
          color: metric.color,
          letterSpacing: "0.03em",
          fontFamily: "Inter, sans-serif",
        }}>
          Solution: {metric.solution}
        </span>
      </div>
    </div>
  );
}

export default function MetricsBar() {
  const headingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = headingRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.opacity = "1";
          el.style.transform = "translateY(0)";
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="metrics" style={{ background: "#ffffff", padding: "72px 0 88px" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 40px" }}>
        {/* Heading */}
        <div
          ref={headingRef}
          style={{
            textAlign: "center",
            marginBottom: 56,
            opacity: 0,
            transform: "translateY(16px)",
            transition: "opacity 0.5s ease, transform 0.5s ease",
          }}
        >
          {/* Pill with lines */}
          <div style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            maxWidth: 480,
            margin: "0 auto 24px",
          }}>
            <div style={{ flex: 1, height: 1, background: "rgba(0,0,0,0.12)" }}/>
            <div style={{
              padding: "6px 16px",
              fontSize: 10.5,
              fontWeight: 600,
              letterSpacing: "0.18em",
              color: "#6b7280",
              textTransform: "uppercase" as const,
              whiteSpace: "nowrap" as const,
              background: "rgba(255,255,255,0.8)",
              border: "1px solid rgba(0,0,0,0.1)",
              borderRadius: 999,
              fontFamily: "Inter, sans-serif",
            }}>
              The Problem
            </div>
            <div style={{ flex: 1, height: 1, background: "rgba(0,0,0,0.12)" }}/>
          </div>

          <h2 style={{
            fontSize: "clamp(30px, 4vw, 46px)",
            fontWeight: 800,
            color: "#111827",
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
            marginBottom: 14,
            fontFamily: "Inter, sans-serif",
          }}>
            Your practice is leaking patients
            <br />
            <span style={{
              background: "linear-gradient(120deg,#2563EB 20%,#06B6D4 90%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}>
              every single day
            </span>
          </h2>
          <p style={{ fontSize: 15, color: "#9ca3af", fontFamily: "Inter, sans-serif", fontWeight: 400 }}>
            Four silent revenue killers that KYR Scaling was built to fix.
          </p>
        </div>

        {/* Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }} className="metrics-grid">
          {metrics.map((m, i) => (
            <StatCard key={m.label} metric={m} index={i} />
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 1024px) { .metrics-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 640px)  { .metrics-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
