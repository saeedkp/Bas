import React, { useMemo, useRef, useLayoutEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { gsap } from "gsap";
import PROJECTS from "../data/projects";
import BeforeAfter from "../components/BeforeAfter";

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

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const root = useRef(null);

  const project = useMemo(() => PROJECTS.find((p) => p.slug === slug), [slug]);
  const related = useMemo(
    () =>
      PROJECTS.filter(
        (p) =>
          p.slug !== slug &&
          (p.spaceType === project?.spaceType || p.style === project?.style)
      ).slice(0, 3),
    [project, slug]
  );

  useLayoutEffect(() => {
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;
    const ctx = gsap.context(() => {
      gsap.from(".pd-head", {
        y: 16,
        opacity: 0,
        duration: reduce ? 0 : 0.7,
        ease: "power2.out",
        stagger: 0.06,
      });
      gsap.from(".pd-block", {
        y: 14,
        opacity: 0,
        duration: reduce ? 0 : 0.6,
        ease: "power2.out",
        stagger: 0.05,
        delay: reduce ? 0 : 0.05,
      });
    }, root);
    return () => ctx.revert();
  }, [slug]);

  if (!project) {
    return (
      <div className="container-safe py-20 text-center">
        <h1 className="text-2xl font-semibold mb-4">پروژه پیدا نشد</h1>
        <a
          href="/inspiration"
          className="px-5 py-2 rounded-full bg-brass text-white shadow-brass hover:bg-terra"
        >
          بازگشت به الهام
        </a>
      </div>
    );
  }

  return (
    <div ref={root} className="bg-ceramic min-h-[100dvh] font-pofak">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-ceramic/70 backdrop-blur border-b border-g300">
        <Container className="py-3 flex items-center justify-between">
          <div className="pd-head flex items-center gap-3">
            <span className="w-9 h-9 rounded-full bg-charcoal" />
            <Link
              to="/inspiration"
              className="text-sm text-g700 hover:text-brass"
            >
              بازگشت به الهام
            </Link>
          </div>
          <div className="pd-head text-sm text-g700">
            {project.city} • {project.year}
          </div>
        </Container>
      </header>

      {/* Hero Before/After */}
      <section className="relative">
        <Container className="py-6 md:py-8">
          <div className="pd-head rounded-3xl overflow-hidden bg-white shadow-soft">
            <BeforeAfter
              before={project.before}
              after={project.after}
              alt={project.title}
            />
          </div>
        </Container>
      </section>

      {/* Content */}
      <main className="pb-12">
        <Container className="grid lg:grid-cols-[1.1fr_.9fr] gap-6">
          {/* Left: Text */}
          <div className="space-y-6">
            <section className="pd-block rounded-2xl bg-white shadow-soft p-5 md:p-6">
              <h1 className="text-2xl md:text-3xl font-semibold text-charcoal">
                {project.title}
              </h1>
              <p className="mt-2 text-g700">{project.excerpt}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <Pill>{project.spaceType}</Pill>
                <Pill>{project.style}</Pill>
                <Pill>{project.designer}</Pill>
                <Pill>{project.brand}</Pill>
              </div>
            </section>

            <section className="pd-block rounded-2xl bg-white shadow-soft p-5 md:p-6">
              <h3 className="text-lg font-semibold text-charcoal mb-3">
                گالری تصاویر
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                {project.gallery.map((g, i) => (
                  <div
                    key={i}
                    className="rounded-2xl overflow-hidden shadow-soft"
                  >
                    <img
                      src={g}
                      alt={`${project.title}-${i + 1}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right: Designer & Products */}
          <aside className="space-y-6">
            <section className="pd-block rounded-2xl bg-white shadow-soft p-5 md:p-6">
              <h4 className="text-lg font-semibold text-charcoal mb-2">
                درباره طراح
              </h4>
              <p className="text-sm text-g700 leading-7">
                {project.designer} در این پروژه با تمرکز بر بافت و نور طبیعی،
                ترکیبی از متریال‌های اصیل و خطوط ساده را به کار برده است تا
                فضایی ماندگار و انسانی بسازد.
              </p>
              <div className="mt-3 text-sm text-g700">
                مکان پروژه: {project.city} • سال: {project.year}
              </div>
            </section>

            <section className="pd-block rounded-2xl bg-white shadow-soft p-5 md:p-6">
              <h4 className="text-lg font-semibold text-charcoal mb-3">
                محصولات استفاده‌شده
              </h4>
              <div className="space-y-2">
                {project.products.map((pr) => (
                  <a
                    key={pr.slug}
                    href={`/product/${pr.slug}`}
                    className="flex items-center justify-between rounded-xl border border-g300 hover:border-brass transition px-4 py-3 bg-ceramic"
                  >
                    <span className="text-sm text-charcoal">{pr.title}</span>
                    <span className="text-medblue text-xs">مشاهده محصول</span>
                  </a>
                ))}
              </div>
              <div className="mt-4">
                <a
                  href="/products"
                  className="inline-flex px-4 py-2 rounded-full border border-g300 hover:border-brass bg-white text-sm"
                >
                  مشاهده همه محصولات
                </a>
              </div>
            </section>

            <section className="pd-block rounded-2xl p-5 bg-gradient-to-tr from-[#C9A24A] via-[#D97B4E] to-[#2E5A88] text-white shadow-brass relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,.12),transparent_55%)]" />
              <div className="relative">
                <div className="text-lg font-semibold mb-2">
                  پروژه‌ی خودت رو شروع کن
                </div>
                <p className="text-sm text-white/90 leading-7">
                  برای انتخاب دقیق‌تر متریال‌ها، با طراحان ما صحبت کن یا شوروم
                  مجازی را ببین.
                </p>
                <div className="mt-4 flex gap-2">
                  <a
                    href="/booking"
                    className="inline-flex px-5 py-3 rounded-full bg-white/95 text-[#2C2C2C] text-sm hover:bg-white transition shadow-soft"
                  >
                    رزرو مشاوره
                  </a>
                  <a
                    href="/virtual-showroom"
                    className="inline-flex px-5 py-3 rounded-full border border-white/85 text-white hover:bg-white/10 text-sm transition"
                  >
                    شوروم مجازی
                  </a>
                </div>
              </div>
            </section>
          </aside>
        </Container>

        {/* Related */}
        {related.length > 0 && (
          <Container className="mt-10">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl md:text-2xl font-semibold text-charcoal">
                پروژه‌های مرتبط
              </h3>
              <Link
                to="/inspiration"
                className="text-medblue text-sm hover:text-brass"
              >
                همه پروژه‌ها
              </Link>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((r) => (
                <a
                  key={r.id}
                  href={`/project/${r.slug}`}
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
                    <div className="text-sm text-g700 mt-1">
                      {r.spaceType} • {r.style}
                    </div>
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
