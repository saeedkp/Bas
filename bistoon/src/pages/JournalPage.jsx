import React, { useMemo, useRef, useState, useLayoutEffect } from "react";
import POSTS from "../data/posts";
import { gsap } from "gsap";

const Container = ({ children, className = "" }) => (
  <div className={`container-safe ${className}`}>{children}</div>
);

function PostCard({ p }) {
  return (
    <a
      href={`/journal/${p.slug}`}
      className="group rounded-2xl overflow-hidden bg-white shadow-soft hover:shadow-[0_14px_40px_rgba(0,0,0,.12)] transition block"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={p.cover}
          alt={p.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[rgba(44,44,44,.3)] to-transparent opacity-0 group-hover:opacity-100 transition" />
      </div>
      <div className="p-5 space-y-2">
        <div className="text-xs text-g700">
          {new Date(p.publishedAt).toLocaleDateString("fa-IR")}
          {p.readMins ? ` • ${p.readMins} دقیقه` : ""}
        </div>
        <h3 className="text-lg text-charcoal">{p.title}</h3>
        <p className="text-sm text-g500">{p.excerpt}</p>
        <div className="pt-2 flex flex-wrap gap-2">
          <span className="px-2 py-1 rounded-full text-xs bg-ceramic border border-g300">
            {p.category}
          </span>
          {p.tags.slice(0, 2).map((t) => (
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

export default function JournalPage() {
  const root = useRef(null);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("همه");
  const [page, setPage] = useState(1);
  const perPage = 6;

  const categories = useMemo(
    () => ["همه", ...Array.from(new Set(POSTS.map((p) => p.category)))],
    []
  );

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    return POSTS.filter((p) => {
      const inCat = cat === "همه" || p.category === cat;
      const inText =
        !t ||
        p.title.toLowerCase().includes(t) ||
        p.excerpt.toLowerCase().includes(t) ||
        p.tags?.some((x) => x.toLowerCase().includes(t));
      return inCat && inText;
    });
  }, [q, cat]);

  const total = Math.ceil(filtered.length / perPage);
  const shown = useMemo(
    () => filtered.slice((page - 1) * perPage, page * perPage),
    [filtered, page]
  );

  useLayoutEffect(() => {
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;
    const ctx = gsap.context(() => {
      gsap.from(".jp-head", {
        y: 16,
        opacity: 0,
        duration: reduce ? 0 : 0.7,
        ease: "power2.out",
        stagger: 0.06,
      });
      gsap.from(".jp-card", {
        y: 14,
        opacity: 0,
        duration: reduce ? 0 : 0.6,
        ease: "power2.out",
        stagger: 0.05,
        delay: reduce ? 0 : 0.05,
      });
    }, root);
    return () => ctx.revert();
  }, [shown]);

  // reset page on filter change
  React.useEffect(() => setPage(1), [q, cat]);

  return (
    <div ref={root} className="bg-ceramic min-h-[100dvh] font-pofak">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-ceramic/70 backdrop-blur border-b border-g300">
        <Container className="py-3 flex items-center justify-between">
          <div className="jp-head flex items-center gap-3">
            <span className="w-9 h-9 rounded-full bg-charcoal" />
            <span className="font-semibold text-charcoal">ژورنال بیستون</span>
          </div>
          <a
            href="/"
            className="jp-head text-sm text-g700 hover:text-brass transition"
          >
            بازگشت به صفحه اصلی
          </a>
        </Container>
      </header>

      {/* Hero / Filters */}
      <section className="relative">
        <Container className="py-8 md:py-12 space-y-4">
          <div className="jp-head max-w-3xl">
            <h1 className="text-3xl md:text-4xl font-bold text-charcoal">
              مقالات و الهام
            </h1>
            <p className="mt-2 text-g700">
              راهنماها، ترندها و نکات فنی برای انتخاب بهتر.
            </p>
          </div>

          <div className="jp-head grid md:grid-cols-[1fr_.7fr] gap-3">
            <div className="rounded-xl bg-white shadow-soft p-3">
              <div className="flex items-center gap-2">
                <span className="w-9 h-9 rounded-lg bg-ceramic grid place-items-center text-g700">
                  <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
                    <path d="M15.5 14h-.8l-.29-.27A6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.27h.8L20 21.5 21.5 20l-6-6zM9.5 14A4.5 4.5 0 1 1 14 9.5 4.49 4.49 0 0 1 9.5 14z" />
                  </svg>
                </span>
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="جستجو در مقالات…"
                  className="flex-1 bg-transparent outline-none text-sm text-charcoal"
                />
                {q && (
                  <button
                    className="text-sm text-g700 hover:text-brass"
                    onClick={() => setQ("")}
                  >
                    پاک‌کردن
                  </button>
                )}
              </div>
            </div>

            <div className="rounded-xl bg-white shadow-soft p-3">
              <div className="flex gap-2 flex-wrap">
                {categories.map((c) => {
                  const active = c === cat;
                  return (
                    <button
                      key={c}
                      onClick={() => setCat(c)}
                      className={`px-4 py-2 rounded-full text-sm border transition
                      ${
                        active
                          ? "bg-brass text-white border-transparent shadow-brass"
                          : "bg-white text-charcoal border-g300 hover:border-brass"
                      }`}
                    >
                      {c}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Grid */}
      <section className="pb-12">
        <Container>
          {shown.length === 0 ? (
            <div className="text-sm text-g700">
              مقاله‌ای با این جستجو/فیلتر پیدا نشد.
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {shown.map((p) => (
                <div key={p.id} className="jp-card">
                  <PostCard p={p} />
                </div>
              ))}
            </div>
          )}

          {/* Pagination */}
          {total > 1 && (
            <div className="mt-8 flex items-center justify-center gap-2">
              <button
                className="px-4 py-2 rounded-full border border-g300 hover:border-brass bg-white text-sm"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
              >
                قبلی
              </button>
              <div className="px-4 py-2 rounded-full bg-ceramic border border-g300 text-sm">
                صفحه {page} از {total}
              </div>
              <button
                className="px-4 py-2 rounded-full border border-g300 hover:border-brass bg-white text-sm"
                onClick={() => setPage((p) => Math.min(total, p + 1))}
                disabled={page === total}
              >
                بعدی
              </button>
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
