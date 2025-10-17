import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";

const Container = ({ children, className = "" }) => (
  <div className={`container-safe ${className}`}>{children}</div>
);

export default function Cta() {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const h3Ref = useRef(null);
  const pRef = useRef(null);
  const ctasRef = useRef(null);
  const blob1Ref = useRef(null);
  const blob2Ref = useRef(null);
  const shineRef = useRef(null);

  useLayoutEffect(() => {
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;

    const ctx = gsap.context(() => {
      // initial states
      gsap.set([h3Ref.current, pRef.current, ctasRef.current], {
        opacity: 0,
        y: 18,
      });
      gsap.set([blob1Ref.current, blob2Ref.current], { opacity: 0 });
      gsap.set(shineRef.current, { opacity: 0 });

      // entrance
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
          once: true,
        },
      });

      tl.from(cardRef.current, {
        opacity: 0,
        y: 28,
        duration: reduce ? 0 : 0.7,
      })
        .to(
          [h3Ref.current, pRef.current, ctasRef.current],
          {
            opacity: 1,
            y: 0,
            duration: reduce ? 0 : 0.6,
            stagger: 0.1,
          },
          "-=0.2"
        )
        .to(
          [blob1Ref.current, blob2Ref.current],
          { opacity: 1, duration: reduce ? 0 : 0.8, stagger: 0.1 },
          "-=0.3"
        )
        .to(
          shineRef.current,
          { opacity: 0.35, duration: reduce ? 0 : 0.8 },
          "-=0.6"
        );

      if (!reduce) {
        // gentle gradient drift via background-position
        gsap.to(cardRef.current, {
          backgroundPosition: "200% 50%",
          duration: 12,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        // floating blobs
        gsap.to(blob1Ref.current, {
          x: 18,
          y: -12,
          duration: 5,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
        gsap.to(blob2Ref.current, {
          x: -14,
          y: 16,
          duration: 6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

        // mouse tilt
        const onMove = (e) => {
          const r = cardRef.current.getBoundingClientRect();
          const mx = (e.clientX - r.left) / r.width - 0.5;
          const my = (e.clientY - r.top) / r.height - 0.5;
          gsap.to(cardRef.current, {
            rotateX: my * -3,
            rotateY: mx * 4,
            y: -2,
            transformPerspective: 900,
            transformOrigin: "center",
            duration: 0.35,
            ease: "power3.out",
          });
          gsap.to(shineRef.current, {
            x: mx * 20,
            y: my * 20,
            duration: 0.35,
            ease: "power3.out",
          });
        };
        const onLeave = () => {
          gsap.to(cardRef.current, {
            rotateX: 0,
            rotateY: 0,
            y: 0,
            duration: 0.5,
            ease: "power3.out",
          });
          gsap.to(shineRef.current, {
            x: 0,
            y: 0,
            duration: 0.5,
            ease: "power3.out",
          });
        };
        cardRef.current?.addEventListener("mousemove", onMove);
        cardRef.current?.addEventListener("mouseleave", onLeave);

        return () => {
          cardRef.current?.removeEventListener("mousemove", onMove);
          cardRef.current?.removeEventListener("mouseleave", onLeave);
        };
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="showroom" className="py-20">
      <Container>
        <div
          ref={cardRef}
          className="
            relative rounded-3xl overflow-hidden p-10 md:p-16 text-white shadow-brass
            bg-[length:200%_100%]
            bg-gradient-to-l from-[#C9A24A] via-[#D97B4E] to-[#2E5A88]
            will-change-transform transform-gpu
          "
          style={{
            backgroundPosition: "0% 50%",
          }}
        >
          {/* dark veil */}
          <div className="absolute inset-0 bg-black/10 mix-blend-multiply pointer-events-none" />

          {/* soft moving blobs */}
          <div
            ref={blob1Ref}
            className="absolute -left-10 -bottom-10 w-40 h-40 rounded-full bg-white/10 blur-2xl"
          />
          <div
            ref={blob2Ref}
            className="absolute -right-10 -top-10 w-36 h-36 rounded-full bg-white/10 blur-2xl"
          />

          {/* shine overlay */}
          <div
            ref={shineRef}
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,.18),transparent_55%)]"
          />

          <h3
            ref={h3Ref}
            className="relative text-2xl md:text-3xl font-semibold mb-2"
          >
            بازدید از شوروم یا رزرو مشاوره طراحی
          </h3>
          <p
            ref={pRef}
            className="relative max-w-2xl text-white/90 mb-6 leading-7"
          >
            نمونه‌های واقعی متریال، مشاوره تخصصی انتخاب، و تجربه لمس بافت‌ها در
            شوروم بیستون.
          </p>

          <div ref={ctasRef} className="relative flex gap-3 flex-wrap">
            {/* Primary CTA with shimmer */}
            <a
              href="/booking"
              className="
                group w-40 text-center py-3 rounded-full bg-white/95 text-[#2C2C2C] text-sm
                transition-all duration-300 overflow-hidden
                hover:-translate-y-0.5 hover:shadow-[0_10px_30px_rgba(255,255,255,.35)]
                focus:outline-none focus:ring-2 focus:ring-white/30
                relative
              "
            >
              <span className="relative z-10">رزرو مشاوره</span>
              <span
                className="
                  pointer-events-none absolute inset-0 -skew-x-12 translate-x-[-130%]
                  bg-white/40 group-hover:translate-x-[130%] transition-transform duration-700
                "
              />
            </a>

            {/* Outline CTA invert-on-hover */}
            <a
              href="/virtual-showroom"
              className="
                group w-40 text-center py-3 rounded-full border border-white/70 text-sm text-white
                transition-all duration-300 overflow-hidden
                hover:-translate-y-0.5 hover:bg-white/10
                focus:outline-none focus:ring-2 focus:ring-white/30
                relative
              "
            >
              <span className="relative z-10">ورود به شوروم مجازی</span>
              <span
                className="
                  pointer-events-none absolute inset-0 -skew-x-12 translate-x-[-130%]
                  bg-white/20 group-hover:translate-x-[130%] transition-transform duration-700
                "
              />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
