// src/pages/VirtualShowroomPage.jsx
import React, {
  useLayoutEffect,
  useRef,
  useState,
  useMemo,
  useEffect,
} from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const Container = ({ children, className = "" }) => (
  <div className={`container-safe ${className}`}>{children}</div>
);

/* ----------------------- تصاویر مطمئن ----------------------- */
const gallery = [
  "https://www.iranceramco.com/images/com_hikashop/upload/thumbnails/370x370f/viktori.webp",
  "https://www.iranceramco.com/images/com_hikashop/upload/thumbnails/280x280f/matina.webp",
  "https://www.iranceramco.com/images/com_hikashop/upload/thumbnails/280x280f/cabana_meshki.webp",
  "https://www.iranceramco.com/images/com_hikashop/upload/thumbnails/280x280f/fidenza_qavee.webp",
  "https://www.iranceramco.com/images/com_hikashop/upload/thumbnails/280x280f/fidenza_tosi_tre.webp",
];

const products = [
  {
    id: 1,
    slug: "marble-vein-nero-60x120",
    title: "سنگ رگه‌دار نِرو 60×120",
    img: "https://www.iranceramco.com/images/com_hikashop/upload/thumbnails/370x370f/viktori.webp",
    brief: "رگه‌های طلایی لوکس؛ مناسب فضاهای معمارانه و مینیمال",
    tags: ["Porcelain", "براق/پولیش", "کف/دیوار"],
    hotspot: { x: "28%", y: "62%" },
  },
  {
    id: 2,
    slug: "terracotta-warm-30x90",
    title: "تراکوتا گرم 30×90",
    img: "https://www.iranceramco.com/images/com_hikashop/upload/thumbnails/280x280f/matina.webp",
    brief: "گرمای سفال برای فضاهای صمیمی؛ بافت طبیعی و رنگ آجری",
    tags: ["Ceramic", "مات/تکسچر", "دیوار/بک‌اسپلش"],
    hotspot: { x: "62%", y: "48%" },
  },
  {
    id: 3,
    slug: "subway-glossy-white-10x20",
    title: "مترو سفید براق 10×20",
    img: "https://www.iranceramco.com/images/com_hikashop/upload/thumbnails/280x280f/cabana_meshki.webp",
    brief: "سفید براق مدرن؛ انتخاب رایج فضاهای معاصر شهری",
    tags: ["Ceramic", "براق", "دیوار/حمام"],
    hotspot: { x: "76%", y: "30%" },
  },
  {
    id: 4,
    slug: "fidenza-taupe-60x60",
    title: "فیدنزا تاوپ 60×60",
    img: "https://www.iranceramco.com/images/com_hikashop/upload/thumbnails/280x280f/fidenza_qavee.webp",
    brief: "مینیمال و مقاوم؛ انتخابی عالی برای کف پرتردد",
    tags: ["Porcelain", "مات", "کف/فضای عمومی"],
    hotspot: { x: "44%", y: "38%" },
  },
  {
    id: 5,
    slug: "fidenza-grey-30x60",
    title: "فیدنزا خاکستری 30×60",
    img: "https://www.iranceramco.com/images/com_hikashop/upload/thumbnails/280x280f/fidenza_tosi_tre.webp",
    brief: "تن خنثی و باوقار؛ هماهنگ با سبک‌های مختلف",
    tags: ["Ceramic", "مات", "دیوار"],
    hotspot: { x: "18%", y: "28%" },
  },
];

