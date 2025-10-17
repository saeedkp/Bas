import React, { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Header from "../components/Header";
import Hero from "../components/Hero";
import BrandIntro from "../components/BrandIntro";
import FeaturedCollections from "../components/FeaturedCollections";
import InspirationTeaser from "../components/InspirationTeaser";
import JournalTeaser from "../components/JournalTeaser";
import Cta from "../components/Cta";
import Footer from "../components/Footer";
import ProductsSection from "../components/ProductsSection";

gsap.registerPlugin(ScrollTrigger);

export default function LandingPage() {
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
      <main>
        {/* make sure your sections have data-reveal */}
        <section data-reveal>
          <Hero />
        </section>
        <section data-reveal>
          <BrandIntro />
        </section>
        <section data-reveal id="collections">
          <FeaturedCollections />
        </section>
        <section data-reveal id="products">
          <ProductsSection />
        </section>
        <section data-reveal id="inspiration">
          <InspirationTeaser />
        </section>
        <section data-reveal id="journal">
          <JournalTeaser />
        </section>
        <section data-reveal>
          <Cta />
        </section>
      </main>
      <Footer />
    </div>
  );
}
