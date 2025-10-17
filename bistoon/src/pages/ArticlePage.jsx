import React, { useMemo, useRef, useLayoutEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { gsap } from "gsap";
import POSTS from "../data/posts";

const Container = ({ children, className = "" }) => (
  <div className={`container-safe ${className}`}>{children}</div>
);

function Pill({ children }) {
  return (
    <span className="px-2 py-1 rounded-full text-xs bg-ceramic border border-g300">
      {children}
    </span>
  );
}

export default function ArticlePage() {
  const { slug } = useParams();
  const root = useRef(null);

  const post = useMemo(() => POSTS.find((p) => p.slug === slug), [slug]);
  const related = useMemo(
    () =>
      POSTS.filter(
        (p) =>
          p.slug !== slug &&
          (p.category === post?.category ||
            p.tags?.some((t) => post?.tags?.includes(t)))
      ).slice(0, 3),
    [post, slug]
  );

  useLayoutEffect(() => {
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;
    const ctx = gsap.context(() => {
      gsap.from(".ar-head", {
        y: 16,
        opacity: 0,
        duration: reduce ? 0 : 0.7,
        ease: "power2.out",
        stagger: 0.06,
      });
      gsap.from(".ar-body", {
        y: 14,
        opacity: 0,
        duration: reduce ? 0 : 0.6,
        ease: "power2.out",
        stagger: 0.04,
        delay: reduce ? 0 : 0.05,
      });
    }, root);
    return () => ctx.revert();
  }, [slug]);

  // TOC از h2 ها
  const toc = useMemo(
    () =>
      (post?.content || [])
        .filter((b) => b.type === "h2")
        .map((b) => ({ id: b.text.replace(/\s+/g, "-"), text: b.text })),
    [post]
  );

  // JSON-LD Article
  const jsonLd = useMemo(
    () =>
      post
        ? {
            "@context": "https://schema.org",
            "@type": "Article",
            headline: post.title,
            datePublished: post.publishedAt,
            author: { "@type": "Person", name: post.author?.name || "Bistoon" },
            image: [post.cover],
            articleSection: post.category,
          }
        : null,
    [post]
  );

  if (!post) {
    return (
      <div className="container-safe py-20 text-center">
        <h1 className="text-2xl font-semibold mb-4">مقاله پیدا نشد</h1>
        <a
          href="/journal"
          className="px-5 py-2 rounded-full bg-brass text-white shadow-brass hover:bg-terra"
        >
          بازگشت به ژورنال
        </a>
      </div>
    );
  }

  return (
    <div ref={root} className="bg-ceramic min-h-[100dvh] font-pofak">
      {/* JSON-LD */}
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      )}

      {/* Header */}
      <header className="sticky top-0 z-40 bg-ceramic/70 backdrop-blur border-b border-g300">
        <Container className="py-3 flex items-center justify-between">
          <div className="ar-head flex items-center gap-3">
            <span className="w-9 h-9 rounded-full bg-charcoal" />
            <Link to="/journal" className="text-sm text-g700 hover:text-brass">
              بازگشت به ژورنال
            </Link>
          </div>
          <div className="ar-head text-xs text-g700">
            {new Date(post.publishedAt).toLocaleDateString("fa-IR")} •{" "}
            {post.readMins} دقیقه
          </div>
        </Container>
      </header>

      {/* Hero */}
      <section className="relative">
        <div className="relative h-[46vh] overflow-hidden">
          <img
            src={post.cover}
            alt={post.title}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[rgba(44,44,44,.75)] via-[rgba(44,44,44,.35)] to-transparent" />
          <Container className="relative z-10 h-full flex items-end">
            <div className="ar-head pb-6 text-white">
              <div className="flex flex-wrap gap-2 mb-3">
                <Pill>{post.category}</Pill>
                {post.tags?.slice(0, 3).map((t) => (
                  <Pill key={t}>{t}</Pill>
                ))}
              </div>
              <h1 className="text-3xl md:text-5xl font-bold drop-shadow-lg">
                {post.title}
              </h1>
              <div className="mt-2 text-white/90 text-sm">
                نویسنده: {post.author?.name || "بی‌نام"} —{" "}
                {new Date(post.publishedAt).toLocaleDateString("fa-IR")}
              </div>
            </div>
          </Container>
        </div>
      </section>

      {/* Body */}
      <main className="py-10">
        <Container className="grid lg:grid-cols-[1fr_.35fr] gap-8">
          {/* Content */}
          <article className="space-y-6">
            {(post.content || []).map((b, i) => {
              if (b.type === "h2") {
                const id = b.text.replace(/\s+/g, "-");
                return (
                  <h2
                    key={i}
                    id={id}
                    className="ar-body text-2xl font-semibold text-charcoal scroll-mt-24"
                  >
                    {b.text}
                  </h2>
                );
              }
              if (b.type === "p") {
                return (
                  <p key={i} className="ar-body text-g700 leading-8">
                    {b.text}
                  </p>
                );
              }
              if (b.type === "ul") {
                return (
                  <ul
                    key={i}
                    className="ar-body list-disc pr-5 text-g700 leading-8 space-y-2"
                  >
                    {b.items.map((li, idx) => (
                      <li key={idx}>{li}</li>
                    ))}
                  </ul>
                );
              }
              if (b.type === "img") {
                return (
                  <div
                    key={i}
                    className="ar-body rounded-2xl overflow-hidden shadow-soft"
                  >
                    <img
                      src={b.src}
                      alt={b.alt || ""}
                      className="w-full h-auto object-cover"
                      loading="lazy"
                    />
                  </div>
                );
              }
              return null;
            })}

            {/* Share */}
            <div className="ar-body mt-8 flex items-center justify-between rounded-xl border border-g300 p-4 bg-white">
              <div className="text-sm text-g700">
                این مقاله مفید بود؟ برای دوستان‌تان بفرستید.
              </div>
              <div className="flex items-center gap-2">
                <a
                  className="px-3 py-2 rounded-full text-sm border border-g300 hover:border-brass bg-white"
                  href={`https://t.me/share/url?url=${encodeURIComponent(
                    window.location.href
                  )}&text=${encodeURIComponent(post.title)}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  تلگرام
                </a>
                <a
                  className="px-3 py-2 rounded-full text-sm border border-g300 hover:border-brass bg-white"
                  href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
                    window.location.href
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  لینکدین
                </a>
                <button
                  className="px-3 py-2 rounded-full text-sm border border-g300 hover:border-brass bg-white"
                  onClick={() =>
                    navigator.clipboard?.writeText(window.location.href)
                  }
                >
                  کپی لینک
                </button>
              </div>
            </div>
          </article>

          {/* Sidebar: TOC + CTA */}
          <aside className="space-y-6">
            {/* TOC */}
            {toc.length > 0 && (
              <div className="ar-body rounded-2xl bg-white shadow-soft p-5">
                <div className="text-sm font-semibold text-charcoal mb-3">
                  فهرست مطالب
                </div>
                <ul className="text-sm text-g700 space-y-2">
                  {toc.map((t) => (
                    <li key={t.id}>
                      <a className="hover:text-brass" href={`#${t.id}`}>
                        {t.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="ar-body rounded-2xl p-5 bg-gradient-to-tr from-[#C9A24A] via-[#D97B4E] to-[#2E5A88] text-white shadow-brass relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,.12),transparent_55%)]" />
              <div className="relative">
                <div className="text-lg font-semibold mb-2">
                  برای انتخاب دقیق‌تر آماده‌ای؟
                </div>
                <p className="text-sm text-white/90 leading-7">
                  از مشاوره رایگان طراحان ما استفاده کن یا بازدید شوروم رزرو کن.
                </p>
                <div className="mt-4 flex gap-2">
                  <a
                    href="/booking"
                    className="inline-flex px-5 py-3 rounded-full bg-white/95 text-[#2C2C2C] text-sm hover:bg-white transition shadow-soft"
                  >
                    رزرو مشاوره
                  </a>
                  <a
                    href="/products"
                    className="inline-flex px-5 py-3 rounded-full border border-white/85 text-white hover:bg-white/10 text-sm transition"
                  >
                    مشاهده محصولات
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </Container>

        {/* Related */}
        {related.length > 0 && (
          <Container className="mt-10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl md:text-2xl font-semibold text-charcoal">
                مقالات مرتبط
              </h3>
              <Link
                to="/journal"
                className="text-medblue text-sm hover:text-brass"
              >
                همه مقالات
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {related.map((r) => (
                <a
                  key={r.id}
                  href={`/journal/${r.slug}`}
                  className="group rounded-2xl overflow-hidden bg-white border border-g300 hover:border-brass transition shadow-soft"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={r.cover}
                      alt={r.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4">
                    <div className="text-charcoal font-medium">{r.title}</div>
                    <div className="text-sm text-g700 mt-1">{r.category}</div>
                  </div>
                </a>
              ))}
            </div>
          </Container>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-10 py-8 border-t border-g300 text-sm text-g700 bg-ceramic">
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
