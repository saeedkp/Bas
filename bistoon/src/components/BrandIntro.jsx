import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const Container = ({ children, className = "" }) => (
  <div className={`container-safe ${className}`}>{children}</div>
);

export default function BrandIntro() {
  const sectionRef = useRef(null);
  const blockRef = useRef(null); // text block wrapper
  const h2Ref = useRef(null);
  const pRef = useRef(null);
  const ctasRef = useRef(null);
  const cardRef = useRef(null); // image card wrapper
  const imgRef = useRef(null);

  useLayoutEffect(() => {
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;

    const ctx = gsap.context(() => {
      // INITIAL STATES
      gsap.set([h2Ref.current, pRef.current, ctasRef.current], {
        opacity: 0,
        y: 24,
      });
      gsap.set(imgRef.current, {
        scale: 1.06,
        opacity: 0,
        filter: "blur(6px)",
      });

      // TEXT REVEAL ON SCROLL
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });

      tl.to(h2Ref.current, { opacity: 1, y: 0, duration: reduce ? 0 : 0.8 })
        .to(
          pRef.current,
          { opacity: 1, y: 0, duration: reduce ? 0 : 0.6 },
          "-=0.35"
        )
        .to(
          ctasRef.current,
          { opacity: 1, y: 0, duration: reduce ? 0 : 0.6 },
          "-=0.35"
        );

      // IMAGE ZOOM/DEBLUR IN
      gsap.to(imgRef.current, {
        scale: 1,
        opacity: 1,
        filter: "blur(0px)",
        duration: reduce ? 0 : 1.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: imgRef.current,
          start: "top 85%",
          once: true,
        },
        onComplete: () => gsap.set(imgRef.current, { clearProps: "filter" }),
      });

      // CARD HOVER LIFT + LIGHT SHEEN
      const card = cardRef.current;
      card?.addEventListener("mousemove", (e) => {
        if (reduce) return;
        const r = card.getBoundingClientRect();
        const mx = (e.clientX - r.left) / r.width - 0.5;
        const my = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(card, {
          rotateX: my * -4,
          rotateY: mx * 6,
          y: -2,
          duration: 0.4,
          transformPerspective: 800,
          transformOrigin: "center",
        });
      });
      card?.addEventListener("mouseleave", () => {
        gsap.to(card, {
          rotateX: 0,
          rotateY: 0,
          y: 0,
          duration: 0.5,
          ease: "power3.out",
        });
      });

      // IMAGE PARALLAX ON SCROLL
      gsap.to(imgRef.current, {
        yPercent: 0,
        ease: "none",
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top bottom",
          scrub: true,
        },
      });
    }, sectionRef);

    // keep trigger positions correct after the image sizes in
    const img = imgRef.current;
    if (img?.complete) ScrollTrigger.refresh();
    else
      img?.addEventListener("load", () => ScrollTrigger.refresh(), {
        once: true,
      });

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-ceramic">
      <Container>
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* TEXT BLOCK */}
          <div ref={blockRef}>
            <h2 ref={h2Ref} className="text-3xl md:text-4xl font-semibold mb-4">
              درباره بیستون
            </h2>

            <p ref={pRef} className="text-g500 leading-8">
              بیستون پلی میان هنر و صنعت است؛ با متریال‌های اصیل که در قالب
              طراحی مدرن بازآفرینی می‌شوند. هر بافت و رنگ، قصه‌ای از زمین و زمان
              دارد. هدف ما خلق فضاهایی است که لمس‌شدنی و ماندگار باشند.
            </p>

            <div ref={ctasRef} className="mt-8 flex gap-3">
              <a
                className="
                  group relative inline-flex items-center justify-center
                  px-5 py-2 rounded-full bg-medblue text-white text-sm
                  transition-all duration-300 shadow-soft
                  hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(46,90,136,.35)]
                  focus:outline-none focus:ring-2 focus:ring-g300/50
                  overflow-hidden
                "
                href="/about"
              >
                <span className="relative z-10">بیشتر بدانید</span>
                {/* shimmer */}
                <span className="pointer-events-none absolute inset-0 -skew-x-12 translate-x-[-130%] bg-white/25 group-hover:translate-x-[130%] transition-transform duration-700" />
              </a>

              <a
                className="
                  group relative inline-flex items-center justify-center
                  px-5 py-2 rounded-full border border-g300 text-sm
                  text-charcoal hover:text-charcoal
                  transition-all duration-300
                  hover:-translate-y-0.5 hover:bg-brass hover:border-brass
                  focus:outline-none focus:ring-2 focus:ring-g300/50
                  overflow-hidden
                "
                href="/booking"
              >
                <span className="relative z-10">رزرو بازدید شوروم</span>
                <span className="pointer-events-none absolute inset-0 -skew-x-12 translate-x-[-130%] bg-white/20 group-hover:translate-x-[130%] transition-transform duration-700" />
              </a>
            </div>
          </div>

          {/* IMAGE CARD */}
          <div
            ref={cardRef}
            className="
              rounded-2xl overflow-hidden shadow-soft bg-g300/10
              will-change-transform transform-gpu
              relative
            "
          >
            {/* soft highlight overlay for hover sheen */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-white/0 via-white/0 to-white/10 opacity-0 md:group-hover:opacity-100 transition-opacity duration-500" />
            <img
              ref={imgRef}
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1600&auto=format&fit=crop"
              alt="Brand Intro"
              className="w-full h-full object-cover select-none pointer-events-none"
              loading="lazy"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
