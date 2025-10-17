import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useNavigate } from "react-router-dom";
gsap.registerPlugin(ScrollTrigger);

const Container = ({ children, className = "" }) => (
  <div className={`container-safe ${className}`}>{children}</div>
);

/* ---------------- Card ---------------- */
const Card = ({ title, subtitle, imgs }) => {
  const cardRef = useRef(null);
  const imgWrapRef = useRef(null);
  const imgRef = useRef(null);
  const titleRef = useRef(null);
  const subRef = useRef(null);
  const ctaRef = useRef(null);

  function ImgWithFallback({ sources = [], alt = "" }) {
    const [srcIndex, setSrcIndex] = React.useState(0);
    const src = sources[srcIndex] || sources[sources.length - 1] || "";
    return (
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        loading="lazy"
        className="w-full h-full object-cover select-none pointer-events-none will-change-transform"
        onError={() => {
          if (srcIndex < sources.length - 1) setSrcIndex(srcIndex + 1);
        }}
      />
    );
  }

  useLayoutEffect(() => {
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;

    const ctx = gsap.context(() => {
      // initial states
      gsap.set([titleRef.current, subRef.current, ctaRef.current], {
        opacity: 0,
        y: 16,
      });
      gsap.set(imgRef.current, {
        scale: 1.06,
        opacity: 0,
        filter: "blur(6px)",
      });

      // reveal on scroll (per card)
      const tl = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: cardRef.current,
          start: "top 90%",
          once: true,
        },
      });

      tl.from(cardRef.current, {
        opacity: 0,
        y: 30,
        duration: reduce ? 0 : 0.7,
      })
        .to(
          imgRef.current,
          {
            scale: 1,
            opacity: 1,
            filter: "blur(0px)",
            duration: reduce ? 0 : 0.9,
          },
          "-=0.4"
        )
        .to(
          titleRef.current,
          { opacity: 1, y: 0, duration: reduce ? 0 : 0.5 },
          "-=0.2"
        )
        .to(
          subRef.current,
          { opacity: 1, y: 0, duration: reduce ? 0 : 0.45 },
          "-=0.3"
        )
        .to(
          ctaRef.current,
          { opacity: 1, y: 0, duration: reduce ? 0 : 0.45 },
          "-=0.35"
        );

      // hover tilt + image parallax
      const card = cardRef.current;
      const imgWrap = imgWrapRef.current;

      function onMove(e) {
        if (reduce) return;
        const r = card.getBoundingClientRect();
        const mx = (e.clientX - r.left) / r.width - 0.5;
        const my = (e.clientY - r.top) / r.height - 0.5;
        gsap.to(card, {
          rotateX: my * -5,
          rotateY: mx * 7,
          y: -3,
          duration: 0.35,
          transformPerspective: 900,
          transformOrigin: "center",
          ease: "power3.out",
        });
        gsap.to(imgRef.current, {
          x: mx * 10,
          y: my * 10,
          scale: 1.03,
          duration: 0.35,
          ease: "power3.out",
        });
      }
      function onLeave() {
        gsap.to(card, {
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
      }

      imgWrap?.addEventListener("mousemove", onMove);
      imgWrap?.addEventListener("mouseleave", onLeave);

      return () => {
        imgWrap?.removeEventListener("mousemove", onMove);
        imgWrap?.removeEventListener("mouseleave", onLeave);
      };
    }, cardRef);

    return () => ctx.revert();
  }, []);

  const navigate = useNavigate();

  return (
    <article
      ref={cardRef}
      className="
        group overflow-hidden rounded-2xl bg-white shadow-soft
        will-change-transform transform-gpu transition-shadow
        hover:shadow-[0_14px_40px_rgba(0,0,0,.12)]
      "
    >
      <div ref={imgWrapRef} className="relative aspect-[4/3] overflow-hidden">
        <ImgWithFallback sources={imgs} alt={title} />
        {/* gradient on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(44,44,44,.45)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="p-5 space-y-2">
        <h3 ref={titleRef} className="text-lg text-charcoal">
          {title}
        </h3>
        <p ref={subRef} className="text-sm text-g500">
          {subtitle}
        </p>
        <div className="pt-2">
          <a
            ref={ctaRef}
            className="
              kv-cta relative inline-flex items-center justify-center
              px-4 py-2 rounded-full bg-brass text-white text-sm
              shadow-brass transition-all duration-300 overflow-hidden
              hover:-translate-y-0.5 hover:bg-terra
              focus:outline-none focus:ring-2 focus:ring-g300/50
            "
            href="#"
          >
            <span className="relative z-10">مشاهده جزئیات</span>
            {/* shimmer sweep */}
            <span className="pointer-events-none absolute inset-0 -skew-x-12 translate-x-[-130%] bg-white/35 group-hover:translate-x-[130%] transition-transform duration-700" />
          </a>
        </div>
      </div>
    </article>
  );
};

/* ---------------- FeaturedCollections ---------------- */
export default function FeaturedCollections() {
  const gridRef = useRef(null);

  const items = [
    {
      title: "کالکشن «سنگ رگه‌دار»",
      subtitle: "بافت‌های سنگی طبیعی با رگه‌های ظریف طلایی برای فضاهای لوکس",
      imgs: [
        "https://images.pexels.com/photos/8580764/pexels-photo-8580764.jpeg?auto=compress&cs=tinysrgb&w=1600",
        "https://images.pexels.com/photos/5940026/pexels-photo-5940026.jpeg?auto=compress&cs=tinysrgb&w=1600",
        "https://images.pexels.com/photos/3945681/pexels-photo-3945681.jpeg?auto=compress&cs=tinysrgb&w=1600",
      ],
    },
    {
      title: "کالکشن «تراکوتا»",
      subtitle: "الهام از گرمای سفال و رنگ‌های خاکی برای فضاهای صمیمی و هنری",
      imgs: [
        "https://images.pexels.com/photos/3815584/pexels-photo-3815584.jpeg?auto=compress&cs=tinysrgb&w=1600",
        "https://images.pexels.com/photos/3825581/pexels-photo-3825581.jpeg?auto=compress&cs=tinysrgb&w=1600",
        "https://images.pexels.com/photos/3825582/pexels-photo-3825582.jpeg?auto=compress&cs=tinysrgb&w=1600",
      ],
    },
    {
      title: "کالکشن «مترو»",
      subtitle: "کاشی‌های سفید براق و مدرن برای فضاهای شهری و معاصر",
      imgs: [
        "https://images.pexels.com/photos/6585753/pexels-photo-6585753.jpeg?auto=compress&cs=tinysrgb&w=1600",
        "https://images.pexels.com/photos/6585760/pexels-photo-6585760.jpeg?auto=compress&cs=tinysrgb&w=1600",
        "https://images.pexels.com/photos/6196820/pexels-photo-6196820.jpeg?auto=compress&cs=tinysrgb&w=1600",
      ],
    },
  ];

  useLayoutEffect(() => {
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray(".fc-card");
      gsap.from(cards, {
        opacity: 0,
        y: 32,
        duration: reduce ? 0 : 0.7,
        stagger: 0.12,
        ease: "power2.out",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 85%",
          once: true,
        },
      });
    }, gridRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="collections" className="py-20">
      <Container>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl md:text-3xl font-semibold text-charcoal">
            کالکشن‌های منتخب
          </h2>
          <a
            href="/collections"
            className="text-terra text-sm hover:text-brass transition-colors"
          >
            مشاهده همه
          </a>
        </div>

        <div ref={gridRef} className="grid md:grid-cols-3 gap-6">
          {items.map((x, i) => (
            <div key={i} className="fc-card">
              <Card {...x} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
