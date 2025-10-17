import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const Container = ({ children, className = "" }) => (
  <div className={`container-safe ${className}`}>{children}</div>
);

/* -------- Single Post Card -------- */
const Post = ({ img, title, excerpt }) => {
  const cardRef = useRef(null);
  const imgWrapRef = useRef(null);
  const imgRef = useRef(null);
  const h4Ref = useRef(null);
  const pRef = useRef(null);
  const ctaRef = useRef(null);

  useLayoutEffect(() => {
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;

    const ctx = gsap.context(() => {
      // Initial
      gsap.set([h4Ref.current, pRef.current, ctaRef.current], {
        opacity: 0,
        y: 16,
      });
      gsap.set(imgRef.current, {
        opacity: 0,
        scale: 1.06,
        filter: "blur(6px)",
      });

      // Reveal per-card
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
        y: 28,
        duration: reduce ? 0 : 0.7,
      })
        .to(
          imgRef.current,
          {
            opacity: 1,
            scale: 1,
            filter: "blur(0px)",
            duration: reduce ? 0 : 0.8,
          },
          "-=0.35"
        )
        .to(
          h4Ref.current,
          { opacity: 1, y: 0, duration: reduce ? 0 : 0.5 },
          "-=0.2"
        )
        .to(
          pRef.current,
          { opacity: 1, y: 0, duration: reduce ? 0 : 0.45 },
          "-=0.3"
        )
        .to(
          ctaRef.current,
          { opacity: 1, y: 0, duration: reduce ? 0 : 0.45 },
          "-=0.35"
        );

      // Hover tilt + image parallax
      const onMove = (e) => {
        if (reduce) return;
        const r = cardRef.current.getBoundingClientRect();
        const mx = (e.clientX - r.left) / r.width - 0.5;
        const my = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(cardRef.current, {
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
        gsap.to(cardRef.current, {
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

      imgWrapRef.current?.addEventListener("mousemove", onMove);
      imgWrapRef.current?.addEventListener("mouseleave", onLeave);

      // Keep triggers correct if image finishes later
      const im = imgRef.current;
      if (im?.complete) ScrollTrigger.refresh();
      else
        im?.addEventListener("load", () => ScrollTrigger.refresh(), {
          once: true,
        });

      return () => {
        imgWrapRef.current?.removeEventListener("mousemove", onMove);
        imgWrapRef.current?.removeEventListener("mouseleave", onLeave);
      };
    }, cardRef);

    return () => ctx.revert();
  }, []);

  return (
    <article
      ref={cardRef}
      className="
        post-card rounded-2xl overflow-hidden bg-white shadow-soft
        will-change-transform transform-gpu transition-shadow
        hover:shadow-[0_14px_40px_rgba(0,0,0,.12)]
      "
    >
      <div ref={imgWrapRef} className="relative aspect-[4/3] overflow-hidden">
        <img
          ref={imgRef}
          className="w-full h-full object-cover select-none pointer-events-none will-change-transform"
          src={img}
          alt={title}
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(44,44,44,.35)] to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="p-5 space-y-3">
        <h4 ref={h4Ref} className="text-lg text-charcoal">
          {title}
        </h4>
        <p ref={pRef} className="text-sm text-g500">
          {excerpt}
        </p>
        <a
          ref={ctaRef}
          className="
            group relative inline-flex items-center justify-center
            px-4 py-2 rounded-full bg-medblue text-white text-sm
            transition-all duration-300 overflow-hidden
            hover:-translate-y-0.5 hover:bg-brass hover:text-charcoal
            focus:outline-none focus:ring-2 focus:ring-g300/50
          "
          href="#"
        >
          <span className="relative z-10">مطالعه مقاله</span>
          {/* shimmer */}
          <span className="pointer-events-none absolute inset-0 -skew-x-12 translate-x-[-130%] bg-white/35 group-hover:translate-x-[130%] transition-transform duration-700" />
        </a>
      </div>
    </article>
  );
};

/* -------- JournalTeaser Section -------- */
export default function JournalTeaser() {
  const root = useRef(null);

  const posts = [
    {
      title: "ترند ۱۴۰۴: کاشی‌های بافت‌دار",
      excerpt: "مرور ترندهای متریال و تکنیک‌های نصب حرفه‌ای.",
      img: "https://images.pexels.com/photos/6585753/pexels-photo-6585753.jpeg?auto=compress&cs=tinysrgb&w=1600",
    },
    {
      title: "راهنمای انتخاب برای حمام‌های کوچک",
      excerpt: "انتخاب کاشی مناسب برای فضاهای کوچک و روشن.",
      img: "https://images.pexels.com/photos/6316066/pexels-photo-6316066.jpeg?auto=compress&cs=tinysrgb&w=1600",
    },
    {
      title: "نگهداری از سطوح براق و مات",
      excerpt: "نکات کلیدی برای دوام و درخشش متریال.",
      img: "https://images.pexels.com/photos/6316066/pexels-photo-6316066.jpeg?auto=compress&cs=tinysrgb&w=1600",
    },
  ];

  return (
    <section ref={root} id="journal" className="py-20">
      <Container>
        <div className="jt-head flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-semibold text-charcoal">
            ژورنال بیستون
          </h2>
          <a
            href="/journal"
            className="text-medblue text-sm hover:text-brass transition-colors"
          >
            همه مقالات
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {posts.map((p, i) => (
            <Post key={i} {...p} />
          ))}
        </div>
      </Container>
    </section>
  );
}
