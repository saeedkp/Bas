import React, {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { gsap } from "gsap";

/* ---------------- Layout helpers ---------------- */
const Container = ({ children, className = "" }) => (
  <div className={`container-safe ${className}`}>{children}</div>
);

function SectionCard({ title, children, className = "" }) {
  return (
    <div className={`rounded-2xl bg-white shadow-soft p-5 md:p-6 ${className}`}>
      {title ? (
        <h3 className="text-lg md:text-xl font-semibold mb-4 text-charcoal">
          {title}
        </h3>
      ) : null}
      {children}
    </div>
  );
}

function Btn({ as = "button", className = "", ...props }) {
  const Comp = as;
  return (
    <Comp
      className={`inline-flex items-center justify-center px-5 py-3 rounded-full text-sm transition
      bg-brass text-white shadow-brass hover:bg-terra ${className}`}
      {...props}
    />
  );
}

/* ---------------- Data (editable) ---------------- */
const CATEGORIES = [
  { id: "general", label: "عمومی" },
  { id: "products", label: "محصولات" },
  { id: "orders", label: "خرید و سفارش" },
  { id: "shipping", label: "ارسال و تحویل" },
  { id: "care", label: "نصب و نگهداری" },
  { id: "showroom", label: "شوروم و مشاوره" },
];

const QA = [
  {
    id: "gen-1",
    cat: "general",
    q: "بیستون چه نوع متریال‌هایی ارائه می‌دهد؟",
    a: "تمرکز ما روی کاشی و سرامیک، سنگ‌های طبیعی/پرسلانی، شیرآلات و لوازم تکمیلی فضاهای معماری است. هر کالکشن شامل تنوع ابعاد، فینیش و رنگ‌بندی می‌شود.",
    tags: ["کالکشن", "محصولات"],
  },
  {
    id: "prod-1",
    cat: "products",
    q: "تفاوت فینیش براق، مات و برجسته چیست؟",
    a: "براق: بازتاب نور و جلوه لوکس. مات: بازتاب کمتر و حس مینیمال. برجسته: سطح با تکسچر برای تاکید بصری. انتخاب به سبک، کاربرد و نور فضا وابسته است.",
    tags: ["فینیش", "ظاهر"],
  },
  {
    id: "prod-2",
    cat: "products",
    q: "کاشی‌های مترو برای کدام فضاها مناسب‌اند؟",
    a: "کاشی‌های مترو سفید/رنگی برای دیوار آشپزخانه، سرویس و فضاهای معاصر بسیار محبوب‌اند؛ در ترکیب با بندکشی رنگی جلوه مدرن‌تری دارند.",
    tags: ["کاشی مترو", "دیوار"],
  },
  {
    id: "order-1",
    cat: "orders",
    q: "چطور سفارش ثبت کنم و پرداخت چگونه انجام می‌شود؟",
    a: "پس از انتخاب محصول در وب‌سایت یا شوروم، پیش‌فاکتور صادر می‌شود. پرداخت می‌تواند حضوری، کارت‌به‌کارت یا پرداخت امن آنلاین باشد.",
    tags: ["سفارش", "پرداخت"],
  },
  {
    id: "ship-1",
    cat: "shipping",
    q: "زمان آماده‌سازی و ارسال چقدر است؟",
    a: "با توجه به موجودی و مقصد، معمولاً ۲–۵ روز کاری. برای پروژه‌های بزرگ، برنامه زمان‌بندی ارسال مرحله‌ای تنظیم می‌شود.",
    tags: ["ارسال", "زمان‌بندی"],
  },
  {
    id: "care-1",
    cat: "care",
    q: "برای نگهداری سطوح براق چه نکاتی مهم است؟",
    a: "از شوینده‌های ملایمِ بدون اسید استفاده کنید، پس از شست‌وشو سطح را خشک کنید تا لکه آب نماند. برای خطوط بند، از برس نرم کمک بگیرید.",
    tags: ["نگهداری", "براق"],
  },
  {
    id: "care-2",
    cat: "care",
    q: "چه مقدار پرت (Waste) باید در سفارش لحاظ کنم؟",
    a: "عموماً ۵–۱۰٪ برای برش‌ها، شکستگی‌های احتمالی و رزرو. الگوهای پیچیده (مثلاً هِرینگ‌بون) پرت بالاتری نیاز دارند.",
    tags: ["پرت", "محاسبه"],
  },
  {
    id: "show-1",
    cat: "showroom",
    q: "چطور بازدید شوروم یا مشاوره طراحی رزرو کنم؟",
    a: "از طریق صفحه «رزرو مشاوره طراحی» زمان و نوع جلسه را انتخاب کنید. برای بازدید حضوری، نزدیک‌ترین شوروم را تعیین کنید.",
    tags: ["شوروم", "مشاوره"],
  },
];

/* ------------- Utilities ------------- */
const fuseText = (s) => (s || "").toLowerCase().trim();
const matches = (item, q) => {
  if (!q) return true;
  const t = fuseText(q);
  return (
    fuseText(item.q).includes(t) ||
    fuseText(item.a).includes(t) ||
    item.tags?.some((x) => fuseText(x).includes(t))
  );
};

/* ------------- Accordion item ------------- */
function AccordionItem({ open, q, a, onToggle, id }) {
  return (
    <div className="rounded-xl border border-g300 overflow-hidden bg-white">
      <button
        className="w-full flex items-center justify-between text-right px-4 py-3 gap-3 hover:bg-ceramic transition"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={`faq-panel-${id}`}
      >
        <span className="text-charcoal font-medium">{q}</span>
        <span
          className={`w-8 h-8 rounded-full border grid place-items-center shrink-0 transition
          ${
            open ? "border-brass bg-ceramic rotate-180" : "border-g300 bg-white"
          }`}
        >
          <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
            <path d="M7.41 8.59 12 13.17l4.59-4.58L18 10l-6 6-6-6z" />
          </svg>
        </span>
      </button>
      <div
        id={`faq-panel-${id}`}
        className={`px-4 pb-4 text-g700 leading-8 ${open ? "block" : "hidden"}`}
      >
        {a}
      </div>
    </div>
  );
}

/* ------------- Page ------------- */
export default function FAQPage() {
  const root = useRef(null);

  // UI state
  const [query, setQuery] = useState("");
  const [activeCat, setActiveCat] = useState("general");
  const [openIds, setOpenIds] = useState(() => new Set([QA[0].id])); // باز بودن اولین سؤال

  // انیمیشن ورود
  useLayoutEffect(() => {
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;
    const ctx = gsap.context(() => {
      gsap.from(".fq-head", {
        y: 16,
        opacity: 0,
        duration: reduce ? 0 : 0.7,
        ease: "power2.out",
        stagger: 0.06,
      });
      gsap.from(".fq-card", {
        y: 14,
        opacity: 0,
        duration: reduce ? 0 : 0.6,
        ease: "power2.out",
        stagger: 0.05,
        delay: reduce ? 0 : 0.05,
      });
    }, root);
    return () => ctx.revert();
  }, []);

  // فیلتر کردن پرسش‌ها
  const filtered = useMemo(() => {
    return QA.filter((x) => x.cat === activeCat && matches(x, query));
  }, [activeCat, query]);

  const toggle = (id) =>
    setOpenIds((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });

  const expandAll = () => setOpenIds(new Set(filtered.map((x) => x.id)));
  const collapseAll = () => setOpenIds(new Set());

  // پشتیبانی از هَش #id برای بازکردن مستقیم یک سؤال
  useEffect(() => {
    if (location.hash?.startsWith("#")) {
      const id = location.hash.slice(1);
      const exists = QA.find((x) => x.id === id);
      if (exists) {
        setActiveCat(exists.cat);
        setOpenIds(new Set([id]));
        setTimeout(
          () =>
            document
              .getElementById(`faq-panel-${id}`)
              ?.scrollIntoView({ behavior: "smooth" }),
          100
        );
      }
    }
    // eslint-disable-next-line
  }, []);

  // JSON-LD برای سئو
  const faqJsonLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: QA.map((x) => ({
        "@type": "Question",
        name: x.q,
        acceptedAnswer: { "@type": "Answer", text: x.a },
      })),
    }),
    []
  );

  return (
    <div ref={root} className="bg-ceramic min-h-[100dvh] font-pofak">
      {/* JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Header */}
      <header className="sticky top-0 z-40 bg-ceramic/70 backdrop-blur border-b border-g300">
        <Container className="py-3 flex items-center justify-between">
          <div className="fq-head flex items-center gap-3">
            <span className="w-9 h-9 rounded-full bg-charcoal" />
            <span className="font-semibold text-charcoal">سوالات متداول</span>
          </div>
          <a
            href="/"
            className="fq-head text-sm text-g700 hover:text-brass transition"
          >
            بازگشت به صفحه اصلی
          </a>
        </Container>
      </header>

      {/* Hero / Search */}
      <section className="relative overflow-hidden">
        <Container className="py-8 md:py-12">
          <div className="fq-head max-w-3xl">
            <h1 className="text-3xl md:text-4xl font-bold text-charcoal">
              پاسخ سوالات رایج
            </h1>
            <p className="mt-2 text-g700">
              اگر پرسش شما اینجا نیست، از پایین صفحه با ما در ارتباط باشید یا
              فرم تماس را پر کنید.
            </p>
          </div>

          <div className="fq-head mt-5 grid md:grid-cols-[1fr_.6fr] gap-3">
            <div className="rounded-xl bg-white shadow-soft p-3">
              <div className="flex items-center gap-2">
                <span className="w-9 h-9 rounded-lg bg-ceramic grid place-items-center text-g700">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                    <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79L20 21.5 21.5 20l-6-6zM9.5 14C7 14 5 12 5 9.5S7 5 9.5 5 14 7 14 9.5 12 14 9.5 14z" />
                  </svg>
                </span>
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="جستجو در سوالات…"
                  className="flex-1 bg-transparent outline-none text-sm text-charcoal"
                />
                {query && (
                  <button
                    className="text-sm text-g700 hover:text-brass"
                    onClick={() => setQuery("")}
                  >
                    پاک‌کردن
                  </button>
                )}
              </div>
            </div>
            <div className="rounded-xl bg-white shadow-soft p-3">
              <div className="flex gap-2 items-center justify-end">
                <button
                  onClick={expandAll}
                  className="px-4 py-2 rounded-full text-sm border border-g300 hover:border-brass transition bg-white"
                >
                  باز کردن همه
                </button>
                <button
                  onClick={collapseAll}
                  className="px-4 py-2 rounded-full text-sm border border-g300 hover:border-brass transition bg-white"
                >
                  بستن همه
                </button>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Body */}
      <main className="pb-12">
        <Container className="grid lg:grid-cols-[.8fr_1.2fr] gap-6">
          {/* Side: categories & tips */}
          <div className="space-y-6">
            <SectionCard title="دسته‌بندی‌ها" className="fq-card">
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((c) => {
                  const active = c.id === activeCat;
                  return (
                    <button
                      key={c.id}
                      onClick={() => setActiveCat(c.id)}
                      className={`px-4 py-2 rounded-full text-sm border transition
                      ${
                        active
                          ? "bg-brass text-white border-transparent shadow-brass"
                          : "bg-white text-charcoal border-g300 hover:border-brass"
                      }`}
                    >
                      {c.label}
                    </button>
                  );
                })}
              </div>
            </SectionCard>

            <SectionCard title="نکات سریع" className="fq-card">
              <ul className="text-sm text-g700 space-y-2 leading-7">
                <li>• برای پروژه‌های بزرگ، ۵–۱۰٪ پرت اضافه لحاظ کنید.</li>
                <li>• انتخاب فینیش متناسب با نور طبیعی فضا انجام شود.</li>
                <li>
                  • برای دیوار خیس (حمام)، جذب آب و گواهی استاندارد مهم است.
                </li>
                <li>
                  • قبل از نصب، بچ‌های مختلف را مخلوط کنید تا یکنواختی رنگ حفظ
                  شود.
                </li>
              </ul>
            </SectionCard>

            <SectionCard className="fq-card">
              <div className="rounded-2xl p-5 bg-gradient-to-tr from-[#C9A24A] via-[#D97B4E] to-[#2E5A88] text-white shadow-brass relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,.12),transparent_55%)]" />
                <h4 className="relative text-lg font-semibold mb-2">
                  سوالی بی‌پاسخ ماند؟
                </h4>
                <p className="relative text-sm text-white/90 leading-7">
                  از طریق فرم تماس با ما در ارتباط باشید یا رزرو مشاوره طراحی
                  بگذارید.
                </p>
                <div className="relative mt-4 flex gap-2 flex-wrap">
                  <a
                    href="/contact"
                    className="inline-flex px-5 py-3 rounded-full bg-white/95 text-[#2C2C2C] text-sm hover:bg-white transition shadow-soft"
                  >
                    فرم تماس
                  </a>
                  <a
                    href="/booking"
                    className="inline-flex px-5 py-3 rounded-full border border-white/85 text-white hover:bg-white/10 text-sm transition"
                  >
                    رزرو مشاوره
                  </a>
                </div>
              </div>
            </SectionCard>
          </div>

          {/* Main: FAQ list */}
          <SectionCard title="سوالات و پاسخ‌ها" className="fq-card">
            {filtered.length === 0 ? (
              <div className="text-sm text-g700">
                موردی با جستجوی شما یافت نشد.
              </div>
            ) : (
              <div className="space-y-3">
                {filtered.map((item) => (
                  <AccordionItem
                    key={item.id}
                    id={item.id}
                    q={item.q}
                    a={item.a}
                    open={openIds.has(item.id)}
                    onToggle={() => toggle(item.id)}
                  />
                ))}
              </div>
            )}

            {/* Quick contact under list */}
            <div className="mt-6 flex items-center justify-between rounded-xl border border-g300 p-4 bg-ceramic">
              <div className="text-sm text-g700">
                هنوز سوال دارید؟ تیم ما پاسخگوست.
              </div>
              <Btn as="a" href="/contact">
                ارتباط با ما
              </Btn>
            </div>
          </SectionCard>
        </Container>
      </main>

      {/* Footer */}
      <footer className="mt-10 py-8 border-t border-g300 text-sm text-g700 bg-ceramic">
        <Container className="flex items-center justify-between">
          <div>© {new Date().getFullYear()} Bistoon</div>
          <div className="flex gap-4">
            <a href="/downloads" className="hover:text-brass">
              دانلودها
            </a>
            <a href="/booking" className="hover:text-brass">
              رزرو مشاوره
            </a>
            <a href="/contact" className="hover:text-brass">
              تماس با ما
            </a>
          </div>
        </Container>
      </footer>
    </div>
  );
}
