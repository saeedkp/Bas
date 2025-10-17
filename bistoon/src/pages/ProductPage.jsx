// src/pages/ProductPage.jsx
import React, {
  useMemo,
  useLayoutEffect,
  useRef,
  useState,
  useEffect,
} from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import products from "../components/products";
import { gsap } from "gsap";

/* ---------- Helpers ---------- */
function parseDimToMeters(dimStr) {
  if (!dimStr || !dimStr.includes("×")) return { w: 0, h: 0, sqm: 0 };
  const [wcm, hcm] = dimStr
    .split("×")
    .map((x) => parseFloat(x.replace(/[^\d.]/g, "")));
  const w = (wcm || 0) / 100;
  const h = (hcm || 0) / 100;
  return { w, h, sqm: +(w * h).toFixed(4) };
}
function getRelated(collection, slug) {
  return products
    .filter((p) => p.collection === collection && p.slug !== slug)
    .slice(0, 6);
}
const Chip = ({ children }) => (
  <span className="inline-flex items-center rounded-full border border-g300 px-3 py-1 text-sm text-g700">
    {children}
  </span>
);
const Breadcrumbs = ({ title }) => (
  <nav className="container-safe py-4 text-sm text-g700">
    <ol className="flex gap-2 items-center">
      <li>
        <Link className="hover:text-brass" to="/">
          خانه
        </Link>
      </li>
      <li className="opacity-60">/</li>
      <li>
        <Link className="hover:text-brass" to="/products">
          محصولات
        </Link>
      </li>
      <li className="opacity-60">/</li>
      <li className="text-charcoal">{title}</li>
    </ol>
  </nav>
);

/* ---------- Color Swatches ---------- */
const DEFAULT_SWATCHES = [
  { name: "سفید", hex: "#FFFFFF" },
  { name: "طوسی", hex: "#B8B8B8" },
  { name: "کرم", hex: "#E7DCCB" },
  { name: "خاکی", hex: "#C39B7B" },
  { name: "مشکی", hex: "#1E1E1E" },
];
function normalizeProductColors(list = []) {
  const map = {
    سفید: "#FFFFFF",
    طوسی: "#B8B8B8",
    "کرم سنگی": "#E7DCCB",
    کرم: "#E7DCCB",
    خاکی: "#C39B7B",
    "کروم/استیل": "#C0C0C0",
    مشکی: "#1E1E1E",
    طلایی: "#C9A24A",
  };
  return list
    .map((label) => ({ name: label, hex: map[label] || "#CCCCCC" }))
    .slice(0, 6);
}
const Swatch = ({ item, selected, onSelect }) => (
  <button
    type="button"
    onClick={() => onSelect(item)}
    className={`group relative w-8 h-8 rounded-full ring-2 transition
      ${
        selected?.name === item.name
          ? "ring-brass"
          : "ring-g300 hover:ring-brass"
      }`}
    aria-label={item.name}
    title={item.name}
  >
    <span
      className="absolute inset-0 rounded-full"
      style={{
        backgroundColor: item.hex,
        boxShadow: "inset 0 0 0 1px rgba(0,0,0,.06)",
      }}
    />
  </button>
);

