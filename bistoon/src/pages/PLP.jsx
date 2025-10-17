import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import SpiralCards3D from "../components/SpiralCards3D";
import { useNavigate } from "react-router-dom";
export default function PLP() {
  const topRef = useRef(null);
  const hintRef = useRef(null);
  const navigate = useNavigate();


  return (
    <main className="relative bg-ceramic min-h-screen overflow-hidden text-charcoal font-pofak">
      {/* Spiral Cards */}
      <SpiralCards3D onNavigate={(p) => navigate(`/product/${p.slug}`)} />

      {/* ---- Top Left Title ---- */}
      <div
        ref={topRef}
        className="absolute top-10 left-10 z-20 space-y-1 text-left select-none"
      >
        <h1 className="text-3xl md:text-4xl font-bold text-charcoal drop-shadow-sm">
          گالری متریال
        </h1>
        <p className="text-g700 text-sm md:text-base">
          مرور کالکشن‌های سرامیک، سنگ و متریال خاص بیستون
        </p>
      </div>

      {/* ---- Bottom Right Hint ---- */}
      <div
        ref={hintRef}
        className="absolute bottom-10 right-10 z-20 text-right text-[13px] md:text-sm text-g700 bg-white/70 backdrop-blur-md px-4 py-2 rounded-full shadow-soft select-none"
      >
        <span className="font-semibold text-brass">Hint:</span> چرخ ماوس / لمس،
        برای چرخش مارپیچ — کلیدهای{" "}
        <span className="font-semibold text-charcoal">↑</span> و{" "}
        <span className="font-semibold text-charcoal">↓</span> هم فعال‌اند
      </div>
    </main>
  );
}
