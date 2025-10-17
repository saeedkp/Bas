import React, { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import CollectionsHero from "../components/CollectionsHero";
import CollectionsFilters from "../components/CollectionsFilters";
import CollectionsGrid from "../components/CollectionsGrid";
import Header from "../components/Header";
import Footer from "../components/Footer";
gsap.registerPlugin(ScrollTrigger);
export default function CollectionsPage() {
  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray("section[data-reveal]").forEach((sec) => {
        gsap.from(sec, {
          opacity: 0,
          y: 55,
          duration: 1.1,
          ease: "power3.out",
          immediateRender: false, // 👈 important with .from
          scrollTrigger: {
            trigger: sec,
            start: "top 85%",
            once: true, // play once; remove if you want repeat
          },
        });
      });

      // optional: if images affect layout
      ScrollTrigger.refresh();
    });

    return () => ctx.revert(); // 👈 clean up on unmount/remount (StrictMode)
  }, []);
  return (
    <div className="rtl bg-ceramic text-charcoal overflow-x-hidden">
      <div className="cursor-glow" aria-hidden="true"></div>
      <Header />

      <main className="w-[90%] m-auto font-pofak bg-ceramic text-charcoal">
        <CollectionsHero />
        <CollectionsFilters />
        <CollectionsGrid />
      </main>
      <Footer />
    </div>
  );
}
