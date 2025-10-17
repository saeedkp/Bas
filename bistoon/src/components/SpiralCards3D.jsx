// src/components/SpiralCards3D.jsx
import { useEffect, useRef, useState } from "react";
import products from "./products"; // ⬅️ جایگزین images
import "./SpiralCards3D.css";

/**
 * Props:
 * - onNavigate?: (product) => void   // اختیاری؛ اگر ندی از window.location استفاده می‌کنیم
 */
export default function SpiralCards3D({ onNavigate }) {
  const [cards, setCards] = useState([]);
  const sliderRef = useRef(null);

  const SPEED = 0.5;
  const vY = useRef(0);
  const stepRef = useRef(0);
  const cycleRef = useRef(0);
  const ticking = useRef(false);

  // hover
  const handleMouseOver = (e) => {
    e.currentTarget.style.translate = "-40% 40%";
    e.currentTarget.style.transition = "translate 0.3s ease";
  };
  const handleMouseOut = (e) => {
    e.currentTarget.style.translate = "0 0";
  };

  // route
  const goToProduct = (p) => {
    if (onNavigate) {
      onNavigate(p);
    } else {
      // مسیر نمونه: /product/:slug
      window.location.href = `/product/${p.slug}`;
    }
  };

  useEffect(() => {
    // داده‌ها: تصویر + متادیتا
    setCards(
      products.map((p) => ({
        id: p.id,
        imgSrc: p.imgSrc,
        meta: {
          slug: p.slug,
          title: p.title,
          designer: p.designer,
          collection: p.collection,
          colors: p.colors,
          dimensions: p.dimensions,
          material: p.material,
          finish: p.finish,
          brand: p.brand,
          usage: p.usage,
        },
      }))
    );
  }, []);

  useEffect(() => {
    if (!cards.length) return;
    const slider = sliderRef.current;
    if (!slider) return;

    const measure = () => {
      const first = slider.querySelector(".card");
      if (!first) return;

      slider.querySelectorAll(".card").forEach((el) => {
        const prev = el.style.transition || "";
        if (!/transform 0s/.test(prev)) el.style.transition = "transform 0s";
      });

      const step = 100;
      stepRef.current = step;
      cycleRef.current = step * cards.length;

      slider.style.transform =
        "translate3d(-50%, -50%, 0) rotateX(0deg) rotateY(-25deg) rotateZ(-120deg)";
    };

    const raf = requestAnimationFrame(measure);
    return () => cancelAnimationFrame(raf);
  }, [cards.length]);

  useEffect(() => {
    if (!cards.length) return;
    const slider = sliderRef.current;
    if (!slider) return;

    const render = () => {
      const step = stepRef.current || 100;
      const N = cards.length;
      const cycle = cycleRef.current || step * N || 1;
      const offset = vY.current * SPEED;

      const els = slider.querySelectorAll(".card");
      for (let i = 0; i < els.length; i++) {
        const el = els[i];
        const baseY = i * step;
        let y = baseY - offset;
        y = ((y % cycle) + cycle) % cycle;
        y -= cycle / 2;
        el.style.transform = `translate3d(0px, ${y}px, 0px) rotateX(20deg) rotateY(-10deg) rotateZ(130deg)`;
      }
      ticking.current = false;
    };

    const queue = () => {
      if (!ticking.current) {
        ticking.current = true;
        requestAnimationFrame(render);
      }
    };

    const onWheel = (e) => {
      e.preventDefault();
      vY.current += e.deltaY;
      queue();
    };

    let lastTouchY = null;
    const onTouchStart = (e) => {
      if (e.touches?.length) lastTouchY = e.touches[0].clientY;
    };
    const onTouchMove = (e) => {
      if (!e.touches?.length) return;
      e.preventDefault();
      const y = e.touches[0].clientY;
      if (lastTouchY != null) {
        vY.current += lastTouchY - y;
        queue();
      }
      lastTouchY = y;
    };
    const onTouchEnd = () => {
      lastTouchY = null;
    };

    const onKeyDown = (e) => {
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        vY.current += 60;
        queue();
      }
      if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        vY.current -= 60;
        queue();
      }
    };

    // initial render
    queue();

    // only inside this section (no global bleed)
    const section = slider.closest(".plp-spiral") || document;
    section.addEventListener("wheel", onWheel, { passive: false });
    section.addEventListener("touchstart", onTouchStart, { passive: false });
    section.addEventListener("touchmove", onTouchMove, { passive: false });
    section.addEventListener("touchend", onTouchEnd, { passive: false });
    window.addEventListener("keydown", onKeyDown, { passive: false });

    return () => {
      section.removeEventListener("wheel", onWheel);
      section.removeEventListener("touchstart", onTouchStart);
      section.removeEventListener("touchmove", onTouchMove);
      section.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [cards.length]);

  return (
    <section className="plp-spiral">
      {/* wrapper scoped in CSS */}
      <div className="slider" ref={sliderRef}>
        {cards.map((card) => (
          <div
            key={card.id}
            className="card"
            onMouseOver={handleMouseOver}
            onMouseOut={handleMouseOut}
            onClick={() => goToProduct({ id: card.id, slug: card.meta.slug })}
            role="button"
            tabIndex={0}
            aria-label={card.meta?.title || "product"}
            onKeyDown={(e) => {
              if (e.key === "Enter")
                goToProduct({ id: card.id, slug: card.meta.slug });
            }}
            // داده‌های کمکی (اگر لازم شد در رویدادها بخونی)
            data-slug={card.meta.slug}
            data-collection={card.meta.collection}
            data-brand={card.meta.brand}
          >
            <img src={card.imgSrc} alt={card.meta?.title || `img${card.id}`} />
          </div>
        ))}
      </div>
    </section>
  );
}
