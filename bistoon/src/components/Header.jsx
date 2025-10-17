import React, { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const Container = ({ children, className = "" }) => (
  <div className={`container-safe ${className}`}>{children}</div>
);

export default function Header() {
  const wrap = useRef(null);
  const navLinksRef = useRef([]);
  const ctaRef = useRef(null);
  const searchBtnRef = useRef(null);
  const searchPanelRef = useRef(null);
  const [openMobile, setOpenMobile] = useState(false);
  const mobilePanelRef = useRef(null);
  const burgerRef = useRef(null);

  // intro + hover effects + magnetic + search overlay
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // 1) reveal header on mount
      gsap.from(wrap.current, {
        y: -40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
      });

      // 2) nav link hover underline (liquid style)
      navLinksRef.current.forEach((item) => {
        const underline = item.querySelector(".u-line");
        const txt = item.querySelector(".u-text");

        // default states
        gsap.set(underline, { scaleX: 0, transformOrigin: "left center" });
        item.addEventListener("mouseenter", () => {
          gsap.to(underline, { scaleX: 1, duration: 0.35, ease: "power3.out" });
          gsap.to(txt, { y: -2, letterSpacing: "0.02em", duration: 0.25 });
        });
        item.addEventListener("mouseleave", () => {
          gsap.to(underline, {
            scaleX: 0,
            duration: 0.4,
            ease: "power2.inOut",
          });
          gsap.to(txt, { y: 0, letterSpacing: "0em", duration: 0.25 });
        });
      });

      // 3) magnetic CTA
      const btn = ctaRef.current;
      const quickX = gsap.quickTo(btn, "x", { duration: 0.3, ease: "power3" });
      const quickY = gsap.quickTo(btn, "y", { duration: 0.3, ease: "power3" });
      const resetMagnet = () => {
        quickX(0);
        quickY(0);
      };
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.25;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.25;
        quickX(dx);
        quickY(dy);
      });
      btn.addEventListener("mouseleave", resetMagnet);

      // 4) search button morph (circle → pill) + overlay
      const openSearch = () => {
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .to(searchBtnRef.current, {
            width: 220,
            borderRadius: 9999,
            duration: 0.35,
          })
          .to(
            searchPanelRef.current,
            { autoAlpha: 1, pointerEvents: "auto", duration: 0.35 },
            "<"
          )
          .fromTo(
            ".search-input",
            { y: 10, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.35 },
            "-=0.1"
          );
      };
      const closeSearch = () => {
        gsap
          .timeline({ defaults: { ease: "power3.inOut" } })
          .to(".search-input", { y: 10, opacity: 0, duration: 0.2 })
          .to(searchPanelRef.current, {
            autoAlpha: 0,
            pointerEvents: "none",
            duration: 0.25,
          })
          .to(
            searchBtnRef.current,
            { width: 40, borderRadius: 9999, duration: 0.3 },
            "<"
          );
      };

      // attach open/close
      searchBtnRef.current?.addEventListener("click", () => {
        const isOpen =
          gsap.getProperty(searchPanelRef.current, "autoAlpha") === 1;
        if (isOpen) closeSearch();
        else openSearch();
      });
      searchPanelRef.current
        ?.querySelector(".search-overlay-close")
        ?.addEventListener("click", closeSearch);

      // 5) smart hide/show on scroll (header auto-hide)
      let lastY = window.scrollY;
      ScrollTrigger.create({
        onUpdate: () => {
          const y = window.scrollY;
          const goingDown = y > lastY && y > 120;
          gsap.to(wrap.current, {
            y: goingDown ? -90 : 0,
            duration: 0.35,
            ease: "power3.out",
          });
          lastY = y;
        },
      });

      // 6) mobile panel animation
      gsap.set(mobilePanelRef.current, { yPercent: -100 });
      const toggleMobile = () => {
        setOpenMobile((s) => {
          const next = !s;
          gsap.to(mobilePanelRef.current, {
            yPercent: next ? 0 : -100,
            duration: 0.4,
            ease: "power3.inOut",
          });
          gsap.to(burgerRef.current, {
            rotate: next ? 45 : 0,
            duration: 0.25,
            ease: "power2.out",
          });
          return next;
        });
      };
      burgerRef.current?.addEventListener("click", toggleMobile);
    }, wrap);

    return () => ctx.revert();
  }, []);

  // helper to set refs array for nav items
  const setNavRef = (el, i) => (navLinksRef.current[i] = el);

  return (
    <header
      ref={wrap}
      className="sticky top-0 z-50 bg-ceramic/80 backdrop-blur border-b border-g300"
    >
      <Container className="flex items-center justify-between py-3">
        {/* Right: Logo */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-charcoal"></div>
          <div className="text-lg font-semibold text-charcoal">بیستون</div>
        </div>

        {/* Center: Nav (desktop) */}
        <nav className="hidden md:flex items-center gap-6 text-sm text-charcoal">
          {[
            { href: "#collections", label: "کالکشن‌ها" },
            { href: "#inspiration", label: "الهام" },
            { href: "#journal", label: "ژورنال" },
            { href: "#showroom", label: "شوروم" },
            { href: "#contact", label: "تماس" },
          ].map((link, i) => (
            <a
              key={link.href}
              ref={(el) => setNavRef(el, i)}
              href={link.href}
              className="relative py-1"
            >
              <span className="u-text inline-block transition-colors hover:text-brass">
                {link.label}
              </span>
              <span className="u-line absolute -bottom-1 right-0 left-0 mx-auto block h-[2px] bg-brass rounded-full" />
            </a>
          ))}
        </nav>

        {/* Left: Actions */}
        <div className="hidden md:flex items-center gap-3">
          <button
            ref={ctaRef}
            className="px-4 py-2 rounded-full bg-brass text-white text-sm shadow-brass hover:bg-terra active:scale-[.98] transition will-change-transform"
          >
            رزرو مشاوره
          </button>

          {/* Search morph button */}
          <button
            ref={searchBtnRef}
            className="w-10 h-10 overflow-hidden rounded-full bg-g300 grid place-items-center text-charcoal transition-colors hover:bg-g500"
            aria-label="جستجو"
            title="جستجو"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              className="opacity-80"
            >
              <path
                fill="currentColor"
                d="m21.53 20.47l-4.7-4.7A7.5 7.5 0 1 0 16 17.5l4.7 4.7zM4.5 10.5a6 6 0 1 1 12 0a6 6 0 0 1-12 0"
              />
            </svg>
          </button>
        </div>

        {/* Mobile actions */}
        <div className="md:hidden flex items-center gap-2">
          <button
            ref={searchBtnRef}
            className="w-10 h-10 overflow-hidden rounded-full bg-g300 grid place-items-center text-charcoal"
            aria-label="جستجو"
            title="جستجو"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              className="opacity-80"
            >
              <path
                fill="currentColor"
                d="m21.53 20.47l-4.7-4.7A7.5 7.5 0 1 0 16 17.5l4.7 4.7zM4.5 10.5a6 6 0 1 1 12 0a6 6 0 0 1-12 0"
              />
            </svg>
          </button>
          <button
            ref={burgerRef}
            className="w-10 h-10 grid place-items-center rounded-full bg-charcoal text-ceramic"
            aria-label="منو"
            title="منو"
          >
            <svg width="18" height="18" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M4 6h16v2H4zm0 5h16v2H4zm0 5h16v2H4z"
              />
            </svg>
          </button>
        </div>
      </Container>

      {/* Mobile panel */}
      <div
        ref={mobilePanelRef}
        className="md:hidden bg-ceramic/95 backdrop-blur border-b border-g300"
      >
        <Container className="py-4">
          <nav className="grid gap-2 text-charcoal text-base">
            <a className="py-2 hover:text-brass" href="#collections">
              کالکشن‌ها
            </a>
            <a className="py-2 hover:text-brass" href="#inspiration">
              الهام
            </a>
            <a className="py-2 hover:text-brass" href="#journal">
              ژورنال
            </a>
            <a className="py-2 hover:text-brass" href="#showroom">
              شوروم
            </a>
            <a className="py-2 hover:text-brass" href="#contact">
              تماس
            </a>
          </nav>
          <div className="pt-4">
            <button className="w-full py-3 rounded-full bg-brass text-white text-sm shadow-brass">
              رزرو مشاوره
            </button>
          </div>
        </Container>
      </div>

      {/* Search overlay */}
      <div
        ref={searchPanelRef}
        className="fixed inset-0 z-[60] bg-[rgba(0,0,0,.45)] opacity-0 pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute inset-x-0 top-16">
          <Container>
            <div className="rounded-2xl bg-ceramic p-4 shadow-soft border border-g300">
              <div className="flex items-center gap-3">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  className="opacity-70"
                >
                  <path
                    fill="currentColor"
                    d="m21.53 20.47l-4.7-4.7A7.5 7.5 0 1 0 16 17.5l4.7 4.7zM4.5 10.5a6 6 0 1 1 12 0a6 6 0 0 1-12 0"
                  />
                </svg>
                <input
                  className="search-input flex-1 bg-transparent outline-none text-charcoal placeholder:text-g500"
                  placeholder="جست‌وجوی توصیفی: «کاشی سفید براق برای حمام کوچک»"
                  dir="rtl"
                />
                <button className="search-overlay-close text-sm px-3 py-1 rounded-full bg-g300 hover:bg-g500 transition">
                  بستن
                </button>
              </div>
            </div>
          </Container>
        </div>
      </div>
    </header>
  );
}
