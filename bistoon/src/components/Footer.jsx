import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const Container = ({ children, className = "" }) => (
  <div className={`container-safe ${className}`}>{children}</div>
);

export default function Footer() {
  const rootRef = useRef(null);
  const blobsRef = useRef(null);

  useLayoutEffect(() => {
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;

    const ctx = gsap.context(() => {
      // Stagger in the 4 columns
      gsap.from(gsap.utils.toArray(".ft-col"), {
        opacity: 0,
        y: 20,
        duration: reduce ? 0 : 0.7,
        ease: "power2.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 85%",
          once: true,
        },
      });

      // Bottom bar fade-in
      gsap.from(".ft-bottom", {
        opacity: 0,
        y: 10,
        duration: reduce ? 0 : 0.6,
        ease: "power2.out",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 70%",
          once: true,
        },
      });

      if (!reduce) {
        // Ambient floating blobs in background
        const [b1, b2] = gsap.utils.toArray(".ft-blob");
        gsap.to(b1, {
          x: 16,
          y: -12,
          duration: 6,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        });
        gsap.to(b2, {
          x: -14,
          y: 10,
          duration: 7,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <footer
      ref={rootRef}
      id="contact"
      className="relative bg-charcoal text-ceramic pt-12 pb-8 overflow-hidden"
    >
      {/* soft ambient blobs */}
      <div
        ref={blobsRef}
        aria-hidden
        className="pointer-events-none absolute inset-0"
      >
        <div className="ft-blob absolute -right-16 -top-10 w-56 h-56 rounded-full bg-brass/10 blur-3xl" />
        <div className="ft-blob absolute -left-20 bottom-0 w-64 h-64 rounded-full bg-terra/10 blur-3xl" />
      </div>

      {/* subtle vignette */}
      <div
        aria-hidden
        className="absolute inset-0 [box-shadow:inset_0_0_160px_rgba(0,0,0,0.35)]"
      />

      <Container className="relative">
        <div className="grid md:grid-cols-4 gap-8">
          {/* col 1 */}
          <div className="ft-col space-y-3">
            <div className="text-xl font-semibold">بیستون</div>
            <p className="text-ceramic/70 text-sm">
              انتخاب‌های هنری برای معماران و دوست‌داران طراحی.
            </p>
          </div>

          {/* col 2 */}
          <div className="ft-col">
            <h5 className="mb-3 text-ceramic/80">لینک‌های سریع</h5>
            <ul className="space-y-2 text-sm text-ceramic/70">
              {[
                { href: "#collections", label: "کالکشن‌ها" },
                { href: "#inspiration", label: "الهام" },
                { href: "#journal", label: "ژورنال" },
              ].map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="
                      relative inline-block hover:text-brass transition-colors
                      after:content-[''] after:absolute after:-bottom-0.5 after:right-0
                      after:h-[2px] after:w-0 after:bg-brass after:transition-all after:duration-300
                      hover:after:w-full
                    "
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* col 3 */}
          <div className="ft-col">
            <h5 className="mb-3 text-ceramic/80">شوروم</h5>
            <ul className="space-y-2 text-sm text-ceramic/70">
              <li>تهران، خیابان، پلاک ۱۲</li>
              <li>شنبه تا پنجشنبه ۱۰–۱۹</li>
              <li>۰۲۱-۱۲۳۴۵۶۷۸</li>
            </ul>
          </div>

          {/* col 4 */}
          <div className="ft-col">
            <h5 className="mb-3 text-ceramic/80">خبرنامه</h5>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                // hook up to your API here
              }}
              className="flex gap-2"
            >
              <input
                type="email"
                required
                className="
                  flex-1 rounded-lg border border-white/30 bg-white text-charcoal px-3 py-2
                  placeholder:text-g500
                  focus:outline-none focus:ring-2 focus:ring-brass/40 focus:border-brass
                  transition
                "
                placeholder="ایمیل شما"
              />
              <button
                type="submit"
                className="
                  relative px-4 py-2 rounded-lg bg-brass text-white text-sm
                  hover:bg-terra transition focus:outline-none focus:ring-2 focus:ring-brass/40
                  overflow-hidden
                  group
                "
              >
                <span className="relative z-10">ارسال</span>
                {/* shimmer */}
                <span className="pointer-events-none absolute inset-0 -skew-x-12 translate-x-[-130%] bg-white/35 group-hover:translate-x-[130%] transition-transform duration-700" />
              </button>
            </form>
          </div>
        </div>

        <div className="ft-bottom mt-10 border-t border-white/10 pt-6 flex items-center justify-between">
          <p className="text-ceramic/60 text-sm">
            © {new Date().getFullYear()} Bistoon. تمامی حقوق محفوظ است.
          </p>

          <div className="flex gap-3">
            {/* social dots — turn into links if you have URLs */}
            {["#", "#", "#"].map((href, i) => (
              <a
                key={i}
                href={href}
                aria-label={`social-${i + 1}`}
                className="
                  w-8 h-8 rounded-full bg-ceramic/15 grid place-items-center
                  hover:bg-ceramic/25 transition
                  focus:outline-none focus:ring-2 focus:ring-brass/40
                "
              >
                <span className="block w-3 h-3 rounded-full bg-ceramic/70 group-hover:bg-white" />
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}
