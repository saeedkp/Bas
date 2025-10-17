import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export default function CollectionCard({ title, subtitle, img }) {
  const cardRef = useRef(null);
  const imgRef = useRef(null);
  const veilRef = useRef(null);
  const textRef = useRef(null);

  useLayoutEffect(() => {
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;

    const ctx = gsap.context(() => {
      // initial states
      gsap.set([textRef.current], { opacity: 0, y: 18 });
      gsap.set(imgRef.current, {
        scale: 1.06,
        opacity: 0,
        filter: "blur(8px)",
      });
      gsap.set(veilRef.current, { opacity: 0.7 });

      // one-shot reveal on scroll
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 92%",
          once: true,
        },
      });

      tl.from(cardRef.current, {
        opacity: 0,
        y: 26,
        duration: reduce ? 0 : 0.7,
      })
        .to(
          imgRef.current,
          {
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
            duration: reduce ? 0 : 0.8,
            onComplete: () =>
              gsap.set(imgRef.current, { clearProps: "filter" }),
          },
          "-=0.35"
        )
        .to(
          veilRef.current,
          { opacity: 0.85, duration: reduce ? 0 : 0.6 },
          "-=0.6"
        )
        .to(
          textRef.current,
          { opacity: 1, y: 0, duration: reduce ? 0 : 0.5 },
          "-=0.3"
        );

      // hover tilt + image micro-parallax
      if (!reduce) {
        const el = cardRef.current;
        const onMove = (e) => {
          const r = el.getBoundingClientRect();
          const mx = (e.clientX - r.left) / r.width - 0.5;
          const my = (e.clientY - r.top) / r.height - 0.5;
          gsap.to(el, {
            rotateX: my * -4,
            rotateY: mx * 6,
            y: -3,
            transformPerspective: 900,
            transformOrigin: "center",
            duration: 0.35,
            ease: "power3.out",
          });
          gsap.to(imgRef.current, {
            x: mx * 10,
            y: my * 8,
            scale: 1.03,
            duration: 0.35,
            ease: "power3.out",
          });
        };
        const onLeave = () => {
          gsap.to(el, {
            rotateX: 0,
            rotateY: 0,
            y: 0,
            duration: 0.45,
            ease: "power3.out",
          });
          gsap.to(imgRef.current, {
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.45,
            ease: "power3.out",
          });
        };
        el?.addEventListener("mousemove", onMove);
        el?.addEventListener("mouseleave", onLeave);

        return () => {
          el?.removeEventListener("mousemove", onMove);
          el?.removeEventListener("mouseleave", onLeave);
        };
      }
    }, cardRef);

    return () => ctx.revert();
  }, []);

  return (
    <article
      ref={cardRef}
      tabIndex={0}
      className="
        group relative rounded-3xl overflow-hidden shadow-soft bg-white cursor-pointer
        will-change-transform transform-gpu transition-shadow
        hover:shadow-[0_14px_40px_rgba(0,0,0,.12)] focus:outline-none
        focus:ring-2 focus:ring-brass/40
      "
    >
      {/* Aspect wrapper to prevent layout shift */}
      <div className="relative aspect-[4/3]">
        <img
          ref={imgRef}
          src={img}
          alt={title}
          loading="lazy"
          className="
            absolute inset-0 w-full h-full object-cover
            transition-transform duration-700
            group-hover:scale-105 select-none pointer-events-none will-change-transform
          "
        />
        <div
          ref={veilRef}
          className="absolute inset-0 bg-gradient-to-t from-[rgba(0,0,0,.72)] via-[rgba(0,0,0,.38)] to-transparent transition-opacity duration-300 group-hover:opacity-95"
        />
      </div>

      {/* Text block */}
      <div
        ref={textRef}
        className="
          absolute inset-x-0 bottom-0 p-6 text-white space-y-2
          pointer-events-none
        "
      >
        <h3 className="text-xl font-semibold drop-shadow-lg">{title}</h3>
        <p className="text-sm text-white/90 leading-relaxed">{subtitle}</p>
      </div>

      {/* subtle top shine on hover */}
      <div className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
        <div className="absolute inset-x-0 -top-10 h-24 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,.18),transparent_60%)]" />
      </div>
    </article>
  );
}
