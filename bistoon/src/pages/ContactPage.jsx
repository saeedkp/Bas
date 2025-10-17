import React, { useLayoutEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";

/* ------------------------ Layout helpers ------------------------ */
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

/* ------------------------ Data (demo) ------------------------ */
const BRANCHES = [
  {
    city: "تهران",
    name: "شوروم مرکزی ونک",
    address: "تهران، ونک، خیابان مثال، پلاک ۱۲",
    hours: "شنبه تا پنجشنبه ۱۰–۱۹",
    phone: "021-12345678",
    geo: { lat: 35.7575, lng: 51.4103 },
  },
  {
    city: "تهران",
    name: "شعبه الهیه",
    address: "تهران، الهیه، خیابان نمونه، پلاک ۲۱",
    hours: "شنبه تا پنجشنبه ۱۰–۱۹",
    phone: "021-87654321",
    geo: { lat: 35.8022, lng: 51.4254 },
  },
  {
    city: "کرج",
    name: "شعبه گوهردشت",
    address: "کرج، گوهردشت، بلوار اصلی، پلاک ۷",
    hours: "شنبه تا پنجشنبه ۱۰–۱۹",
    phone: "026-33445566",
    geo: { lat: 35.8419, lng: 50.9391 },
  },
];

const SOCIALS = [
  {
    id: "instagram",
    label: "اینستاگرام",
    href: "#",
    icon: (cls) => (
      <svg viewBox="0 0 24 24" className={cls}>
        <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm5 5a5 5 0 1 0 .001 10.001A5 5 0 0 0 12 7zm6.5-.9a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2z" />
      </svg>
    ),
  },
  {
    id: "linkedin",
    label: "لینکدین",
    href: "#",
    icon: (cls) => (
      <svg viewBox="0 0 24 24" className={cls}>
        <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V24h-4zM8 8h3.8v2.2h.1C12.7 8.7 14.4 8 16.5 8 21 8 24 10.8 24 16.2V24h-4v-6.8c0-3.2-1.2-4.8-3.6-4.8-2 0-3.1 1.3-3.6 2.6-.2.5-.2 1.2-.2 1.9V24H8z" />
      </svg>
    ),
  },
  {
    id: "telegram",
    label: "تلگرام",
    href: "#",
    icon: (cls) => (
      <svg viewBox="0 0 24 24" className={cls}>
        <path d="M9.999 15.2 9.8 19c.4 0 .6-.2.8-.4l1.9-1.8 3.9 2.9c.7.4 1.2.2 1.4-.6l2.6-12.2c.2-.8-.3-1.2-1-.9L3.6 10.1c-.8.3-.8.7-.1.9l4.6 1.4 10.6-6.7c.5-.3.9-.1.5.2z" />
      </svg>
    ),
  },
];

/* ------------------------ Utils ------------------------ */
const validPhone = (s) => /^09\d{9}$/.test(s || "");
const validEmail = (s) => !s || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

/* ------------------------ Components ------------------------ */
function InfoStrip() {
  return (
    <div className="grid sm:grid-cols-3 gap-4">
      <div className="rounded-xl bg-white p-4 shadow-soft">
        <div className="text-g500 text-sm">تلفن</div>
        <div className="text-charcoal mt-1">021-12345678</div>
      </div>
      <div className="rounded-xl bg-white p-4 shadow-soft">
        <div className="text-g500 text-sm">ایمیل</div>
        <div className="text-charcoal mt-1 ltr">hello@bistoon.example</div>
      </div>
      <div className="rounded-xl bg-white p-4 shadow-soft">
        <div className="text-g500 text-sm">ساعات پاسخگویی</div>
        <div className="text-charcoal mt-1">شنبه تا پنجشنبه ۱۰–۱۹</div>
      </div>
    </div>
  );
}

function BranchCard({ b, onShowOnMap }) {
  return (
    <div className="rounded-2xl border border-g300 p-4 bg-white hover:border-brass transition">
      <div className="flex items-center justify-between gap-4">
        <div>
          <div className="text-charcoal font-medium">{b.name}</div>
          <div className="text-sm text-g700 mt-1">{b.address}</div>
          <div className="text-sm text-g700 mt-1">{b.hours}</div>
          <div className="text-sm text-g700 mt-1 ltr">{b.phone}</div>
        </div>
        <button
          className="px-3 py-2 rounded-full bg-brass text-white text-xs shadow-brass hover:bg-terra transition"
          onClick={() => onShowOnMap(b)}
        >
          نمایش روی نقشه
        </button>
      </div>
    </div>
  );
}

function ContactForm({ onSubmit }) {
  const [fields, setFields] = useState({
    name: "",
    phone: "",
    email: "",
    subject: "",
    message: "",
  });
  const [sending, setSending] = useState(false);

  const canSend =
    fields.name.trim() &&
    validPhone(fields.phone) &&
    validEmail(fields.email) &&
    fields.subject.trim() &&
    fields.message.trim();

  const update = (k, v) => setFields((f) => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!canSend) return;
    setSending(true);
    // دمو: ذخیره در localStorage
    try {
      const prev = JSON.parse(localStorage.getItem("bistoon_contacts") || "[]");
      prev.push({ ...fields, ts: Date.now() });
      localStorage.setItem("bistoon_contacts", JSON.stringify(prev));
      onSubmit?.();
      setFields({ name: "", phone: "", email: "", subject: "", message: "" });
    } catch (err) {
      console.error(err);
    } finally {
      setSending(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm mb-2">نام و نام خانوادگی</label>
          <input
            value={fields.name}
            onChange={(e) => update("name", e.target.value)}
            className="w-full rounded-lg border border-g300 px-3 py-2 text-sm bg-white"
            placeholder="نام کامل"
            required
          />
        </div>
        <div>
          <label className="block text-sm mb-2">شماره تماس</label>
          <input
            value={fields.phone}
            onChange={(e) => update("phone", e.target.value)}
            className="w-full rounded-lg border border-g300 px-3 py-2 text-sm bg-white ltr"
            placeholder="09xxxxxxxxx"
            required
          />
          {!validPhone(fields.phone) && fields.phone && (
            <div className="text-xs text-red-600 mt-1">
              شماره باید با 09 شروع شود و 11 رقم باشد.
            </div>
          )}
        </div>
        <div>
          <label className="block text-sm mb-2">ایمیل (اختیاری)</label>
          <input
            value={fields.email}
            onChange={(e) => update("email", e.target.value)}
            className="w-full rounded-lg border border-g300 px-3 py-2 text-sm bg-white ltr"
            placeholder="you@example.com"
          />
          {!validEmail(fields.email) && fields.email && (
            <div className="text-xs text-red-600 mt-1">
              ایمیل معتبر وارد کنید.
            </div>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm mb-2">موضوع</label>
          <input
            value={fields.subject}
            onChange={(e) => update("subject", e.target.value)}
            className="w-full rounded-lg border border-g300 px-3 py-2 text-sm bg-white"
            placeholder="موضوع پیام شما"
            required
          />
        </div>
        <div>
          <label className="block text-sm mb-2">
            دسته / بخش مرتبط (اختیاری)
          </label>
          <select
            className="w-full rounded-lg border border-g300 px-3 py-2 text-sm bg-white"
            onChange={(e) => update("dept", e.target.value)}
            defaultValue=""
          >
            <option value="">انتخاب کنید</option>
            <option value="sales">فروش</option>
            <option value="support">پشتیبانی</option>
            <option value="design">طراحی</option>
            <option value="partnership">همکاری</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm mb-2">پیام شما</label>
        <textarea
          rows={6}
          value={fields.message}
          onChange={(e) => update("message", e.target.value)}
          className="w-full rounded-lg border border-g300 px-3 py-2 text-sm bg-white"
          placeholder="متن پیام…"
          required
        />
      </div>

      <div className="flex items-center justify-between">
        <div className="text-xs text-g500">
          با ارسال این فرم، قوانین حفظ حریم خصوصی را می‌پذیرید.
        </div>
        <Btn
          as="button"
          type="submit"
          className={sending || !canSend ? "opacity-60 cursor-not-allowed" : ""}
        >
          {sending ? "در حال ارسال…" : "ارسال پیام"}
        </Btn>
      </div>
    </form>
  );
}

function SuccessToast({ open, onClose, children }) {
  if (!open) return null;
  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="rounded-full bg-charcoal text-ceramic px-5 py-3 shadow-soft text-sm">
        {children}
        <button className="ml-3 text-brass hover:text-terra" onClick={onClose}>
          بستن
        </button>
      </div>
    </div>
  );
}

/* ------------------------ Map (embed) ------------------------ */
function MapEmbed({
  center = { lat: 35.7575, lng: 51.4103 },
  markerLabel = "بیستون",
}) {
  // OpenStreetMap embed (بدون کلید)
  const src = useMemo(() => {
    const lat = center.lat.toFixed(6);
    const lng = center.lng.toFixed(6);
    const delta = 0.02;
    const bbox = `${lng - delta},${lat - delta},${lng + delta},${lat + delta}`;
    return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`;
  }, [center]);

  return (
    <div className="rounded-2xl overflow-hidden border border-g300 bg-white">
      <div className="p-4 flex items-center justify-between">
        <div className="text-charcoal font-medium">{markerLabel}</div>
        <a
          href={`https://www.openstreetmap.org/?mlat=${center.lat}&mlon=${center.lng}#map=16/${center.lat}/${center.lng}`}
          target="_blank"
          rel="noreferrer"
          className="text-sm text-medblue hover:text-brass"
        >
          باز کردن در نقشه
        </a>
      </div>
      <iframe title="map" src={src} className="w-full h-[360px]" />
    </div>
  );
}

/* =========================================================
   Page: Contact
========================================================= */
export default function ContactPage() {
  const root = useRef(null);
  const [toast, setToast] = useState(false);

  const [mapCenter, setMapCenter] = useState(BRANCHES[0].geo);
  const [mapLabel, setMapLabel] = useState(BRANCHES[0].name);

  useLayoutEffect(() => {
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;
    const ctx = gsap.context(() => {
      gsap.from(".ct-head", {
        opacity: 0,
        y: 16,
        duration: reduce ? 0 : 0.7,
        ease: "power2.out",
        stagger: 0.06,
      });
      gsap.from(".ct-card", {
        opacity: 0,
        y: 14,
        duration: reduce ? 0 : 0.6,
        ease: "power2.out",
        stagger: 0.05,
        delay: reduce ? 0 : 0.05,
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const handleShowOnMap = (b) => {
    setMapCenter(b.geo);
    setMapLabel(`${b.city} — ${b.name}`);
    // اسکرول نرم به نقشه
    document
      .querySelector("#contact-map")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div ref={root} className="bg-ceramic min-h-[100dvh] font-pofak">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-ceramic/70 backdrop-blur border-b border-g300">
        <Container className="py-3 flex items-center justify-between">
          <div className="ct-head flex items-center gap-3">
            <span className="w-9 h-9 rounded-full bg-charcoal" />
            <span className="font-semibold text-charcoal">تماس با بیستون</span>
          </div>
          <a
            href="/"
            className="ct-head text-sm text-g700 hover:text-brass transition"
          >
            بازگشت به صفحه اصلی
          </a>
        </Container>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <Container className="py-8 md:py-12">
          <div className="ct-head max-w-3xl">
            <h1 className="text-3xl md:text-4xl font-bold text-charcoal">
              در ارتباطیم
            </h1>
            <p className="mt-2 text-g700">
              هر سوالی درباره متریال‌ها، موجودی، قیمت، یا مشاوره طراحی دارید، از
              همین‌جا برای ما بنویسید یا با نزدیک‌ترین شوروم تماس بگیرید.
            </p>
          </div>
          <div className="mt-6 ct-head">
            <InfoStrip />
          </div>
        </Container>
      </section>

      {/* Body */}
      <main className="pb-12">
        <Container className="grid lg:grid-cols-[1.2fr_.8fr] gap-6">
          {/* Form */}
          <SectionCard title="فرم تماس" className="ct-card">
            <ContactForm
              onSubmit={() => {
                setToast(true);
                setTimeout(() => setToast(false), 3500);
              }}
            />
          </SectionCard>

          {/* Side: branches & socials */}
          <div className="space-y-6">
            <SectionCard title="شعب و شوروم‌ها" className="ct-card">
              <div className="space-y-3">
                {BRANCHES.map((b) => (
                  <BranchCard
                    key={b.name}
                    b={b}
                    onShowOnMap={handleShowOnMap}
                  />
                ))}
              </div>
            </SectionCard>

            <SectionCard title="شبکه‌های اجتماعی" className="ct-card">
              <div className="flex items-center gap-3">
                {SOCIALS.map((s) => (
                  <a
                    key={s.id}
                    href={s.href}
                    className="w-10 h-10 rounded-full bg-white border border-g300 grid place-items-center hover:border-brass transition"
                    aria-label={s.label}
                    title={s.label}
                  >
                    {s.icon("w-5 h-5 fill-current text-g700")}
                  </a>
                ))}
              </div>
            </SectionCard>
          </div>
        </Container>

        {/* Map */}
        <Container id="contact-map" className="mt-6">
          <SectionCard title="نقشه و مسیر">
            <MapEmbed center={mapCenter} markerLabel={mapLabel} />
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
            <a href="/faq" className="hover:text-brass">
              سوالات متداول
            </a>
            <a href="/booking" className="hover:text-brass">
              رزرو مشاوره
            </a>
          </div>
        </Container>
      </footer>

      {/* Toast */}
      <SuccessToast open={toast} onClose={() => setToast(false)}>
        پیام شما با موفقیت ثبت شد. بزودی با شما تماس می‌گیریم.
      </SuccessToast>
    </div>
  );
}
