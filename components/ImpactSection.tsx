"use client";
import { useEffect, useRef, useState } from "react";

const impacts = [
  {
    icon: (
      <svg viewBox="0 0 48 48" className="w-12 h-12" fill="none">
        <circle cx="24" cy="24" r="16" fill="#4ade80" fillOpacity=".15" stroke="#4ade80" strokeWidth="2"/>
        <path d="M24 8v32M8 24h32" stroke="#4ade80" strokeWidth="2" strokeLinecap="round"/>
        <path d="M16 16l16 16M32 16L16 32" stroke="#4ade80" strokeWidth="1.5" strokeLinecap="round" opacity="0.5"/>
      </svg>
    ),
    title: "Kurangi Polusi",
    description: "Setiap kg barang daur ulang mengurangi emisi CO₂ hingga 2-3 kg di atmosfer.",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" className="w-12 h-12" fill="none">
        <path d="M24 8 C20 8 14 12 14 20 C14 26 18 30 24 36 C30 30 34 26 34 20 C34 12 28 8 24 8Z" fill="#4ade80" fillOpacity=".15" stroke="#4ade80" strokeWidth="2"/>
        <circle cx="24" cy="20" r="3" fill="#4ade80"/>
        <path d="M14 36 C14 36 14 40 24 42 C34 40 34 36 34 36" stroke="#4ade80" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
    title: "Hemat Energi",
    description: "Daur ulang menghemat 70% energi dibanding produksi dari bahan mentah baru.",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" className="w-12 h-12" fill="none">
        <path d="M12 28 C12 32 16 36 24 36 C32 36 36 32 36 28 C36 24 32 20 24 20 C16 20 12 24 12 28Z" fill="#4ade80" fillOpacity=".15"/>
        <path d="M16 28 Q20 24 24 28 Q28 32 32 28" stroke="#4ade80" strokeWidth="2" strokeLinecap="round"/>
        <path d="M24 12 L20 20 M24 12 L28 20 M24 12 V8" stroke="#4ade80" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="20" cy="22" r="1.5" fill="#4ade80"/>
        <circle cx="28" cy="22" r="1.5" fill="#4ade80"/>
      </svg>
    ),
    title: "Lindungi Satwa",
    description: "Sampah berkurang = habitat aman untuk flora dan fauna di alam liar.",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" className="w-12 h-12" fill="none">
        <circle cx="24" cy="18" r="6" fill="#4ade80" fillOpacity=".15" stroke="#4ade80" strokeWidth="2"/>
        <path d="M14 40 C14 32 18 26 24 26 C30 26 34 32 34 40" stroke="#4ade80" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="18" cy="34" r="2" fill="#4ade80"/>
        <circle cx="30" cy="34" r="2" fill="#4ade80"/>
      </svg>
    ),
    title: "Pemberdayaan",
    description: "Menciptakan lapangan kerja dan memberdayakan komunitas lokal dalam ekonomi hijau.",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" className="w-12 h-12" fill="none">
        <rect x="8" y="16" width="32" height="24" rx="3" fill="#4ade80" fillOpacity=".15" stroke="#4ade80" strokeWidth="2"/>
        <path d="M8 24h32M16 16v24M32 16v24" stroke="#4ade80" strokeWidth="1.5" opacity="0.5"/>
        <circle cx="24" cy="8" r="3" fill="#4ade80"/>
      </svg>
    ),
    title: "Masa Depan Cerah",
    description: "Investasi untuk generasi mendatang agar bisa hidup di bumi yang lebih bersih.",
  },
  {
    icon: (
      <svg viewBox="0 0 48 48" className="w-12 h-12" fill="none">
        <path d="M24 10 L28 22 L40 24 L28 26 L24 38 L20 26 L8 24 L20 22 Z" fill="#4ade80" fillOpacity=".15" stroke="#4ade80" strokeWidth="2"/>
        <circle cx="24" cy="24" r="4" fill="#4ade80"/>
      </svg>
    ),
    title: "Air Lebih Bersih",
    description: "Daur ulang mencegah racun masuk ke tanah dan sumber air, lindungi ekosistem air.",
  },
];

function ImpactCard({ impact, index }: { impact: typeof impacts[0]; index: number }) {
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
      className={`transition-all duration-700 ${
        visible ? "opacity-100 scale-100" : "opacity-0 scale-90"
      }`}
      style={{ transitionDelay: `${index * 80}ms` }}
    >
      <div className="glass-dark rounded-2xl p-6 border border-green-500/20 hover:border-green-400/40 hover:scale-105 transition-all duration-300 h-full group">
        <div className="mb-4 group-hover:animate-bounce-slow">{impact.icon}</div>
        <h3 className="text-white font-bold text-lg mb-2">{impact.title}</h3>
        <p className="text-green-200/60 text-sm leading-relaxed">{impact.description}</p>
      </div>
    </div>
  );
}

export default function ImpactSection() {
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
    <section id="impact" className="relative py-24 bg-gradient-to-b from-forest-900 via-forest-800 to-forest-900 overflow-hidden">
      {/* Decoration circles */}
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div className="absolute top-20 right-10 w-72 h-72 bg-green-500/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-700 ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-block bg-green-500/15 border border-green-500/25 text-green-400 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            🌍 Dampak Nyata
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Kenapa{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400">
              Daur Ulang
            </span>{" "}
            Penting?
          </h2>
          <p className="text-green-200/60 max-w-2xl mx-auto text-lg">
            Setiap tindakan kecil menciptakan perubahan besar untuk planet kita.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {impacts.map((impact, i) => (
            <ImpactCard key={i} impact={impact} index={i} />
          ))}
        </div>

        {/* Call-out box */}
        <div className="mt-16 max-w-3xl mx-auto">
          <div className="glass rounded-3xl p-8 border border-green-500/30 bg-gradient-to-br from-green-600/10 to-emerald-600/5 text-center">
            <div className="text-5xl mb-4 animate-bounce-slow">🌱</div>
            <h3 className="text-white font-bold text-2xl mb-3">
              Bersama Kita Lebih Kuat
            </h3>
            <p className="text-green-200/70 leading-relaxed">
              Dengan partisipasi kamu, kita telah menyelamatkan <span className="text-green-400 font-bold">lebih dari 5 ton</span> sampah dari TPA dan mengubahnya menjadi sumber daya berguna. Mari terus berkontribusi!
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
