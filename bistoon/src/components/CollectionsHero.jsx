import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export default function CollectionsHero() {
  const wrap = useRef(null);
  const imgRef = useRef(null);
  const veilRef = useRef(null);
  const textRef = useRef(null);
  const titleRef = useRef(null);
  const subRef = useRef(null);

  useLayoutEffect(() => {
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;

    const ctx = gsap.context(() => {
      // initial states
      gsap.set([titleRef.current, subRef.current], { opacity: 0, y: 24 });
      gsap.set(imgRef.current, {
        scale: 1.1,
        opacity: 0,
        filter: "blur(10px)",
      });
      gsap.set(veilRef.current, { opacity: 0.85 });

      // entrance
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.to(imgRef.current, {
        scale: 1,
        opacity: 1,
        filter: "blur(0px)",
        duration: reduce ? 0 : 1.2,
        onComplete: () => gsap.set(imgRef.current, { clearProps: "filter" }),
      })
        .to(
          veilRef.current,
          { opacity: 0.6, duration: reduce ? 0 : 0.8 },
          "-=0.8"
        )
        .to(
          titleRef.current,
          { opacity: 1, y: 0, duration: reduce ? 0 : 0.9 },
          "-=0.2"
        )
        .to(
          subRef.current,
          { opacity: 1, y: 0, duration: reduce ? 0 : 0.7 },
          "-=0.5"
        );

      // scroll parallax
      gsap.to(imgRef.current, {
        yPercent: 0,
        ease: "none",
        scrollTrigger: {
          trigger: wrap.current,
          start: "top bottom",
          scrub: true,
        },
      });
      gsap.to(veilRef.current, {
        opacity: 0.8,
        ease: "none",
        scrollTrigger: {
          trigger: wrap.current,
          start: "top bottom",
          scrub: true,
        },
      });

      // mouse parallax on text
      if (!reduce) {
        const qx = gsap.quickTo(textRef.current, "x", {
          duration: 0.5,
          ease: "power3.out",
        });
        const qy = gsap.quickTo(textRef.current, "y", {
          duration: 0.5,
          ease: "power3.out",
        });
        const onMove = (e) => {
          const r = wrap.current.getBoundingClientRect();
          const mx = (e.clientX - r.left) / r.width - 0.5;
          const my = (e.clientY - r.top) / r.height - 0.5;
          qx(mx * 10 * (document.dir === "rtl" ? -1 : 1));
          qy(my * 8);
        };
        const onLeave = () => {
          qx(0);
          qy(0);
        };
        wrap.current?.addEventListener("mousemove", onMove);
        wrap.current?.addEventListener("mouseleave", onLeave);

        // cleanup listeners if needed
        return () => {
          wrap.current?.removeEventListener("mousemove", onMove);
          wrap.current?.removeEventListener("mouseleave", onLeave);
        };
      }
    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={wrap}
      className="relative h-[70vh] overflow-hidden rounded-b-3xl"
    >
      <img
        ref={imgRef}
        // ✅ reliable, live image (marble veins, Pexels)
        src="https://images.pexels.com/photos/8580764/pexels-photo-8580764.jpeg?auto=compress&cs=tinysrgb&w=2000"
        alt="Marble veins background"
        className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none will-change-transform"
        loading="eager"
        fetchpriority="high"
        onLoad={() => ScrollTrigger.refresh()}
      />
      <div
        ref={veilRef}
        className="absolute inset-0 bg-gradient-to-t from-[rgba(44,44,44,.85)] via-[rgba(44,44,44,.45)] to-transparent"
      />
      <div
        ref={textRef}
        className="relative z-10 h-full flex flex-col justify-center items-center text-center text-white px-4"
      >
        <h1
          ref={titleRef}
          className="text-4xl md:text-6xl font-bold mb-3 drop-shadow-lg tracking-tight [text-shadow:0_6px_24px_rgba(0,0,0,.35)]"
        >
          کالکشن‌های بیستون
        </h1>
        <p ref={subRef} className="max-w-2xl text-white/90 leading-relaxed">
          از بافت‌های طبیعی تا سطوح مدرن؛ مجموعه‌ای از متریال‌های خاص برای
          فضاهای معمارانه.
        </p>
      </div>

      {/* bottom fade to next section */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[rgba(44,44,44,1)]/70 to-transparent" />
    </section>
  );
}
