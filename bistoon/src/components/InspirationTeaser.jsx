import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const Container = ({ children, className = "" }) => (
  <div className={`container-safe ${className}`}>{children}</div>
);

export default function InspirationTeaser() {
  const box = useRef(null);
  const imgWrapRef = useRef(null);
  const imgRef = useRef(null);
  const veilRef = useRef(null);
  const h3Ref = useRef(null);
  const pRef = useRef(null);
  const ctaRef = useRef(null);

  useLayoutEffect(() => {
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;

    const ctx = gsap.context(() => {
      // Initial states
      gsap.set([h3Ref.current, pRef.current, ctaRef.current], {
        opacity: 0,
        y: 20,
      });
      gsap.set(imgRef.current, {
        scale: 1.06,
        opacity: 0,
        filter: "blur(6px)",
      });
      gsap.set(veilRef.current, { opacity: 0.7 });

      // Section reveal
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: box.current,
          start: "top 80%",
          once: true,
        },
      });

      tl.from(box.current, {
        opacity: 0,
        y: 35,
        duration: reduce ? 0 : 0.8,
      })
        .to(
          imgRef.current,
          {
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
            duration: reduce ? 0 : 1,
          },
          "-=0.4"
        )
        .to(
          veilRef.current,
          { opacity: 0.45, duration: reduce ? 0 : 0.8 },
          "-=0.8"
        )
        .to(
          h3Ref.current,
          { opacity: 1, y: 0, duration: reduce ? 0 : 0.6 },
          "-=0.3"
        )
        .to(
          pRef.current,
          { opacity: 1, y: 0, duration: reduce ? 0 : 0.5 },
          "-=0.35"
        )
        .to(
          ctaRef.current,
          { opacity: 1, y: 0, duration: reduce ? 0 : 0.5 },
          "-=0.35"
        );

      // Image parallax on scroll
      gsap.to(imgRef.current, {
        yPercent: 0,
        ease: "none",
        scrollTrigger: {
          trigger: imgWrapRef.current,
          start: "top bottom",
          scrub: true,
        },
      });

      // Mouse parallax (subtle)
      function onMove(e) {
        if (reduce) return;
        const r = imgWrapRef.current.getBoundingClientRect();
        const mx = (e.clientX - r.left) / r.width - 0.5;
        const my = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(imgRef.current, {
          x: mx * 10,
          y: my * 8,
          duration: 0.4,
          ease: "power3.out",
        });
      }
      function onLeave() {
        gsap.to(imgRef.current, {
          x: 0,
          y: 0,
          duration: 0.5,
          ease: "power3.out",
        });
      }
      imgWrapRef.current?.addEventListener("mousemove", onMove);
      imgWrapRef.current?.addEventListener("mouseleave", onLeave);

      // Keep trigger positions correct after image loads
      const img = imgRef.current;
      if (img?.complete) ScrollTrigger.refresh();
      else
        img?.addEventListener("load", () => ScrollTrigger.refresh(), {
          once: true,
        });

      return () => {
        imgWrapRef.current?.removeEventListener("mousemove", onMove);
        imgWrapRef.current?.removeEventListener("mouseleave", onLeave);
      };
    }, box);

    return () => ctx.revert();
  }, []);

  return (
    <section id="inspiration" className="py-20">
      <Container>
        <div
          ref={box}
          className="rounded-3xl overflow-hidden bg-charcoal text-ceramic relative shadow-soft"
        >
          <div className="grid md:grid-cols-2">
            {/* IMAGE SIDE */}
            <div ref={imgWrapRef} className="relative h-[360px] md:h-full">
              <img
                ref={imgRef}
                className="w-full h-full object-cover will-change-transform select-none pointer-events-none"
                src="https://images.pexels.com/photos/6585753/pexels-photo-6585753.jpeg?auto=compress&cs=tinysrgb&w=1600"
                alt="Inspiration"
                loading="lazy"
                onLoad={() => ScrollTrigger.refresh()}
              />
              {/* veil */}
              <div
                ref={veilRef}
                className="absolute inset-0 bg-gradient-to-tr from-[rgba(44,44,44,.7)] to-transparent"
              />
              {/* vignette */}
              <div className="absolute inset-0 pointer-events-none [box-shadow:inset_0_0_160px_rgba(0,0,0,0.35)]" />
            </div>

            {/* TEXT SIDE */}
            <div className="p-8 md:p-12 flex flex-col gap-4 justify-center">
              <h3 ref={h3Ref} className="text-2xl font-semibold">
                فضای الهام
              </h3>
              <p ref={pRef} className="text-ceramic/90 leading-7">
                پروژه‌های واقعی با قبل/بعد، معرفی متریال‌های استفاده‌شده و لینک
                مستقیم به صفحات محصول.
              </p>
              <div>
                <a
                  ref={ctaRef}
                  className="
                    group relative inline-flex items-center justify-center
                    px-6 py-3 rounded-full bg-brass text-white text-sm
                    shadow-brass transition-all duration-300 overflow-hidden
                    hover:-translate-y-0.5 hover:bg-terra focus:outline-none
                    focus:ring-2 focus:ring-white/30
                  "
                  href="/inspiration"
                >
                  <span className="relative z-10">ورود به گالری پروژه‌ها</span>
                  {/* shimmer sweep */}
                  <span className="pointer-events-none absolute inset-0 -skew-x-12 translate-x-[-130%] bg-white/35 group-hover:translate-x-[130%] transition-transform duration-700" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
