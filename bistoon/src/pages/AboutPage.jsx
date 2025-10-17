import React, { useLayoutEffect, useMemo, useRef } from "react";
import { gsap } from "gsap";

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

function Stat({ label, value }) {
  return (
    <div className="text-center">
      <div className="text-3xl md:text-4xl font-bold text-charcoal">
        {value}
      </div>
      <div className="mt-1 text-sm text-g700">{label}</div>
    </div>
  );
}

function ValueCard({ icon, title, text }) {
  return (
    <div className="rounded-2xl border border-g300 bg-white p-5">
      <div className="w-10 h-10 rounded-xl bg-ceramic grid place-items-center text-g700 mb-3">
        {icon}
      </div>
      <div className="text-charcoal font-semibold">{title}</div>
      <p className="text-sm text-g700 leading-7 mt-2">{text}</p>
    </div>
  );
}

function TeamCard({ name, role, img }) {
  return (
    <div className="group rounded-2xl overflow-hidden bg-white border border-g300 hover:border-brass transition shadow-soft">
      <div className="aspect-[4/3] overflow-hidden">
        <img
          src={img}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="p-4">
        <div className="text-charcoal font-medium">{name}</div>
        <div className="text-sm text-g700">{role}</div>
      </div>
    </div>
  );
}

export default function AboutPage() {
  const root = useRef(null);

  // JSON-LD (Organization)
  const jsonLd = useMemo(
    () => ({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Bistoon",
      url: "https://example.com",
      logo: "https://images.pexels.com/photos/327930/pexels-photo-327930.jpeg?auto=compress&cs=tinysrgb&w=1200",
      sameAs: [
        "https://www.instagram.com/",
        "https://www.linkedin.com/",
        "https://t.me/",
      ],
      foundingDate: "2018-01-01",
      slogan: "هنر در بافت فضا",
    }),
    []
  );

  useLayoutEffect(() => {
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;
    const ctx = gsap.context(() => {
      gsap.from(".ab-head", {
        y: 16,
        opacity: 0,
        duration: reduce ? 0 : 0.7,
        ease: "power2.out",
        stagger: 0.06,
      });
      gsap.from(".ab-card", {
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

  const values = [
    {
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
          <path d="M12 2 2 7l10 5 10-5-10-5zm0 8.75L4 6.5v10L12 21l8-4.5v-10L12 10.75z" />
        </svg>
      ),
      title: "اصالت متریال",
      text: "انتخاب مواد باکیفیت و ماندگار؛ از سنگ‌های طبیعی تا پرسلان‌های تکنولوژیک.",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
          <path d="M12 7V3l8 5-8 5V9H4V7h8zM4 13h16v2H4v-2zm0 4h16v2H4v-2z" />
        </svg>
      ),
      title: "طراحی مسئولانه",
      text: "هماهنگی با بافت پروژه، نور و عملکرد؛ احترام به انسان و محیط.",
    },
    {
      icon: (
        <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
          <path d="M12 2a7 7 0 0 1 7 7v2h1a2 2 0 1 1 0 4h-1v3a4 4 0 1 1-8 0h2a2 2 0 1 0 4 0v-3H8v3a2 2 0 1 0 4 0h2a4 4 0 1 1-8 0v-3H5a2 2 0 1 1 0-4h1V9a7 7 0 0 1 6-7z" />
        </svg>
      ),
      title: "تجربه انسانی",
      text: "لمس، بافت، نور؛ قبل از انتخاب نهایی، تجربه‌ی واقعی فضا را می‌سازیم.",
    },
  ];

  const team = [
    {
      name: "سارا کیانی",
      role: "مدیر طراحی",
      img: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=1200",
    },
    {
      name: "مانی پارسا",
      role: "مدیر محصول",
      img: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=1200",
    },
    {
      name: "هانا ناصری",
      role: "مشاور ارشد متریال",
      img: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=1200",
    },
    {
      name: "آرین موسوی",
      role: "هماهنگ‌کننده پروژه",
      img: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=1200",
    },
  ];

  const timeline = [
    {
      year: "۱۳۹۷",
      title: "شروع مسیر",
      text: "بیستون با هدف پیوند هنر و صنعت راه‌اندازی شد.",
    },
    {
      year: "۱۳۹۹",
      title: "گسترش کالکشن",
      text: "افزودن پرسلان‌های فنی و سطوح خاص بافت‌دار.",
    },
    {
      year: "۱۴۰۱",
      title: "شوروم نو",
      text: "افتتاح شوروم مرکزی و توسعه تجربه‌های تعاملی.",
    },
    {
      year: "۱۴۰۳",
      title: "تحول دیجیتال",
      text: "راه‌اندازی شوروم مجازی و رزرو آنلاین مشاوره.",
    },
  ];

  return (
    <div ref={root} className="bg-ceramic min-h-[100dvh] font-pofak">
      {/* SEO JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Header */}
      <header className="sticky top-0 z-40 bg-ceramic/70 backdrop-blur border-b border-g300">
        <Container className="py-3 flex items-center justify-between">
          <div className="ab-head flex items-center gap-3">
            <span className="w-9 h-9 rounded-full bg-charcoal" />
            <span className="font-semibold text-charcoal">درباره بیستون</span>
          </div>
          <a
            href="/"
            className="ab-head text-sm text-g700 hover:text-brass transition"
          >
            بازگشت به صفحه اصلی
          </a>
        </Container>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="relative h-[88vh] rounded-b-3xl overflow-hidden">
          <img
            src="https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Bistoon Studio"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(44,44,44,.82)] via-[rgba(44,44,44,.45)] to-transparent" />
          <Container className="relative z-10 h-full flex items-end">
            <div className="ab-head pb-8 text-white">
              <h1 className="text-3xl md:text-5xl font-bold drop-shadow-lg">
                هنر در بافت فضا
              </h1>
              <p className="mt-2 max-w-3xl text-white/90">
                ما با متریال‌های اصیل و طراحی مسئولانه، فضاهایی ماندگار و
                لمس‌شدنی خلق می‌کنیم.
              </p>
              <div className="mt-4 flex gap-2 flex-wrap">
                <a
                  href="/virtual-showroom"
                  className="px-5 py-3 rounded-full bg-brass text-white shadow-brass hover:bg-terra transition text-sm"
                >
                  شوروم مجازی
                </a>
                <a
                  href="/booking"
                  className="px-5 py-3 rounded-full border border-white/85 text-white hover:bg-white/10 transition text-sm"
                >
                  رزرو مشاوره
                </a>
              </div>
            </div>
          </Container>
        </div>
      </section>

      {/* Mission & Stats */}
      <section className="py-10 md:py-14">
        <Container className="grid lg:grid-cols-[1.1fr_.9fr] gap-6">
          <SectionCard title="بیانیه ماموریت" className="ab-card">
            <p className="text-g700 leading-8">
              بیستون پلی میان هنر و صنعت است. ما متریال‌ها را نه فقط به‌عنوان
              پوشش، بلکه به‌مثابه زبان فضا می‌بینیم؛ زبانی که بافت، نور و زمان
              را روایت می‌کند. هدف ما ساختن تجربه‌هایی است که در ذهن و لمس مخاطب
              ماندگار شوند.
            </p>
            <div className="mt-4 grid sm:grid-cols-3 gap-4">
              <Stat label="پروژه تکمیل‌شده" value="+۳۵۰" />
              <Stat label="کالکشن فعال" value="+۴۵" />
              <Stat label="شریک حرفه‌ای" value="+۷۰" />
            </div>
          </SectionCard>

          <SectionCard title="ارزش‌ها" className="ab-card">
            <div className="grid sm:grid-cols-3 gap-4">
              {values.map((v) => (
                <ValueCard key={v.title} {...v} />
              ))}
            </div>
          </SectionCard>
        </Container>
      </section>

      {/* Timeline */}
      <section className="pb-10 md:pb-14">
        <Container>
          <SectionCard title="مسیر رشد بیستون" className="ab-card">
            <div className="relative">
              <div className="absolute right-1/2 translate-x-1/2 top-0 bottom-0 w-px bg-g300 hidden md:block" />
              <div className="space-y-6">
                {timeline.map((t, i) => (
                  <div
                    key={t.year}
                    className={`grid md:grid-cols-2 gap-4 items-start ${
                      i % 2 ? "md:text-left" : "md:text-right"
                    }`}
                  >
                    <div className={`${i % 2 ? "md:order-2" : ""}`}>
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-ceramic border border-g300 text-sm">
                        <span className="w-2 h-2 rounded-full bg-brass" />
                        {t.year}
                      </div>
                      <div className="text-charcoal font-semibold mt-2">
                        {t.title}
                      </div>
                      <p className="text-sm text-g700 leading-7 mt-1">
                        {t.text}
                      </p>
                    </div>
                    <div
                      className={`${i % 2 ? "md:order-1" : ""} hidden md:block`}
                    />
                  </div>
                ))}
              </div>
            </div>
          </SectionCard>
        </Container>
      </section>

      {/* Team */}
      <section className="pb-10 md:pb-14">
        <Container>
          <div className="ab-head flex items-center justify-between mb-4">
            <h2 className="text-2xl md:text-3xl font-semibold text-charcoal">
              تیم ما
            </h2>
            <a
              href="/contact"
              className="text-medblue text-sm hover:text-brass transition"
            >
              همکاری با ما
            </a>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 ab-card">
            {team.map((m) => (
              <TeamCard key={m.name} {...m} />
            ))}
          </div>
        </Container>
      </section>

      {/* Partners / Logos */}
      <section className="pb-10 md:pb-14">
        <Container>
          <SectionCard title="همکاران ما" className="ab-card">
            <div className="no-scrollbar overflow-x-auto -mx-2 px-2">
              <div className="flex items-center gap-6 min-w-max py-1">
                {Array.from({ length: 8 }).map((_, i) => (
                  <div
                    key={i}
                    className="w-32 h-14 rounded-xl bg-ceramic border border-g300 grid place-items-center text-g500 text-xs"
                  >
                    LOGO {i + 1}
                  </div>
                ))}
              </div>
            </div>
          </SectionCard>
        </Container>
      </section>

      {/* CTA strip */}
      <section className="pb-12">
        <Container>
          <div className="rounded-3xl overflow-hidden p-6 md:p-10 bg-gradient-to-l from-[#C9A24A] via-[#D97B4E] to-[#2E5A88] text-white shadow-brass relative">
            <div className="absolute inset-0 bg-black/10 mix-blend-multiply" />
            <div className="relative">
              <h3 className="text-2xl md:text-3xl font-semibold mb-2">
                بیایید برای پروژه‌ی بعدی شما، بافتِ خاص بسازیم
              </h3>
              <p className="max-w-2xl text-white/90">
                از مشاوره انتخاب متریال تا اجرای دقیق؛ تیم ما کنار شماست.
              </p>
              <div className="mt-5 flex gap-3 flex-wrap">
                <a className="w-44 text-center py-3 rounded-full bg-white/95 text-[#2C2C2C] text-sm hover:bg-white transition">
                  رزرو مشاوره
                </a>
                <a
                  href="/virtual-showroom"
                  className="w-44 text-center py-3 rounded-full border border-white/80 text-sm hover:bg-white/10 transition"
                >
                  شوروم مجازی
                </a>
              </div>
            </div>
          </div>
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
