"use client";
import { useEffect, useRef, useState } from "react";

const materials = [
  {
    emoji: "🍶",
    name: "Plastik",
    items: ["Botol minuman", "Kantong plastik", "Kemasan produk", "Mainan plastik"],
    color: "from-blue-500/20 to-cyan-600/10",
    border: "border-blue-500/30",
    badge: "bg-blue-500/20 text-blue-300",
  },
  {
    emoji: "📦",
    name: "Kertas & Kardus",
    items: ["Kardus bekas", "Koran lama", "Majalah", "Buku usang"],
    color: "from-amber-500/20 to-yellow-600/10",
    border: "border-amber-500/30",
    badge: "bg-amber-500/20 text-amber-300",
  },
  {
    emoji: "🔩",
    name: "Logam",
    items: ["Kaleng aluminium", "Besi tua", "Tembaga", "Seng bekas"],
    color: "from-gray-500/20 to-slate-600/10",
    border: "border-gray-500/30",
    badge: "bg-gray-500/20 text-gray-300",
  },
  {
    emoji: "💻",
    name: "Elektronik",
    items: ["HP rusak", "Laptop tua", "Kabel bekas", "Baterai"],
    color: "from-purple-500/20 to-violet-600/10",
    border: "border-purple-500/30",
    badge: "bg-purple-500/20 text-purple-300",
  },
  {
    emoji: "🪵",
    name: "Kayu & Furnitur",
    items: ["Kayu bekas", "Furnitur rusak", "Palet kayu", "Ranting pohon"],
    color: "from-orange-500/20 to-red-600/10",
    border: "border-orange-500/30",
    badge: "bg-orange-500/20 text-orange-300",
  },
  {
    emoji: "🫙",
    name: "Kaca",
    items: ["Botol kaca", "Toples bekas", "Cermin pecah", "Kaca jendela"],
    color: "from-teal-500/20 to-green-600/10",
    border: "border-teal-500/30",
    badge: "bg-teal-500/20 text-teal-300",
  },
];

function MaterialCard({ material, index }: { material: typeof materials[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [hovered, setHovered] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-600 ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className={`glass-dark rounded-3xl p-6 border ${material.border} bg-gradient-to-br ${material.color} transition-all duration-300 h-full ${
          hovered ? "scale-105 shadow-xl shadow-green-900/40" : ""
        }`}
      >
        <div className={`text-4xl mb-3 transition-transform duration-300 ${hovered ? "scale-125" : ""}`}>
          {material.emoji}
        </div>
        <span className={`text-xs font-bold px-3 py-1 rounded-full ${material.badge} mb-3 inline-block`}>
          {material.name}
        </span>
        <ul className="space-y-1.5 mt-2">
          {material.items.map((item) => (
            <li key={item} className="flex items-center gap-2 text-green-200/70 text-sm">
              <span className="w-1.5 h-1.5 bg-green-400 rounded-full flex-shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function MaterialsSection() {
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
    <section id="materials" className="relative py-24 bg-gradient-to-b from-forest-900 to-forest-950 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-0 w-64 h-64 bg-green-700/10 rounded-full blur-3xl" />
        <div className="absolute top-1/4 right-0 w-72 h-72 bg-emerald-700/10 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div
          ref={titleRef}
          className={`text-center mb-16 transition-all duration-700 ${
            titleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="inline-block bg-green-500/15 border border-green-500/25 text-green-400 text-sm font-semibold px-4 py-1.5 rounded-full mb-4">
            ♻️ Kami Terima
          </span>
          <h2 className="text-4xl md:text-5xl font-black text-white mb-4">
            Material Yang{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-teal-400">
              Kami Kelola
            </span>
          </h2>
          <p className="text-green-200/60 max-w-xl mx-auto text-lg">
            Kami menerima berbagai jenis material bekas untuk didaur ulang menjadi produk berguna.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {materials.map((material, i) => (
            <MaterialCard key={i} material={material} index={i} />
          ))}
        </div>

        {/* Note */}
        <div className="text-center mt-10">
          <p className="text-green-300/50 text-sm">
            Ada barang lain yang tidak ada di daftar?{" "}
            <span className="text-green-400 underline underline-offset-2 cursor-pointer hover:text-green-300">
              Tanyakan langsung ke kami!
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}
