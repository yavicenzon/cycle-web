"use client";
import { useEffect, useRef, useState, useMemo } from "react";

// ============================================================
//  GANTI NOMOR WHATSAPP DI BAWAH INI
//  Format: kode negara + nomor (tanpa + atau 0 di depan)
//  Contoh Indonesia: 6281234567890
// ============================================================
const WHATSAPP_NUMBER = "628XXXXXXXXXX";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Halo! Saya ingin menyetorkan barang bekas untuk didaur ulang. Boleh saya tahu prosedur selanjutnya?"
);

export default function CTASection() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [pulse, setPulse] = useState(false);
  const [mounted, setMounted] = useState(false);

  // Generate stable particle positions only on client
  const particles = useMemo(() =>
    Array.from({ length: 12 }, (_, i) => ({
      top: `${(((i * 17 + 7) * 83) % 100).toFixed(2)}%`,
      left: `${(((i * 31 + 13) * 67) % 100).toFixed(2)}%`,
      duration: `${4 + i * 0.5}s`,
      delay: `${i * 0.3}s`,
    })),
  []);

  useEffect(() => {
    setMounted(true);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const t = setInterval(() => setPulse((p) => !p), 2000);
    return () => clearInterval(t);
  }, []);

  const openWhatsApp = () => {
    window.open(
      `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`,
      "_blank"
    );
  };

  return (
    <section
      id="cta"
      className="relative py-28 overflow-hidden bg-gradient-to-b from-forest-950 via-forest-900 to-forest-950"
    >
      {/* Animated BG */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 bottom-0 bg-[radial-gradient(ellipse_at_center,rgba(34,197,94,0.1)_0%,transparent_70%)]" />
        {mounted && particles.map((p, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-green-400 rounded-full opacity-40"
            style={{
              top: p.top,
              left: p.left,
              animation: `float ${p.duration} ease-in-out ${p.delay} infinite`,
            }}
          />
        ))}
      </div>

      <div
        ref={ref}
        className={`relative z-10 max-w-3xl mx-auto px-6 text-center transition-all duration-1000 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"
        }`}
      >
        {/* Icon */}
        <div className="flex justify-center mb-8">
          <div
            className={`w-24 h-24 rounded-full flex items-center justify-center transition-all duration-700 ${
              pulse
                ? "bg-green-500/30 shadow-[0_0_40px_rgba(34,197,94,0.5)]"
                : "bg-green-500/15 shadow-[0_0_20px_rgba(34,197,94,0.2)]"
            }`}
          >
            <svg viewBox="0 0 48 48" className="w-12 h-12" fill="none">
              <path
                d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347"
                fill="#22c55e"
              />
              <path
                d="M24 4C12.95 4 4 12.95 4 24c0 3.72 1.01 7.2 2.77 10.19L4 44l10.11-2.66A19.94 19.94 0 0024 44c11.05 0 20-8.95 20-20S35.05 4 24 4z"
                stroke="#22c55e"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        <span className="inline-block bg-green-500/15 border border-green-500/25 text-green-400 text-sm font-semibold px-4 py-1.5 rounded-full mb-6">
          💬 Hubungi Kami
        </span>

        <h2 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">
          Siap Daur Ulang?{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300">
            Ayo Mulai!
          </span>
        </h2>

        <p className="text-green-200/70 text-lg mb-10 leading-relaxed max-w-xl mx-auto">
          Hubungi kami lewat WhatsApp sekarang. Proses mudah, cepat, dan kamu langsung bisa
          berkontribusi nyata untuk lingkungan yang lebih baik.
        </p>

        {/* Main CTA Button */}
        <div className="flex flex-col items-center gap-4">
          <button
            onClick={openWhatsApp}
            className="group relative inline-flex items-center gap-4 bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-400 hover:to-emerald-400 text-white font-bold text-xl px-10 py-5 rounded-full shadow-2xl shadow-green-500/40 hover:shadow-green-400/60 transition-all duration-300 hover:scale-105 overflow-hidden"
          >
            {/* Shimmer effect */}
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />

            <svg className="w-8 h-8 flex-shrink-0 relative z-10" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            <span className="relative z-10">Chat WhatsApp Sekarang</span>
          </button>

          <p className="text-green-300/40 text-sm">
            Respon cepat · Gratis konsultasi · Ramah lingkungan
          </p>
        </div>

        {/* Trust indicators */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-14">
          {[
            { icon: "⚡", text: "Respon Cepat" },
            { icon: "🔒", text: "Terpercaya" },
            { icon: "🌿", text: "Eco Friendly" },
            { icon: "💚", text: "Gratis Konsultasi" },
          ].map((item) => (
            <div key={item.text} className="flex items-center gap-2 text-green-300/60 text-sm">
              <span>{item.icon}</span>
              <span>{item.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
