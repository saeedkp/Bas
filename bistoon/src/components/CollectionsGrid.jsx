import React from "react";
import CollectionCard from "./CollectionCard";

const Container = ({ children, className = "" }) => (
  <div className={`container-safe ${className}`}>{children}</div>
);

export default function CollectionsGrid() {
  const collections = [
    {
      title: "سنگ‌های رگه‌دار",
      subtitle: "رگه‌های طلایی و خاکستری در سنگ‌های طبیعی لوکس",
      img: "https://images.pexels.com/photos/8580764/pexels-photo-8580764.jpeg?auto=compress&cs=tinysrgb&w=1600", // marble veins close-up
    },
    {
      title: "تراکوتا",
      subtitle: "گرمای رنگ‌های خاکی و بافت دست‌ساز در سطوح سفالی",
      img: "https://images.pexels.com/photos/3815584/pexels-photo-3815584.jpeg?auto=compress&cs=tinysrgb&w=1600", // terracotta tiles
    },
    {
      title: "مترو",
      subtitle: "کاشی‌های سفید براق برای فضاهای مینیمال شهری",
      img: "https://images.pexels.com/photos/6585753/pexels-photo-6585753.jpeg?auto=compress&cs=tinysrgb&w=1600", // subway white tiles
    },
  ];

  return (
    <section className="py-16 bg-ceramic">
      <Container>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {collections.map((c, i) => (
            <CollectionCard key={i} {...c} />
          ))}
        </div>
      </Container>
    </section>
  );
}
