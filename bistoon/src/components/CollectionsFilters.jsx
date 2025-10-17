import React, { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

export default function CollectionsFilters() {
  const root = useRef(null);
  const [active, setActive] = useState(null);
  const [sort, setSort] = useState("newest");

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // Animate filters in
      gsap.from(".filter-btn", {
        opacity: 0,
        y: 20,
        duration: 0.6,
        ease: "power3.out",
        stagger: 0.08,
        scrollTrigger: {
          trigger: root.current,
          start: "top 90%",
          once: true,
        },
      });

      gsap.from(".sort-select", {
        opacity: 0,
        y: 20,
        duration: 0.6,
        ease: "power3.out",
        delay: 0.3,
        scrollTrigger: {
          trigger: root.current,
          start: "top 90%",
          once: true,
        },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  const filters = ["برند", "سبک"];
  const sortOptions = [
    { value: "newest", label: "جدیدترین" },
    { value: "bestseller", label: "پرفروش‌ترین" },
    { value: "cheap", label: "ارزان‌ترین" },
    { value: "expensive", label: "گران‌ترین" },
  ];

  return (
    <div
      ref={root}
      className="
        flex flex-wrap items-center justify-between gap-4 py-8
        border-b border-g300
      "
    >
      {/* --- Filter Buttons --- */}
      <div className="flex gap-3 flex-wrap">
        {filters.map((filter, i) => {
          const isActive = active === filter;
          return (
            <button
              key={i}
              onClick={() => setActive(isActive ? null : filter)}
              className={`
                filter-btn px-4 py-2 rounded-full border text-sm transition-all duration-300
                ${
                  isActive
                    ? "bg-brass text-white border-transparent shadow-brass"
                    : "bg-white text-charcoal border-g300 hover:bg-brass hover:text-white"
                }
              `}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {/* --- Sort Dropdown --- */}
      <div className="relative sort-select">
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="
            appearance-none pl-8 pr-4 py-2 rounded-full
            border border-g300 text-sm bg-white text-charcoal
            hover:border-brass transition
            focus:outline-none focus:ring-2 focus:ring-brass/30
          "
        >
          {sortOptions.map((o) => (
            <option key={o.value} value={o.value}>
              مرتب‌سازی: {o.label}
            </option>
          ))}
        </select>
        {/* Chevron icon */}
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-g700 pointer-events-none">
          <svg
            viewBox="0 0 24 24"
            className="w-4 h-4 fill-current"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M6.7 8.7 12 14l5.3-5.3 1.4 1.4L12 16.8 5.3 10.1z" />
          </svg>
        </span>
      </div>
    </div>
  );
}
