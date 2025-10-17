import React, { useLayoutEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const Container = ({ children, className = "" }) => (
  <div className={`container-safe ${className}`}>{children}</div>
);

/* ---------------- Icons ---------------- */
const ViewToggleIcon = ({ list }) => (
  <span className="inline-block w-5 h-5 align-middle">
    {list ? (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
        <path d="M4 6h16v2H4zM4 11h16v2H4zM4 16h16v2H4z" />
      </svg>
    ) : (
      <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
        <path d="M3 3h8v8H3zM13 3h8v8h-8zM3 13h8v8H3zM13 13h8v8h-8z" />
      </svg>
    )}
  </span>
);

const ChevronDown = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
    <path d="M6.7 8.7 12 14l5.3-5.3 1.4 1.4L12 16.8 5.3 10.1z" />
  </svg>
);

/* ---------------- Demo Images ---------------- */
const IMAGES = {
  marble1:
    "https://images.pexels.com/photos/1457847/pexels-photo-1457847.jpeg?auto=compress&cs=tinysrgb&h=900",
  marble2:
    "https://images.pexels.com/photos/1457847/pexels-photo-1457847.jpeg?auto=compress&cs=tinysrgb&h=900",
  subway1:
    "https://images.pexels.com/photos/1457847/pexels-photo-1457847.jpeg?auto=compress&cs=tinysrgb&h=900",
  ceramic1:
    "https://images.pexels.com/photos/3815582/pexels-photo-3815582.jpeg?auto=compress&cs=tinysrgb&h=800",
  ceramic2:
    "https://images.pexels.com/photos/4009626/pexels-photo-4009626.jpeg?auto=compress&cs=tinysrgb&h=800",
  clay1:
    "https://images.pexels.com/photos/4705936/pexels-photo-4705936.jpeg?auto=compress&cs=tinysrgb&h=800",
  bath1:
    "https://images.pexels.com/photos/1457847/pexels-photo-1457847.jpeg?auto=compress&cs=tinysrgb&h=900",
  sink1:
    "https://images.pexels.com/photos/1866149/pexels-photo-1866149.jpeg?auto=compress&cs=tinysrgb&h=900",
  faucet1:
    "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&h=900",
};

/* ---------------- Badge helper ---------------- */
function badge(cls, text) {
  return (
    <span
      className={`px-2 py-1 rounded-full text-xs ${cls}`}
      style={{ whiteSpace: "nowrap" }}
    >
      {text}
    </span>
  );
}

