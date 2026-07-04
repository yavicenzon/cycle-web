"use client";
import { useEffect, useRef, useState } from "react";

const steps = [
  {
    number: "01",
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
        <rect x="8" y="16" width="32" height="24" rx="3" fill="#4ade80" fillOpacity=".2" stroke="#4ade80" strokeWidth="2"/>
        <path d="M16 16V12a8 8 0 1116 0v4" stroke="#4ade80" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="24" cy="28" r="3" fill="#4ade80"/>
        <path d="M24 31v4" stroke="#4ade80" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: "Kumpulkan Barang",
    desc: "Kumpulkan barang-barang tidak terpakai di rumahmu — botol plastik, kardus, kertas, logam bekas, atau elektronik rusak.",
    color: "from-green-500/20 to-emerald-600/10",
    border: "border-green-500/30",
  },
  {
    number: "02",
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
        <path d="M8 24C8 15.163 15.163 8 24 8s16 7.163 16 16-7.163 16-16 16S8 32.837 8 24Z" fill="#4ade80" fillOpacity=".1" stroke="#4ade80" strokeWidth="2"/>
        <path d="M16 24l5 5 11-11" stroke="#4ade80" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Hubungi Kami",
    desc: "Kirim pesan WhatsApp dengan foto dan deskripsi barang. Tim kami siap menjawab dalam hitungan menit.",
    color: "from-teal-500/20 to-green-600/10",
    border: "border-teal-500/30",
  },
  {
    number: "03",
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
        <rect x="8" y="8" width="14" height="14" rx="2" fill="#4ade80" fillOpacity=".2" stroke="#4ade80" strokeWidth="2"/>
        <rect x="26" y="8" width="14" height="14" rx="2" fill="#4ade80" fillOpacity=".2" stroke="#4ade80" strokeWidth="2"/>
        <rect x="8" y="26" width="14" height="14" rx="2" fill="#4ade80" fillOpacity=".2" stroke="#4ade80" strokeWidth="2"/>
        <path d="M26 33h14M33 26v14" stroke="#4ade80" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: "Atur Pengambilan",
    desc: "Kami jadwalkan pengambilan di lokasi kamu atau kamu bisa langsung antar ke titik drop-off terdekat.",
    color: "from-emerald-500/20 to-teal-600/10",
    border: "border-emerald-500/30",
  },
  {
    number: "04",
    icon: (
      <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none">
        <path d="M24 8C15.163 8 8 15.163 8 24s7.163 16 16 16 16-7.163 16-16" stroke="#4ade80" strokeWidth="2" strokeLinecap="round"/>
        <path d="M32 8l4 4-4 4" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M36 12H26" stroke="#4ade80" strokeWidth="2" strokeLinecap="round"/>
        <path d="M19 24l3 3 7-7" stroke="#4ade80" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Diolah & Didaur Ulang",
    desc: "Barang kamu diolah kembali menjadi produk baru. Kamu turut mengurangi limbah dan menyelamatkan bumi!",
    color: "from-green-600/20 to-emerald-500/10",
    border: "border-green-600/30",
  },
];

function StepCard({ step, index }: { step: typeof steps[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`relative transition-all duration-700 ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-12"
      }`}
      style={{ transitionDelay: `${index * 150}ms` }}
    >
      <div
        className={`glass-dark rounded-3xl p-7 border ${step.border} bg-gradient-to-br ${step.color} hover:scale-105 hover:shadow-xl hover:shadow-green-900/40 transition-all duration-400 group h-full`}
      >
        {/* Number badge */}
        <div className="absolute -top-3 -right-3 w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-black text-sm shadow-lg shadow-green-500/40 group-hover:scale-110 transition-transform duration-300">
          {step.number}
        </div>

        <div className="mb-4 group-hover:scale-110 transition-transform duration-300">
          {step.icon}
        </div>
        <h3 className="text-white font-bold text-xl mb-3">{step.title}</h3>
        <p className="text-green-200/60 leading-relaxed text-sm">{step.desc}</p>
      </div>
    </div>
  );
}

export default function HowItWorks() {
  const titleRef = useRef<HTMLDivElement>(null);
  const [titleVisible, setTitleVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setTitleVisible(true);
      },
      { threshold: 0.3 }
    );
    if (titleRef.current) observer.observe(titleRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="how" className="relative py-24 bg-gradient-to-b from-forest-950 to-forest-900 overflow-hidden">
      {/* Deco */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-green-500/20 to-transparent" />
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-700 ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-block bg-green-500/15 border border-green-500/25 text-green-400 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            📋 Prosedur Mudah
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Cara Kerjanya{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-teal-400">
              Simpel
            </span>
          </h2>
          <p className="text-green-200/60 max-w-xl mx-auto text-lg">
            Empat langkah mudah untuk berkontribusi nyata terhadap lingkungan kita.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <StepCard key={i} step={step} index={i} />
          ))}
        </div>

        {/* Arrow connectors for desktop */}
        <div className="hidden lg:flex justify-between items-center max-w-4xl mx-auto mt-6 px-20">
          {[0, 1, 2].map((i) => (
            <svg key={i} className="w-12 h-5 text-green-500/40" viewBox="0 0 48 20" fill="none">
              <path d="M0 10 C12 4, 24 16, 36 10 L44 10" stroke="currentColor" strokeWidth="2" strokeDasharray="4 3"/>
              <path d="M40 6l6 4-6 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          ))}
        </div>
      </div>
    </section>
  );
}
