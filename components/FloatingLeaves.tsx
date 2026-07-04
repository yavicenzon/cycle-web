"use client";
import { useEffect, useState } from "react";

interface Leaf {
  id: number;
  left: string;
  duration: string;
  delay: string;
  size: string;
  opacity: number;
  rotate: number;
}

export default function FloatingLeaves() {
  const [leaves, setLeaves] = useState<Leaf[]>([]);

  useEffect(() => {
    const generated: Leaf[] = Array.from({ length: 14 }, (_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      duration: `${8 + Math.random() * 10}s`,
      delay: `${Math.random() * 12}s`,
      size: `${16 + Math.random() * 24}px`,
      opacity: 0.3 + Math.random() * 0.5,
      rotate: Math.random() * 360,
    }));
    setLeaves(generated);
  }, []);

  const leafSvgs = [
    // Leaf 1
    `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 5 C30 5 38 15 35 28 C32 38 20 38 20 38 C20 38 8 38 5 28 C2 15 10 5 20 5Z" fill="#22c55e"/><line x1="20" y1="8" x2="20" y2="36" stroke="#15803d" stroke-width="1.5"/></svg>`,
    // Leaf 2
    `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5 35 C5 35 8 10 25 5 C25 5 38 20 20 35Z" fill="#4ade80"/><line x1="5" y1="35" x2="22" y2="8" stroke="#15803d" stroke-width="1.2"/></svg>`,
    // Leaf 3
    `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="20" cy="20" rx="14" ry="9" fill="#86efac" transform="rotate(-30 20 20)"/><line x1="8" y1="26" x2="32" y2="14" stroke="#15803d" stroke-width="1"/></svg>`,
  ];

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {leaves.map((leaf) => (
        <div
          key={leaf.id}
          className="absolute top-0"
          style={{
            left: leaf.left,
            animationName: "leafFall",
            animationDuration: leaf.duration,
            animationDelay: leaf.delay,
            animationTimingFunction: "linear",
            animationIterationCount: "infinite",
            opacity: leaf.opacity,
          }}
        >
          <div
            dangerouslySetInnerHTML={{
              __html: leafSvgs[leaf.id % leafSvgs.length],
            }}
            style={{
              width: leaf.size,
              height: leaf.size,
              transform: `rotate(${leaf.rotate}deg)`,
            }}
          />
        </div>
      ))}
    </div>
  );
}