/* ---------------- Filters Chips Group ---------------- */
function FilterGroup({ title, options, selected, onToggle }) {
  return (
    <div>
      <div className="mb-2 text-g700">{title}</div>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => {
          const active = selected.includes(o);
          return (
            <button
              key={o}
              onClick={() => onToggle(o)}
              className={`px-3 py-1 rounded-full border text-xs transition ${
                active
                  ? "bg-brass text-white border-transparent shadow-brass"
                  : "bg-white text-charcoal border-g300 hover:border-brass"
              }`}
            >
              {o}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ===================================================== */
/*                       COMPONENT                       */
/* ===================================================== */
export default function ProductsSection() {
  const root = useRef(null);
  const filterPanelRef = useRef(null);

  /* ---------- Categories ---------- */
  const categories = useMemo(
    () => [
      "کاشی و سرامیک",
      "چینی بهداشتی",
      "شیرآلات",
      "فلاش‌تانک",
      "کفشور",
      "هود",
      "گاز",
      "فر",
      "سینک",
      "روشویی / کابین",
      "آینه",
      "فول‌ست",
      "وان و جکوزی",
      "حوله‌خشک‌کن",
    ],
    []
  );

  const [activeCat, setActiveCat] = useState("کاشی و سرامیک");
  const [view, setView] = useState("grid"); // grid | list
  const [sort, setSort] = useState("newest");
  const [showFilters, setShowFilters] = useState(false);

  /* ---------- Demo products ---------- */
  const products = useMemo(
    () => [
      {
        id: 1,
        name: "سنگ رگه‌دار آنتیک",
        brand: "Bistoon",
        collection: "Marble Veins",
        surface: "براق",
        color: "طوسی-طلایی",
        size: "60×120",
        usage: "دیوار/کف داخلی",
        img: IMAGES.marble1,
      },
      {
        id: 2,
        name: "کاشی مترو سفید",
        brand: "Bistoon",
        collection: "Subway Classic",
        surface: "براق",
        color: "سفید",
        size: "10×20",
        usage: "دیوار آشپزخانه/حمام",
        img: IMAGES.subway1,
      },
      {
        id: 3,
        name: "تراکوتا دست‌ساز",
        brand: "Bistoon",
        collection: "Terracotta",
        surface: "مات",
        color: "خاکی",
        size: "20×20",
        usage: "دیوار/کف داخلی",
        img: IMAGES.clay1,
      },
      {
        id: 4,
        name: "سرامیک سنگی بافت‌دار",
        brand: "Bistoon",
        collection: "Textured Stone",
        surface: "برجسته",
        color: "طوسی",
        size: "60×60",
        usage: "کف تجاری/مسکونی",
        img: IMAGES.ceramic1,
      },
      {
        id: 5,
        name: "روشویی سنگی مدرن",
        brand: "Bistoon",
        collection: "Bath Line",
        surface: "مات",
        color: "سفید",
        size: "قطر 45",
        usage: "سرویس بهداشتی",
        img: IMAGES.bath1,
      },
      {
        id: 6,
        name: "سینک استیل مینیمال",
        brand: "Bistoon",
        collection: "Kitchen Steel",
        surface: "براق",
        color: "استیل",
        size: "50×80",
        usage: "آشپزخانه",
        img: IMAGES.sink1,
      },
      {
        id: 7,
        name: "شیرآلات کروم کلاسیک",
        brand: "Bistoon",
        collection: "Chrome Flow",
        surface: "براق",
        color: "کروم",
        size: "—",
        usage: "سرویس/آشپزخانه",
        img: IMAGES.faucet1,
      },
      {
        id: 8,
        name: "سرامیک مینرال مات",
        brand: "Bistoon",
        collection: "Mineral Matte",
        surface: "مات",
        color: "کرم سنگی",
        size: "80×80",
        usage: "کف داخلی",
        img: IMAGES.ceramic2,
      },
      {
        id: 9,
        name: "سنگ رگه‌دار روشن",
        brand: "Bistoon",
        collection: "Light Veins",
        surface: "براق",
        color: "کرم-طلایی",
        size: "60×120",
        usage: "دیوار/کف داخلی",
        img: IMAGES.marble2,
      },
    ],
    []
  );

  /* ---------- Animations ---------- */
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // section head
      gsap.from(".prod-head", {
        opacity: 0,
        y: 18,
        duration: 0.7,
        ease: "power2.out",
        scrollTrigger: { trigger: root.current, start: "top 85%", once: true },
      });
      // categories
      gsap.from(".cat-pill", {
        opacity: 0,
        y: 14,
        duration: 0.6,
        ease: "power2.out",
        stagger: 0.06,
        scrollTrigger: { trigger: root.current, start: "top 80%", once: true },
      });
      // cards
      gsap.from(".prod-card", {
        opacity: 0,
        y: 26,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: { trigger: root.current, start: "top 70%", once: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  /* ---------- Filters ---------- */
  const [filters, setFilters] = useState({
    designer: [],
    collection: [],
    color: [],
    size: [],
    material: [],
    finish: [],
    brand: [],
    usage: [],
  });

  const toggleFilter = (key, value) => {
    setFilters((f) => {
      const arr = new Set(f[key]);
      arr.has(value) ? arr.delete(value) : arr.add(value);
      return { ...f, [key]: [...arr] };
    });
  };

  const resetFilters = () =>
    setFilters({
      designer: [],
      collection: [],
      color: [],
      size: [],
      material: [],
      finish: [],
      brand: [],
      usage: [],
    });

  const selectedCount = Object.values(filters).reduce(
    (n, arr) => n + arr.length,
    0
  );

  // open/close animation for filter panel
  useLayoutEffect(() => {
    const el = filterPanelRef.current;
    if (!el) return;
    gsap.killTweensOf(el);
    if (showFilters) {
      gsap.fromTo(
        el,
        { height: 0, opacity: 0 },
        {
          height: "auto",
          opacity: 1,
          duration: 0.35,
          ease: "power2.out",
          onComplete: () => (el.style.height = "auto"),
        }
      );
    } else {
      gsap.to(el, {
        height: 0,
        opacity: 0,
        duration: 0.25,
        ease: "power2.inOut",
      });
    }
  }, [showFilters]);

  const sortOptions = [
    { value: "newest", label: "جدیدترین" },
    { value: "bestseller", label: "پرفروش‌ترین" },
    { value: "cheap", label: "ارزان‌ترین" },
    { value: "expensive", label: "گران‌ترین" },
  ];

  return (
    <section ref={root} id="products" className="py-20 bg-ceramic">
      <Container>
        {/* Head */}
        <div className="prod-head flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-semibold text-charcoal">
            محصولات منتخب
          </h2>
          <a
            href="/products"
            className="text-medblue text-sm hover:text-brass transition"
          >
            مشاهده همه
          </a>
        </div>

        {/* Category Strip */}
        <div className="no-scrollbar overflow-x-auto -mx-4 px-4 mb-4">
          <div className="flex gap-3 min-w-max">
            {categories.map((c) => {
              const active = activeCat === c;
              return (
                <button
                  key={c}
                  className={`cat-pill px-4 py-2 rounded-full text-sm border transition whitespace-nowrap ${
                    active
                      ? "bg-brass text-white border-transparent shadow-brass"
                      : "bg-white text-charcoal border-g300 hover:border-brass"
                  }`}
                  onClick={() => setActiveCat(c)}
                >
                  {c}
                </button>
              );
            })}
          </div>
        </div>

        {/* Top Toolbar: Filters toggle + sort + view */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowFilters((s) => !s)}
              aria-expanded={showFilters}
              className="
                px-4 py-2 rounded-lg bg-white border border-g300 text-sm flex items-center gap-2
                hover:border-brass transition
              "
            >
              {/* filter icon */}
              <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
                <path d="M3 5h18v2H3zm4 6h10v2H7zm3 6h4v2h-4z" />
              </svg>
              فیلترها
              {selectedCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-5 h-5 px-2 rounded-full bg-brass text-white text-xs">
                  {selectedCount}
                </span>
              )}
              <span
                className={`transition-transform ${
                  showFilters ? "rotate-180" : ""
                }`}
              >
                <ChevronDown />
              </span>
            </button>

            {/* quick demo chips (click opens panel) */}
            <div
              onClick={() => setShowFilters(true)}
              className="hidden md:flex flex-wrap items-center gap-2 cursor-pointer select-none"
              title="نمایش فیلترها"
            >
              {badge(
                "bg-g300/60 text-charcoal hover:bg-brass hover:text-white transition",
                "سطح"
              )}
              {badge(
                "bg-g300/60 text-charcoal hover:bg-brass hover:text-white transition",
                "رنگ"
              )}
              {badge(
                "bg-g300/60 text-charcoal hover:bg-brass hover:text-white transition",
                "ابعاد"
              )}
              {badge(
                "bg-g300/60 text-charcoal hover:bg-brass hover:text-white transition",
                "کاربرد"
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="appearance-none pl-8 pr-3 py-2 rounded-lg bg-white border border-g300 text-sm"
              >
                {sortOptions.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
              <span className="absolute left-2 top-1/2 -translate-y-1/2 text-g700">
                <ChevronDown />
              </span>
            </div>

            <button
              className="px-3 py-2 rounded-lg bg-white border border-g300 text-sm flex items-center gap-2 hover:border-brass transition"
              onClick={() => setView(view === "grid" ? "list" : "grid")}
              aria-label="تغییر نما"
            >
              <ViewToggleIcon list={view === "list"} />
              {view === "grid" ? "گرید" : "لیست"}
            </button>
          </div>
        </div>

        {/* Collapsible Filter Panel (hidden by default) */}
        <div
          ref={filterPanelRef}
          className="overflow-hidden will-change-[height,opacity]"
          style={{ height: 0, opacity: 0 }}
        >
          <div className="rounded-2xl border border-g300 bg-white p-5 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-charcoal font-medium">فیلتر هوشمند</h4>
              <div className="flex items-center gap-2">
                {selectedCount > 0 && (
                  <span className="text-xs text-g700">
                    {" "}
                    {selectedCount} انتخاب شده
                  </span>
                )}
                <button
                  className="text-sm text-medblue hover:text-brass"
                  onClick={resetFilters}
                >
                  پاکسازی فیلترها
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-4 gap-4 text-sm">
              <FilterGroup
                title="سطح"
                options={["مات", "براق", "برجسته"]}
                selected={filters.finish}
                onToggle={(v) => toggleFilter("finish", v)}
              />
              <FilterGroup
                title="کاربرد"
                options={["کف", "دیوار", "نما"]}
                selected={filters.usage}
                onToggle={(v) => toggleFilter("usage", v)}
              />
              <FilterGroup
                title="رنگ"
                options={["سفید", "طوسی", "کرم", "خاکی", "کروم/استیل"]}
                selected={filters.color}
                onToggle={(v) => toggleFilter("color", v)}
              />
              <FilterGroup
                title="ابعاد"
                options={["10×20", "20×20", "60×60", "60×120", "80×80"]}
                selected={filters.size}
                onToggle={(v) => toggleFilter("size", v)}
              />
            </div>
          </div>
        </div>

        {/* Products */}
        {view === "grid" ? (
          <div className="grid md:grid-cols-3 gap-6">
            {products.map((p) => (
              <article
                key={p.id}
                className="prod-card group overflow-hidden rounded-2xl bg-white shadow-soft transition-shadow hover:shadow-[0_14px_40px_rgba(0,0,0,.10)]"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 will-change-transform select-none pointer-events-none"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(44,44,44,.35)] to-transparent opacity-0 group-hover:opacity-100 transition" />
                </div>
                <div className="p-5 space-y-2">
                  <h3 className="text-lg text-charcoal">{p.name}</h3>
                  <p className="text-sm text-g500">
                    {p.brand} • {p.collection}
                  </p>
                  <div className="flex flex-wrap gap-2 pt-2 text-xs">
                    {badge("bg-g300/60 text-charcoal", p.surface)}
                    {badge("bg-g300/60 text-charcoal", p.color)}
                    {badge("bg-g300/60 text-charcoal", p.size)}
                    {badge("bg-g300/60 text-charcoal", p.usage)}
                  </div>
                  <div className="pt-3">
                    <a
                      className="inline-block px-4 py-2 rounded-full bg-brass text-white text-sm shadow-brass hover:bg-terra transition"
                      href="#"
                    >
                      مشاهده جزئیات
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {products.map((p) => (
              <article
                key={p.id}
                className="prod-card flex gap-4 bg-white rounded-2xl shadow-soft overflow-hidden transition-shadow hover:shadow-[0_14px_40px_rgba(0,0,0,.10)]"
              >
                <div className="w-48 shrink-0">
                  <img
                    src={p.img}
                    alt={p.name}
                    className="w-48 h-36 object-cover select-none pointer-events-none"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 flex-1">
                  <h3 className="text-lg text-charcoal">{p.name}</h3>
                  <p className="text-sm text-g500 mt-1">
                    {p.brand} • {p.collection}
                  </p>
                  <p className="text-sm text-g700 mt-2">
                    سطح: {p.surface} • رنگ: {p.color} • ابعاد: {p.size} •
                    کاربرد: {p.usage}
                  </p>
                </div>
                <div className="p-4 flex items-center">
                  <a
                    className="px-4 py-2 rounded-full bg-brass text-white text-sm shadow-brass hover:bg-terra transition"
                    href="#"
                  >
                    مشاهده
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
}