/* ===================================================== */
export default function ProductPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const product = useMemo(() => products.find((p) => p.slug === slug), [slug]);

  const gallery = useMemo(() => {
    if (!product) return [];
    // اگر چند تصویر در دیتای محصول داری، این آرایه را با همان‌ها پر کن
    const base = product.imgSrc;
    // اسلاید نمونه (۴ تصویر یکسان تا زمانی‌که دیتای چندعکس بیاد)
    return [base, base, base, base];
  }, [product]);

  // Slider state
  const [idx, setIdx] = useState(0);
  const next = () => setIdx((i) => (i + 1) % gallery.length);
  const prev = () => setIdx((i) => (i - 1 + gallery.length) % gallery.length);
  const go = (i) => setIdx(i);

  // Variants + UI
  const [selectedDim, setSelectedDim] = useState(
    product?.dimensions?.[0] || ""
  );
  const [selectedFinish, setSelectedFinish] = useState(
    product?.finish?.[0] || ""
  );
  const swatchPool = useMemo(() => {
    const normalized = normalizeProductColors(product?.colors || []);
    const byName = new Map();
    [...DEFAULT_SWATCHES, ...normalized].forEach((c) => byName.set(c.name, c));
    return Array.from(byName.values()).slice(0, 6);
  }, [product]);
  const [selectedSwatch, setSelectedSwatch] = useState(swatchPool[0] || null);

  // Calculator
  const [area, setArea] = useState("");
  const [packSQM, setPackSQM] = useState("1");
  const dimMeta = parseDimToMeters(selectedDim);
  const suggestedTiles = useMemo(() => {
    const A = parseFloat(area || "0");
    if (!A || !dimMeta.sqm) return 0;
    return Math.ceil(A / dimMeta.sqm);
  }, [area, dimMeta.sqm]);
  const suggestedBoxes = useMemo(() => {
    const A = parseFloat(area || "0");
    const pack = parseFloat(packSQM || "0");
    if (!A || !pack) return 0;
    return Math.ceil(A / pack);
  }, [area, packSQM]);

  const related = useMemo(
    () => (product ? getRelated(product.collection, product.slug) : []),
    [product]
  );

  // GSAP intro
  const root = useRef(null);
  useLayoutEffect(() => {
    if (!root.current) return;
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;
    const ctx = gsap.context(() => {
      gsap.from(".p-hero", {
        opacity: 0,
        y: 18,
        duration: reduce ? 0 : 0.6,
        ease: "power2.out",
      });
      gsap.from(".p-spec", {
        opacity: 0,
        y: 16,
        duration: reduce ? 0 : 0.55,
        ease: "power2.out",
        stagger: 0.05,
        delay: 0.05,
      });
      gsap.from(".p-related", {
        opacity: 0,
        y: 14,
        duration: reduce ? 0 : 0.5,
        ease: "power2.out",
        delay: 0.08,
      });
    }, root);
    return () => ctx.revert();
  }, []);

  // Scroll top when slug changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [slug]);

  if (!product) {
    return (
      <div className="container-safe py-20 text-center">
        <h1 className="text-2xl font-semibold mb-4">محصول یافت نشد</h1>
        <button
          className="px-5 py-2 rounded-full bg-brass text-white hover:bg-terra transition"
          onClick={() => navigate("/products")}
        >
          بازگشت به لیست محصولات
        </button>
      </div>
    );
  }

  return (
    <div ref={root} className="font-pofak bg-ceramic">
      <Breadcrumbs title={product.title} />

      {/* هدر محصول */}
      <section className="container-safe p-hero pb-10 pt-2">
        {/* Layout جدید: اسلایدر جمع‌وجور + اطلاعات کنار هم */}
        <div className="grid lg:grid-cols-12 gap-8">
          {/* GALLERY COLUMN (جمع‌وجور) */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl overflow-hidden bg-white shadow-soft p-3">
              {/* Main frame */}
              <div className="relative rounded-xl overflow-hidden bg-ceramic">
                <img
                  src={gallery[idx]}
                  alt={`${product.title}-${idx + 1}`}
                  className="w-full h-[320px] md:h-[420px] object-cover select-none pointer-events-none transition-transform duration-500"
                />
                {/* Controls */}
                <button
                  onClick={prev}
                  className="absolute top-1/2 -translate-y-1/2 right-3 grid place-items-center w-9 h-9 rounded-full bg-charcoal/70 text-ceramic hover:bg-charcoal transition"
                  aria-label="قبلی"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                    <path d="M15.41 7.41 14 6l-6 6 6 6 1.41-1.41L10.83 12z" />
                  </svg>
                </button>
                <button
                  onClick={next}
                  className="absolute top-1/2 -translate-y-1/2 left-3 grid place-items-center w-9 h-9 rounded-full bg-charcoal/70 text-ceramic hover:bg-charcoal transition"
                  aria-label="بعدی"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                    <path d="m10 6-1.41 1.41L13.17 12l-4.58 4.59L10 18l6-6z" />
                  </svg>
                </button>
                {/* Index badge */}
                <div className="absolute bottom-3 left-3 text-xs bg-black/40 text-white px-2 py-1 rounded-md">
                  {idx + 1} / {gallery.length}
                </div>
              </div>

              {/* Thumbnails */}
              <div className="mt-3 grid grid-cols-4 gap-2">
                {gallery.map((g, i) => (
                  <button
                    key={i}
                    className={`group rounded-lg overflow-hidden border transition
                      ${
                        i === idx
                          ? "border-brass"
                          : "border-g300 hover:border-brass"
                      }`}
                    onClick={() => go(i)}
                    aria-label={`نمایش تصویر ${i + 1}`}
                  >
                    <img
                      src={g}
                      alt={`thumb-${i}`}
                      className="w-full h-20 object-cover"
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* INFO COLUMN */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-white shadow-soft p-6 flex flex-col gap-6">
              <div>
                <h1 className="text-2xl md:text-3xl font-semibold text-charcoal">
                  {product.title}
                </h1>
                <p className="mt-2 text-g700">
                  کلکسیون{" "}
                  <span className="font-medium text-charcoal">
                    {product.collection}
                  </span>{" "}
                  — برند {product.brand}
                </p>
              </div>

              {/* Variants */}
              <div className="space-y-6">
                {/* ابعاد */}
                <div className="p-spec">
                  <div className="mb-2 text-g700">ابعاد</div>
                  <div className="flex flex-wrap gap-2">
                    {product.dimensions?.map((d) => (
                      <button
                        key={d}
                        onClick={() => setSelectedDim(d)}
                        className={`px-3 py-2 rounded-lg border text-sm transition
                          ${
                            selectedDim === d
                              ? "border-brass bg-ceramic"
                              : "border-g300 hover:border-brass"
                          }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
                {/* فینیش */}
                <div className="p-spec">
                  <div className="mb-2 text-g700">فینیش</div>
                  <div className="flex flex-wrap gap-2">
                    {product.finish?.map((f) => (
                      <button
                        key={f}
                        onClick={() => setSelectedFinish(f)}
                        className={`px-3 py-2 rounded-lg border text-sm transition
                          ${
                            selectedFinish === f
                              ? "border-brass bg-ceramic"
                              : "border-g300 hover:border-brass"
                          }`}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>
                {/* رنگ (سواچ) */}
                <div className="p-spec">
                  <div className="mb-3 text-g700 flex items-center gap-2">
                    رنگ
                    {selectedSwatch && (
                      <span
                        className="inline-flex items-center gap-2 text-xs text-g700"
                        title={selectedSwatch.name}
                      >
                        <span
                          className="inline-block w-3.5 h-3.5 rounded-full ring-1 ring-black/10"
                          style={{ backgroundColor: selectedSwatch.hex }}
                        />
                        {selectedSwatch.name}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-3 flex-wrap">
                    {swatchPool.map((s) => (
                      <Swatch
                        key={s.name}
                        item={s}
                        selected={selectedSwatch}
                        onSelect={setSelectedSwatch}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Info chips */}
              <div className="flex flex-wrap gap-2 p-spec">
                <Chip>{product.material}</Chip>
                {product.usage?.map((u) => (
                  <Chip key={u}>{u}</Chip>
                ))}
                {product.designer && <Chip>طراح: {product.designer}</Chip>}
              </div>

              {/* Calculator */}
              <div className="rounded-2xl border border-g300 p-4 space-y-3 p-spec bg-ceramic">
                <div className="text-g700">محاسبه‌گر متراژ</div>
                <div className="grid sm:grid-cols-3 gap-3">
                  <div className="flex flex-col">
                    <label className="text-sm text-g700 mb-1">
                      مساحت فضا (m²)
                    </label>
                    <input
                      className="rounded-lg border border-g300 px-3 py-2 bg-white"
                      placeholder="مثلاً 24"
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      inputMode="decimal"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-sm text-g700 mb-1">
                      پوشش هر کارتن (m²)
                    </label>
                    <input
                      className="rounded-lg border border-g300 px-3 py-2 bg-white"
                      placeholder="مثلاً 1"
                      value={packSQM}
                      onChange={(e) => setPackSQM(e.target.value)}
                      inputMode="decimal"
                    />
                  </div>
                  <div className="flex flex-col">
                    <label className="text-sm text-g700 mb-1">
                      ابعاد انتخاب‌شده
                    </label>
                    <div className="rounded-lg border border-g300 px-3 py-2 bg-white">
                      {selectedDim || "-"}
                    </div>
                  </div>
                </div>
                <div className="flex gap-4 text-sm">
                  <div className="text-charcoal">
                    تعداد تقریبی تایل:{" "}
                    <span className="font-semibold">{suggestedTiles || 0}</span>
                  </div>
                  <div className="text-charcoal">
                    تعداد تقریبی کارتن:{" "}
                    <span className="font-semibold">{suggestedBoxes || 0}</span>
                  </div>
                </div>
                <div className="text-xs text-g700">
                  نکته: در سفارش نهایی ۵–۱۰٪ پرت در نظر بگیرید.
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-wrap gap-3">
                <button className="group px-5 py-3 rounded-full bg-brass text-white text-sm shadow-brass hover:bg-terra transition relative overflow-hidden">
                  <span className="relative z-10">رزرو مشاوره طراحی</span>
                  <span className="pointer-events-none absolute inset-0 -skew-x-12 translate-x-[-130%] bg-white/35 group-hover:translate-x-[130%] transition-transform duration-700" />
                </button>
                <button className="px-5 py-3 rounded-full border border-g300 hover:border-brass transition text-sm">
                  سفارش نمونه
                </button>
                <button className="px-5 py-3 rounded-full border border-g300 hover:border-brass transition text-sm">
                  افزودن به علاقه‌مندی
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* مشخصات فنی */}
      <section className="container-safe p-spec pb-8">
        <div className="rounded-2xl border border-g300 p-5 bg-white">
          <h3 className="text-xl font-semibold mb-4 text-charcoal">
            مشخصات فنی
          </h3>
          <div className="grid md:grid-cols-2 gap-4 text-g700">
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-g300 pb-2">
                <span>برند</span>
                <span className="text-charcoal">{product.brand}</span>
              </div>
              <div className="flex items-center justify-between border-b border-g300 pb-2">
                <span>کلکسیون</span>
                <span className="text-charcoal">{product.collection}</span>
              </div>
              {product.designer && (
                <div className="flex items-center justify-between border-b border-g300 pb-2">
                  <span>طراح</span>
                  <span className="text-charcoal">{product.designer}</span>
                </div>
              )}
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between border-b border-g300 pb-2">
                <span>جنس</span>
                <span className="text-charcoal">{product.material}</span>
              </div>
              <div className="flex items-center justify-between border-b border-g300 pb-2">
                <span>فینیش</span>
                <span className="text-charcoal">
                  {product.finish?.join("، ")}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>کاربرد</span>
                <span className="text-charcoal">
                  {product.usage?.join("، ")}
                </span>
              </div>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <button className="px-4 py-2 rounded-lg bg-medblue text-white hover:bg-brass hover:text-charcoal transition">
              دانلود دیتاشیت PDF
            </button>
            <button className="px-4 py-2 rounded-lg border border-g300 hover:border-brass transition">
              مشاهده پروژه‌های مرتبط
            </button>
          </div>
        </div>
      </section>

      {/* محصولات مرتبط */}
      {related.length > 0 && (
        <section className="container-safe p-related py-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl md:text-2xl font-semibold text-charcoal">
              محصولات مرتبط
            </h3>
            <Link
              to="/products"
              className="text-medblue text-sm hover:text-brass transition"
            >
              مشاهده همه
            </Link>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((r) => (
              <Link
                key={r.id}
                to={`/product/${r.slug}`}
                className="group rounded-2xl overflow-hidden border border-g300 hover:border-brass transition bg-white shadow-soft"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={r.imgSrc}
                    alt={r.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[rgba(44,44,44,.25)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-4">
                  <div className="text-charcoal font-medium">{r.title}</div>
                  <div className="text-sm text-g700 mt-1">
                    {r.collection} — {r.brand}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="container-safe pt-8 pb-14 text-center text-g700">
        برای رزرو مشاوره طراحی یا بازدید شوروم با ما در ارتباط باشید.
      </div>
    </div>
  );
}
