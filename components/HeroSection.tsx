"use client";
import { useEffect, useRef } from "react";

export default function HeroSection() {
  const recycleIconRef = useRef<HTMLDivElement>(null);
  const WHATSAPP_NUMBER = "628XXXXXXXXXX"; // Ganti dengan nomor WhatsApp kamu

  useEffect(() => {
    const el = recycleIconRef.current;
    if (!el) return;
    let frame: number;
    let angle = 0;
    const animate = () => {
      angle += 0.4;
      el.style.transform = `rotate(${angle}deg)`;
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, []);

  const openWhatsApp = () => {
    window.open(`https://wa.me/${WHATSAPP_NUMBER}`, "_blank");
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-forest-950 via-forest-900 to-forest-800"
    >
      {/* Animated background circles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-green-600/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-green-700/5 rounded-full blur-3xl" />
      </div>

      {/* SVG tree/nature background deco */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none opacity-20">
        <svg viewBox="0 0 1440 320" className="w-full" preserveAspectRatio="none">
          <path fill="#052e16" d="M0,160L48,176C96,192,192,224,288,234.7C384,245,480,235,576,202.7C672,171,768,117,864,117.3C960,117,1056,171,1152,186.7C1248,203,1344,181,1392,170.7L1440,160L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"/>
        </svg>
      </div>

      {/* Floating orbs */}
      {[
        { size: "w-4 h-4", pos: "top-24 left-16", delay: "0s" },
        { size: "w-3 h-3", pos: "top-40 right-24", delay: "1s" },
        { size: "w-5 h-5", pos: "bottom-40 left-32", delay: "2s" },
        { size: "w-2 h-2", pos: "top-60 left-1/3", delay: "0.5s" },
        { size: "w-4 h-4", pos: "bottom-60 right-1/3", delay: "1.5s" },
      ].map((orb, i) => (
        <div
          key={i}
          className={`absolute ${orb.size} ${orb.pos} bg-green-400 rounded-full opacity-60 animate-float`}
          style={{ animationDelay: orb.delay }}
        />
      ))}

      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-green-500/20 border border-green-500/30 rounded-full px-5 py-2 mb-8 animate-float">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
          <span className="text-green-300 text-sm font-medium">🌿 Bersama Jaga Bumi</span>
        </div>

        {/* Heading */}
        <h1 className="text-5xl md:text-7xl font-black text-white leading-tight mb-6 text-shadow-lg">
          Ubah{" "}
          <span className="relative inline-block">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 via-emerald-300 to-teal-400">
              Sampahmu
            </span>
            <svg
              className="absolute -bottom-2 left-0 w-full"
              viewBox="0 0 300 12"
              fill="none"
            >
              <path
                d="M2 10 C50 2, 100 2, 150 6 C200 10, 250 4, 298 8"
                stroke="url(#underlineGrad)"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="underlineGrad" x1="0" y1="0" x2="300" y2="0">
                  <stop offset="0%" stopColor="#4ade80" />
                  <stop offset="100%" stopColor="#2dd4bf" />
                </linearGradient>
              </defs>
            </svg>
          </span>{" "}
          Jadi
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-green-300">
            Harta Bumi 🌱
          </span>
        </h1>

        <p className="text-green-100/70 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
          Setor barang bekas tidak terpakai — botol, kardus, elektronik, logam — dan kami
          daur ulang menjadi sesuatu yang bermanfaat. Bersama kita lindungi bumi untuk
          generasi mendatang.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button
            onClick={openWhatsApp}
            className="group relative flex items-center gap-3 bg-green-500 hover:bg-green-400 text-white font-bold text-lg px-8 py-4 rounded-full shadow-2xl shadow-green-500/40 hover:shadow-green-400/60 transition-all duration-300 hover:scale-105 animate-pulse-green"
          >
            <svg className="w-6 h-6 flex-shrink-0" viewBox="0 0 24 24" fill="currentColor">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
            <span>Hubungi via WhatsApp</span>
            <div className="absolute inset-0 rounded-full bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>

          <a
            href="#how"
            className="flex items-center gap-2 text-green-300 hover:text-white border border-green-500/40 hover:border-green-400 px-8 py-4 rounded-full font-semibold text-lg transition-all duration-300 hover:scale-105 hover:bg-green-500/10"
          >
            <span>Cara Kerja</span>
            <svg className="w-5 h-5 animate-bounce" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </a>
        </div>

        {/* Floating recycle icon */}
        <div className="flex justify-center">
          <div
            ref={recycleIconRef}
            className="w-20 h-20 md:w-28 md:h-28 opacity-30"
            style={{ willChange: "transform" }}
          >
            <svg viewBox="0 0 100 100" fill="none" className="w-full h-full">
              <path
                d="M50 10 L62 32 L74 10 L50 10Z"
                fill="#4ade80"
                stroke="#22c55e"
                strokeWidth="2"
              />
              <path
                d="M50 90 L38 68 L26 90 L50 90Z"
                fill="#4ade80"
                stroke="#22c55e"
                strokeWidth="2"
              />
              <path
                d="M10 70 L32 70 L21 50 L10 70Z"
                fill="#4ade80"
                stroke="#22c55e"
                strokeWidth="2"
              />
              <path
                d="M50 10 C60 25, 70 40, 74 50"
                stroke="#22c55e"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M74 50 C70 65, 62 78, 50 90"
                stroke="#22c55e"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M50 90 C38 80, 25 75, 10 70"
                stroke="#22c55e"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M10 70 C10 55, 20 35, 30 22"
                stroke="#22c55e"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
              <path
                d="M30 22 C38 14, 44 11, 50 10"
                stroke="#22c55e"
                strokeWidth="4"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-6 mt-12 max-w-lg mx-auto">
          {[
            { value: "5T+", label: "Ton Daur Ulang" },
            { value: "1200+", label: "Setoran Berhasil" },
            { value: "30%", label: "Kurangi Emisi" },
          ].map((stat, i) => (
            <div
              key={i}
              className="glass rounded-2xl p-4 text-center hover:scale-105 transition-transform duration-300"
            >
              <p className="text-green-400 font-black text-2xl md:text-3xl">{stat.value}</p>
              <p className="text-green-200/60 text-xs mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none" className="w-full h-20">
          <path
            d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z"
            fill="#052e16"
            fillOpacity="0.5"
          />
        </svg>
      </div>
    </section>
  );
}
