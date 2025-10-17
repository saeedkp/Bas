import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const Container = ({ children, className = "" }) => (
  <div className={`container-safe ${className}`}>{children}</div>
);

export default function Hero() {
  const wrap = useRef(null);
  const imgRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctasRef = useRef(null);
  const veilRef = useRef(null);

  useLayoutEffect(() => {
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Initial state
      tl.set([titleRef.current, subtitleRef.current, ctasRef.current], {
        opacity: 0,
        y: 24,
      });

      // Image reveal
      tl.fromTo(
        imgRef.current,
        { scale: 1.12, opacity: 0, filter: "blur(8px)" },
        {
          scale: 1,
          opacity: 1,
          filter: "blur(0px)",
          duration: reduce ? 0 : 1.2,
          clearProps: "filter",
          immediateRender: false,
        }
      )
        .fromTo(
          veilRef.current,
          { opacity: 0.9 },
          { opacity: 0.6, duration: reduce ? 0 : 0.8 },
          "-=0.8"
        )
        .to(
          titleRef.current,
          { opacity: 1, y: 0, duration: reduce ? 0 : 0.9 },
          "-=0.2"
        )
        .to(
          subtitleRef.current,
          { opacity: 1, y: 0, duration: reduce ? 0 : 0.7 },
          "-=0.4"
        )
        // ✅ bring wrapper back to visible first
        .to(
          ctasRef.current,
          { opacity: 1, y: 0, duration: reduce ? 0 : 0.6 },
          "-=0.4"
        )
        // then stagger individual buttons
        .to(
          gsap.utils.toArray(".kv-cta"),
          {
            opacity: 1,
            y: 0,
            duration: reduce ? 0 : 0.6,
            stagger: 0.12,
            immediateRender: false,
          },
          "-=0.4"
        );

      // Scroll parallax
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

      // Mouse parallax (title + ctas)
      const qx = gsap.quickTo([titleRef.current, ctasRef.current], "x", {
        duration: 0.6,
        ease: "power3.out",
      });
      const qy = gsap.quickTo([titleRef.current, ctasRef.current], "y", {
        duration: 0.6,
        ease: "power3.out",
      });
      const qrot = gsap.quickTo(titleRef.current, "rotation", {
        duration: 0.6,
        ease: "power3.out",
      });

      function onMouseMove(e) {
        if (reduce) return;
        const rect = wrap.current.getBoundingClientRect();
        const mx = (e.clientX - rect.left) / rect.width - 0.5; // -0.5..0.5
        const my = (e.clientY - rect.top) / rect.height - 0.5;
        qx(mx * 12 * (document.dir === "rtl" ? -1 : 1));
        qy(my * 10);
        qrot(mx * 2);
      }
      wrap.current?.addEventListener("mousemove", onMouseMove);

      // Idle float
      if (!reduce) {
        gsap.to(titleRef.current, {
          y: "+=3",
          duration: 2.2,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        });
      }

      // Refresh after image load
      if (imgRef.current?.complete) {
        ScrollTrigger.refresh();
      } else {
        imgRef.current?.addEventListener(
          "load",
          () => ScrollTrigger.refresh(),
          { once: true }
        );
      }

      return () => {
        wrap.current?.removeEventListener("mousemove", onMouseMove);
      };
    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={wrap}
      id="hero"
      className="relative h-[88vh] md:h-[82vh] overflow-hidden font-pofak"
    >
      {/* BACKDROP */}
      <div className="absolute inset-0">
        <img
          ref={imgRef}
          className="w-full h-full object-cover will-change-transform select-none pointer-events-none"
          src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?q=80&w=2000&auto=format&fit=crop"
          alt="Bistoon Hero"
          loading="eager"
          fetchpriority="high"
        />
        <div
          ref={veilRef}
          className="absolute inset-0 bg-gradient-to-t "
        />
               <div className="absolute inset-0 bg-gradient-to-t from-[rgba(44,44,44,.85)] via-[rgba(44,44,44,.45)] to-transparent"></div>

      </div>

      {/* FOREGROUND */}
      <Container className="relative z-10 h-full flex flex-col items-center justify-center text-center text-white">
        <h1
          ref={titleRef}
          className="text-4xl md:text-6xl font-bold drop-shadow-lg tracking-tight [text-shadow:0_6px_24px_rgba(0,0,0,.35)] transition-transform duration-300 will-change-transform hover:scale-[1.015]"
        >
          هنر در بافت فضا
        </h1>

        <p
          ref={subtitleRef}
          className="mt-4 max-w-2xl text-white/90 text-base md:text-lg leading-relaxed"
        >
          تجربه لمس زیبایی در هر سطح؛ از خاک تا سنگ. کالکشن‌های اصیل برای فضاهای
          معمارانه.
        </p>

        <div ref={ctasRef} className="mt-8 flex flex-wrap justify-center gap-4">
          {/* Brass CTA */}
          <a
            href="#collections"
            className="kv-cta group relative inline-flex items-center justify-center px-7 py-3 rounded-full bg-brass text-charcoal font-medium shadow-brass transition-all duration-300 will-change-transform hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(201,162,74,.4)] focus:outline-none focus:ring-2 focus:ring-white/40 overflow-hidden"
          >
            <span className="relative z-10">مشاهده کالکشن‌ها</span>
            <span className="pointer-events-none absolute inset-0 -skew-x-12 translate-x-[-130%] bg-white/35 group-hover:translate-x-[130%] transition-transform duration-700" />
            <span className="pointer-events-none absolute blur-2xl opacity-0 group-hover:opacity-60 transition-opacity duration-500 w-[180%] h-[180%] rounded-full bg-brass -z-10" />
          </a>

          {/* Outline CTA */}
          <a
            href="#inspiration"
            className="kv-cta group relative inline-flex items-center justify-center px-7 py-3 rounded-full border border-white/80 text-white transition-all duration-300 will-change-transform hover:-translate-y-0.5  hover:text-charcoal focus:outline-none focus:ring-2 focus:ring-white/30 overflow-hidden"
          >
            <span className="relative z-10">ورود به الهام</span>
            <span className="pointer-events-none absolute inset-0 -skew-x-12 translate-x-[-130%] bg-white/25 group-hover:translate-x-[130%] transition-transform duration-700" />
          </a>
        </div>
      </Container>

      {/* bottom fade */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[rgba(44,44,44,1)]/70 to-transparent" />
    </section>
  );
}
