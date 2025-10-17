import React, { useRef, useEffect } from "react";

export default function BeforeAfter({ before, after, alt = "" }) {
  const wrap = useRef(null);
  const slider = useRef(null);

  useEffect(() => {
    const w = wrap.current;
    const s = slider.current;
    if (!w || !s) return;

    const onMove = (e) => {
      const r = w.getBoundingClientRect();
      const x = Math.min(
        Math.max(0, (e.clientX || e.touches?.[0]?.clientX || 0) - r.left),
        r.width
      );
      const pct = x / r.width;
      s.style.setProperty("--clip", `${pct * 100}%`);
    };
    const leave = () => s.style.setProperty("--clip", "50%");

    w.addEventListener("mousemove", onMove);
    w.addEventListener("touchmove", onMove, { passive: true });
    w.addEventListener("mouseleave", leave);

    return () => {
      w.removeEventListener("mousemove", onMove);
      w.removeEventListener("touchmove", onMove);
      w.removeEventListener("mouseleave", leave);
    };
  }, []);

  return (
    <div
      ref={wrap}
      className="relative w-full overflow-hidden rounded-2xl shadow-soft select-none"
    >
      <div className="aspect-[16/10] relative">
        <img
          src={before}
          alt={`${alt} - before`}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          ref={slider}
          style={{ "--clip": "50%" }}
          className="absolute inset-0"
        >
          <div
            className="absolute inset-0 overflow-hidden"
            style={{ clipPath: "inset(0 calc(100% - var(--clip)) 0 0)" }}
          >
            <img
              src={after}
              alt={`${alt} - after`}
              className="w-full h-full object-cover"
            />
          </div>
          {/* handle */}
          <div
            className="absolute top-0 bottom-0"
            style={{ left: "var(--clip)" }}
          >
            <div className="w-[2px] h-full bg-white/90 mix-blend-difference" />
            <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white/95 text-charcoal grid place-items-center shadow-soft">
              ⇆
            </div>
          </div>
        </div>
      </div>
      <div className="absolute left-3 bottom-3 text-xs px-2 py-1 rounded-full bg-black/55 text-white">
        قبل/بعد
      </div>
    </div>
  );
}
