import React, { useMemo, useRef, useState, useLayoutEffect } from "react";
import { gsap } from "gsap";
import PROJECTS from "../data/projects";
import BeforeAfter from "../components/BeforeAfter";

const Container = ({ children, className = "" }) => (
  <div className={`container-safe ${className}`}>{children}</div>
);

function Pill({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full text-sm border transition whitespace-nowrap
      ${
        active
          ? "bg-brass text-white border-transparent shadow-brass"
          : "bg-white text-charcoal border-g300 hover:border-brass"
      }`}
    >
      {children}
    </button>
  );
}

function CardMosaic({ item }) {
  // کارت: اگر before/after دارد، از کامپوننت استفاده می‌کنیم
  const hasBA = !!(item.before && item.after);
  return (
    <a
      href={`/project/${item.slug}`}
      className="group block rounded-2xl overflow-hidden bg-white border border-g300 hover:border-brass transition shadow-soft"
    >
      <div className={`overflow-hidden ${hasBA ? "" : "aspect-[4/3]"}`}>
        {hasBA ? (
          <BeforeAfter
            before={item.before}
            after={item.after}
            alt={item.title}
          />
        ) : (
          <img
            src={item.cover}
            alt={item.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            loading="lazy"
          />
        )}
      </div>
      <div className="p-4 space-y-1">
        <div className="text-charcoal font-medium">{item.title}</div>
        <div className="text-sm text-g700">
          {item.spaceType} • {item.style} • {item.designer}
        </div>
        <div className="pt-1 flex flex-wrap gap-2">
          {item.tags?.slice(0, 2).map((t) => (
            <span
              key={t}
              className="px-2 py-1 rounded-full text-xs bg-ceramic border border-g300"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
}

export default function InspirationPage() {
  const root = useRef(null);

  const spaceTypes = useMemo(
    () => ["همه", ...Array.from(new Set(PROJECTS.map((p) => p.spaceType)))],
    []
  );
  const styles = useMemo(
    () => ["همه", ...Array.from(new Set(PROJECTS.map((p) => p.style)))],
    []
  );
  const brands = useMemo(
    () => ["همه", ...Array.from(new Set(PROJECTS.map((p) => p.brand)))],
    []
  );
  const designers = useMemo(
    () => ["همه", ...Array.from(new Set(PROJECTS.map((p) => p.designer)))],
    []
  );

  const [f, setF] = useState({
    space: "همه",
    style: "همه",
    brand: "همه",
    designer: "همه",
    q: "",
  });

  const filtered = useMemo(() => {
    const q = f.q.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      const s1 = f.space === "همه" || p.spaceType === f.space;
      const s2 = f.style === "همه" || p.style === f.style;
      const s3 = f.brand === "همه" || p.brand === f.brand;
      const s4 = f.designer === "همه" || p.designer === f.designer;
      const s5 =
        !q ||
        [p.title, p.excerpt, p.tags?.join(" ")]
          .join(" ")
          .toLowerCase()
          .includes(q);
      return s1 && s2 && s3 && s4 && s5;
    });
  }, [f]);

  useLayoutEffect(() => {
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;
    const ctx = gsap.context(() => {
      gsap.from(".in-head", {
        y: 16,
        opacity: 0,
        duration: reduce ? 0 : 0.7,
        ease: "power2.out",
        stagger: 0.06,
      });
      gsap.from(".in-card", {
        y: 14,
        opacity: 0,
        duration: reduce ? 0 : 0.6,
        ease: "power2.out",
        stagger: 0.05,
        delay: reduce ? 0 : 0.05,
      });
    }, root);
    return () => ctx.revert();
  }, [filtered]);

  return (
    <div ref={root} className="bg-ceramic min-h-[100dvh] font-pofak">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-ceramic/70 backdrop-blur border-b border-g300">
        <Container className="py-3 flex items-center justify-between">
          <div className="in-head flex items-center gap-3">
            <span className="w-9 h-9 rounded-full bg-charcoal" />
            <span className="font-semibold text-charcoal">فضای الهام</span>
          </div>
          <a href="/" className="in-head text-sm text-g700 hover:text-brass">
            بازگشت
          </a>
        </Container>
      </header>

      {/* Hero + Filters */}
      <section className="py-8 md:py-12">
        <Container className="space-y-5">
          <div className="in-head max-w-3xl">
            <h1 className="text-3xl md:text-4xl font-bold text-charcoal">
              Inspiration Gallery (Lookbook)
            </h1>
            <p className="mt-2 text-g700">
              انتخاب فضا، سبک و طراح—به‌همراه قبل/بعد و لینک مستقیم به محصولات.
            </p>
          </div>

          {/* Filters */}
          <div className="in-head rounded-2xl bg-white shadow-soft p-4">
            <div className="grid lg:grid-cols-[1fr_1fr_1fr_1fr] gap-3">
              <div className="no-scrollbar overflow-x-auto">
                <div className="flex gap-2 min-w-max">
                  {spaceTypes.map((x) => (
                    <Pill
                      key={x}
                      active={f.space === x}
                      onClick={() => setF({ ...f, space: x })}
                    >
                      {x}
                    </Pill>
                  ))}
                </div>
              </div>
              <div className="no-scrollbar overflow-x-auto">
                <div className="flex gap-2 min-w-max">
                  {styles.map((x) => (
                    <Pill
                      key={x}
                      active={f.style === x}
                      onClick={() => setF({ ...f, style: x })}
                    >
                      {x}
                    </Pill>
                  ))}
                </div>
              </div>
              <div className="no-scrollbar overflow-x-auto">
                <div className="flex gap-2 min-w-max">
                  {brands.map((x) => (
                    <Pill
                      key={x}
                      active={f.brand === x}
                      onClick={() => setF({ ...f, brand: x })}
                    >
                      {x}
                    </Pill>
                  ))}
                </div>
              </div>
              <div className="no-scrollbar overflow-x-auto">
                <div className="flex gap-2 min-w-max">
                  {designers.map((x) => (
                    <Pill
                      key={x}
                      active={f.designer === x}
                      onClick={() => setF({ ...f, designer: x })}
                    >
                      {x}
                    </Pill>
                  ))}
                </div>
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <input
                value={f.q}
                onChange={(e) => setF({ ...f, q: e.target.value })}
                placeholder="جستجو در پروژه‌ها…"
                className="flex-1 rounded-xl border border-g300 px-3 py-2 text-sm bg-white"
              />
              {f.q && (
                <button
                  className="text-sm text-g700 hover:text-brass"
                  onClick={() => setF({ ...f, q: "" })}
                >
                  پاک‌کردن
                </button>
              )}
            </div>
          </div>
        </Container>
      </section>

      {/* Mosaic Grid */}
      <section className="pb-12">
        <Container>
          {filtered.length === 0 ? (
            <div className="text-sm text-g700">
              پروژه‌ای با این فیلترها پیدا نشد.
            </div>
          ) : (
            <div
              className="
                columns-1 sm:columns-2 lg:columns-3 gap-6
                [column-fill:_balance]
              "
            >
              {filtered.map((p) => (
                <div key={p.id} className="mb-6 break-inside-avoid in-card">
                  <CardMosaic item={p} />
                </div>
              ))}
            </div>
          )}
        </Container>
      </section>

      {/* Footer */}
      <footer className="mt-4 py-8 border-t border-g300 text-sm text-g700 bg-ceramic">
        <Container className="flex items-center justify-between">
          <div>© {new Date().getFullYear()} Bistoon</div>
          <div className="flex gap-4">
            <a href="/booking" className="hover:text-brass">
              رزرو مشاوره
            </a>
            <a href="/contact" className="hover:text-brass">
              تماس با ما
            </a>
            <a href="/faq" className="hover:text-brass">
              سوالات متداول
            </a>
          </div>
        </Container>
      </footer>
    </div>
  );
}