/* ----------------------- مودال محصول ----------------------- */
function ProductModal({ item, onClose }) {
  if (!item) return null;
  return (
    <div
      className="fixed inset-0 z-[70] bg-black/50 backdrop-blur-sm p-4 flex items-center justify-center"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`جزئیات ${item.title}`}
    >
      <div
        className="relative w-full max-w-md rounded-2xl bg-white overflow-hidden shadow-soft"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={item.img}
          alt={item.title}
          className="w-full h-56 object-cover"
        />
        <div className="p-6 text-right">
          <h4 className="text-lg font-semibold text-charcoal">{item.title}</h4>
          <p className="text-sm text-g700 leading-7 mt-1">{item.brief}</p>
          <div className="flex flex-wrap gap-2 mt-3">
            {item.tags?.map((t) => (
              <span
                key={t}
                className="px-2 py-1 rounded-full text-xs bg-ceramic border border-g300 text-g700"
              >
                {t}
              </span>
            ))}
          </div>
          <div className="mt-6 flex items-center justify-between">
            <a
              href={`/product/${item.slug}`}
              className="text-brass hover:text-terra text-sm font-medium"
            >
              مشاهده محصول
            </a>
            <button
              className="text-sm text-g500 hover:text-terra"
              onClick={onClose}
            >
              بستن ✕
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ----------------------- صفحه اصلی شوروم مجازی ----------------------- */
export default function VirtualShowroomPage() {
  const heroRef = useRef(null);
  const screenRef = useRef(null);
  const [active, setActive] = useState(null);
  const [bgIndex, setBgIndex] = useState(0);

  // پیش‌لود بک‌گراندها برای تعویض نرم
  useEffect(() => {
    gallery.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  // انیمیشن‌های ورودی + پارالاکس هیرو
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".vs-head", {
        y: 16,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger: 0.07,
      });
      gsap.to(".vs-bg", {
        yPercent: 12,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          scrub: true,
        },
      });
    }, heroRef);
    return () => ctx.revert();
  }, []);

  // پارالاکس ملایم نمایشگر
  useLayoutEffect(() => {
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;
    if (reduce) return;
    const el = screenRef.current;
    if (!el) return;

    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const mx = (e.clientX - r.left) / r.width - 0.5;
      const my = (e.clientY - r.top) / r.height - 0.5;
      gsap.to(el, {
        rotateX: my * -2.5,
        rotateY: mx * 3,
        y: -2,
        transformPerspective: 900,
        transformOrigin: "center",
        duration: 0.35,
        ease: "power3.out",
      });
    };
    const onLeave = () =>
      gsap.to(el, {
        rotateX: 0,
        rotateY: 0,
        y: 0,
        duration: 0.55,
        ease: "power3.out",
      });

    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", onLeave);
    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  // کیبورد برای تعویض نما
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowLeft")
        setBgIndex((i) => (i - 1 + gallery.length) % gallery.length);
      if (e.key === "ArrowRight") setBgIndex((i) => (i + 1) % gallery.length);
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const bg = useMemo(() => gallery[bgIndex % gallery.length], [bgIndex]);

  return (
    <div className="bg-ceramic min-h-[100dvh]">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-ceramic/70 backdrop-blur border-b border-g300">
        <Container className="py-3 flex items-center justify-between">
          <div className="vs-head flex items-center gap-3">
            <span className="w-9 h-9 rounded-full bg-charcoal" />
            <span className="font-semibold text-charcoal">
              شوروم مجازی بیستون
            </span>
          </div>
          <a
            href="/"
            className="vs-head text-sm text-g700 hover:text-brass transition"
          >
            بازگشت به صفحه اصلی
          </a>
        </Container>
      </header>

      {/* Hero */}
      <section
        ref={heroRef}
        className="relative h-[88vh] overflow-hidden flex items-center"
      >
        <img
          className="vs-bg absolute inset-0 w-full h-full object-cover will-change-transform"
          src="https://www.southernliving.com/thmb/Q3RdgzlwTPA-trFWQbRqi36WyY4=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/27881_ClothandKind9_23_23_RusticWhite017_preview-7a06c6f16f9240faa69d31c2fc0d4b8f.jpg"
          alt=""
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(44,44,44,.85)] via-[rgba(44,44,44,.45)] to-transparent" />
        <Container className="relative z-10 text-white">
          <div className="max-w-3xl space-y-5">
            <h1 className="vs-head text-4xl md:text-6xl font-bold drop-shadow-lg">
              قدم زدن در فضای بیستون — به‌صورت مجازی
            </h1>
            <p className="vs-head text-white/90 text-base md:text-lg">
              هات‌اسپات‌ها را لمس کنید، جزئیات محصولات را ببینید و در نهایت برای
              بازدید حضوری یا مشاوره آنلاین، رزرو کنید.
            </p>
            <div className="vs-head flex gap-3 pt-2">
              <a
                href="#tour"
                className="px-6 py-3 rounded-full bg-brass text-white shadow-brass hover:bg-terra transition"
              >
                شروع بازدید مجازی
              </a>
              <a
                href="/booking"
                className="px-6 py-3 rounded-full border border-white/85 hover:bg-white/10 transition"
              >
                رزرو بازدید حضوری
              </a>
            </div>
          </div>
        </Container>
      </section>

      {/* نمایشگر و هات‌اسپات‌ها */}
      <section id="tour" className="py-16">
        <Container>
          <div
            ref={screenRef}
            className="relative rounded-3xl overflow-hidden shadow-soft bg-white will-change-transform transform-gpu"
          >
            {/* تصویر اصلی */}
            <img
              src={bg}
              alt="نمای شوروم"
              className="w-full h-[70vh] object-cover"
            />

            {/* هات‌اسپات‌ها */}
            {products.map((p) => (
              <button
                key={p.id}
                style={{ left: p.hotspot.x, top: p.hotspot.y }}
                className="
                  group absolute w-7 h-7 rounded-full bg-brass shadow-brass
                  hover:scale-125 focus:scale-125 transition
                  focus:outline-none focus:ring-2 focus:ring-white/80
                "
                title={p.title}
                aria-label={`جزئیات ${p.title}`}
                onClick={() => setActive(p)}
              >
                {/* پالس */}
                <span
                  className="
                    pointer-events-none absolute inset-0 rounded-full
                    ring-2 ring-white/70 scale-100 opacity-70
                    group-hover:animate-ping
                  "
                />
                {/* تولتیپ کوچک */}
                <span
                  className="
                    pointer-events-none absolute -top-8 right-1/2 translate-x-1/2
                    px-2 py-1 rounded-md text-[11px]
                    bg-charcoal text-ceramic opacity-0 group-hover:opacity-100
                    transition
                  "
                >
                  {p.title}
                </span>
              </button>
            ))}

            {/* کنترل تعویض نما */}
            <div className="absolute bottom-4 left-4 right-4">
              <div className="flex items-center justify-between gap-2">
                <button
                  onClick={() =>
                    setBgIndex((i) => (i - 1 + gallery.length) % gallery.length)
                  }
                  className="px-4 py-2 rounded-full bg-white/90 text-charcoal text-sm hover:bg-white transition shadow-soft"
                >
                  نمای قبلی
                </button>
                <div className="flex gap-2">
                  {gallery.map((g, i) => (
                    <button
                      key={g + i}
                      onClick={() => setBgIndex(i)}
                      className={`w-10 h-10 rounded-lg overflow-hidden border ${
                        bgIndex === i ? "border-brass" : "border-white/70"
                      }`}
                      title={`نمای ${i + 1}`}
                      aria-label={`نمای ${i + 1}`}
                    >
                      <img
                        src={g}
                        alt=""
                        className="w-full h-full object-cover"
                        loading="lazy"
                      />
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => setBgIndex((i) => (i + 1) % gallery.length)}
                  className="px-4 py-2 rounded-full bg-white/90 text-charcoal text-sm hover:bg-white transition shadow-soft"
                >
                  نمای بعدی
                </button>
              </div>
              {/* راهنمای تعامل */}
              <div className="mt-3 text-right">
                <span className="inline-block px-3 py-1 rounded-full bg-white/75 backdrop-blur text-[12px] text-g700 shadow-soft">
                  <span className="font-semibold text-brass">Hint:</span> روی
                  نقاط طلایی کلیک/لمس کنید — با کلیدهای
                  <span className="mx-1 font-semibold text-charcoal">←</span> و
                  <span className="mx-1 font-semibold text-charcoal">→</span> هم
                  می‌توانید نما را عوض کنید
                </span>
              </div>
            </div>
          </div>

          {/* پنل‌ها */}
          <div className="grid md:grid-cols-2 gap-6 mt-10">
            {/* فیلتر سریع */}
            <div className="rounded-2xl p-6 bg-white shadow-soft">
              <h3 className="text-lg font-semibold text-charcoal mb-4">
                فیلتر سریع
              </h3>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <select className="rounded-lg border border-g300 px-3 py-2 bg-white">
                  <option>دسته‌بندی</option>
                  <option>کاشی</option>
                  <option>چینی بهداشتی</option>
                  <option>شیرآلات</option>
                </select>
                <select className="rounded-lg border border-g300 px-3 py-2 bg-white">
                  <option>رنگ</option>
                  <option>سفید</option>
                  <option>خاکی</option>
                  <option>مشکی</option>
                </select>
                <select className="rounded-lg border border-g300 px-3 py-2 bg-white">
                  <option>سطح</option>
                  <option>براق</option>
                  <option>مات</option>
                  <option>برجسته</option>
                </select>
                <select className="rounded-lg border border-g300 px-3 py-2 bg-white">
                  <option>برند</option>
                  <option>Bistoon</option>
                  <option>Linea Casa</option>
                  <option>TechLab</option>
                </select>
              </div>
            </div>

            {/* کارت رزرو */}
            <div className="rounded-2xl p-6 bg-gradient-to-tr from-[#C9A24A] via-[#D97B4E] to-[#2E5A88] text-white shadow-brass relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,.12),transparent_55%)]" />
              <h3 className="relative text-lg font-semibold mb-2">
                رزرو بازدید واقعی
              </h3>
              <p className="relative text-sm text-white/90 leading-7">
                آماده‌اید متریال‌ها را از نزدیک لمس کنید؟ هر زمان خواستید
                می‌توانید بازدید حضوری در شوروم بیستون رزرو کنید.
              </p>
              <div className="relative mt-4">
                <a
                  href="/booking"
                  className="inline-flex px-5 py-3 rounded-full bg-white/95 text-[#2C2C2C] text-sm hover:bg-white transition shadow-soft"
                >
                  رزرو بازدید حضوری
                </a>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* فوتر */}
      <footer className="mt-10 py-8 border-t border-g300 text-sm text-g700 bg-ceramic">
        <Container className="flex items-center justify-between">
          <div>© {new Date().getFullYear()} Bistoon</div>
          <div className="flex gap-4">
            <a href="/faq" className="hover:text-brass">
              سوالات متداول
            </a>
            <a href="/contact" className="hover:text-brass">
              تماس با ما
            </a>
          </div>
        </Container>
      </footer>

      {/* مودال محصول */}
      <ProductModal item={active} onClose={() => setActive(null)} />
    </div>
  );
}
