"use client";

import Image from "next/image";

const logos = [
  { file: "/logos/dentrix-transparent.png",        name: "Dentrix" },
  { file: "/logos/eaglesoft-transparent.png",      name: "Eaglesoft" },
  { file: "/logos/curve-transparent.png",          name: "Curve Dental" },
  { file: "/logos/opendental-transparent.png",     name: "Open Dental" },
  { file: "/logos/eclinicalworks-transparent.png", name: "eClinicalWorks" },
  { file: "/logos/orthotrac-transparent.png",      name: "OrthoTrac" },
  { file: "/logos/cloud9-transparent.png",         name: "Cloud 9" },
  { file: "/logos/athenahealth-transparent.png",   name: "athenahealth" },
  { file: "/logos/practiceworks-transparent.png",  name: "PracticeWorks" },
  { file: "/logos/dentrix-ascend-transparent.png", name: "Dentrix Ascend" },
  { file: "/logos/denticon-transparent.png",       name: "Denticon" },
];

const DOUBLED = [...logos, ...logos];

export default function LogoCarousel() {
  return (
    // Continues seamlessly from Hero's white fade — starts white, no background of its own
    <div className="overflow-hidden relative bg-white">

      <div className="relative pb-6 pt-2">
        {/* "PMS Integrations" pill with lines */}
        <div className="flex items-center gap-4 max-w-2xl mx-auto px-8 mb-10">
          <div className="flex-1 h-px bg-gray-300/60" />
          <div className="px-4 py-1.5 text-[10.5px] font-semibold tracking-[0.18em] uppercase whitespace-nowrap bg-white/80 border border-gray-300/60 rounded-full" style={{ color: "#9ca3af" }}>
            PMS Integrations
          </div>
          <div className="flex-1 h-px bg-gray-300/60" />
        </div>

        {/* Logos — bare on white, no cards */}
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
            style={{ background: "linear-gradient(to right, rgba(255,255,255,0.97), transparent)" }}/>
          <div className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
            style={{ background: "linear-gradient(to left, rgba(255,255,255,0.97), transparent)" }}/>

          <div className="flex carousel-track w-max">
            {DOUBLED.map((logo, i) => (
              <div key={i} className="mx-10 flex items-center justify-center"
                style={{ height: 44, minWidth: 110 }}>
                <Image
                  src={logo.file}
                  alt={logo.name}
                  width={120}
                  height={36}
                  className="object-contain"
                  style={{ height: 28, width: "auto", maxWidth: 110, opacity: 0.82 }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
