// src/components/products.js
import images from "./images";

const products = images.slice(0, 20).map((img, i) => {
  const data = [
    {
      title: "سنگ رگه‌دار نِرو 60×120",
      designer: "Bistoon Studio",
      collection: "Marble Veins",
      colors: ["مشکی", "طلایی"],
      dimensions: ["60×120", "80×80"],
      material: "Porcelain",
      finish: ["براق", "پولیش"],
      brand: "Bistoon",
      usage: ["کف", "دیوار", "فضای لوکس"],
    },
    {
      title: "تراکوتا گرم 30×90",
      designer: "Atelier Clay",
      collection: "Terracotta",
      colors: ["آجری", "خاکی"],
      dimensions: ["30×90", "20×60"],
      material: "Ceramic",
      finish: ["مات", "تکسچر طبیعی"],
      brand: "Bistoon",
      usage: ["دیوار", "آشپزخانه", "بک‌اسپلش"],
    },
    {
      title: "مترو سفید براق 10×20",
      designer: "MetroLine",
      collection: "Subway",
      colors: ["سفید"],
      dimensions: ["10×20"],
      material: "Ceramic",
      finish: ["براق"],
      brand: "Bistoon",
      usage: ["دیوار", "سرویس بهداشتی", "فضای مدرن"],
    },
    {
      title: "فیدنزا تاوپ 60×60",
      designer: "Linea Casa",
      collection: "Fidenza",
      colors: ["تاوپ", "خاکستری"],
      dimensions: ["60×60"],
      material: "Porcelain",
      finish: ["مات"],
      brand: "Bistoon",
      usage: ["کف", "فضاهای پرتردد"],
    },
    {
      title: "فیدنزا خاکستری 30×60",
      designer: "Linea Casa",
      collection: "Fidenza",
      colors: ["خاکستری"],
      dimensions: ["30×60"],
      material: "Ceramic",
      finish: ["مات"],
      brand: "Bistoon",
      usage: ["دیوار"],
    },
    {
      title: "ضد اسید صنعتی 20×20",
      designer: "TechLab",
      collection: "Industrial",
      colors: ["ذغالی"],
      dimensions: ["20×20"],
      material: "Porcelain",
      finish: ["مات"],
      brand: "Bistoon",
      usage: ["کف", "محیط صنعتی"],
    },
    {
      title: "استون بیسیک 20×20",
      designer: "CoreLine",
      collection: "Stone Basic",
      colors: ["خاکستری میانی"],
      dimensions: ["20×20"],
      material: "Ceramic",
      finish: ["نیمه‌مات"],
      brand: "Bistoon",
      usage: ["دیوار/کف سبک"],
    },
  ];

  // داده‌ها را در حلقه تکرار می‌کنیم تا به 20 عدد برسد
  const info = data[i % data.length];
  const slug = info.title
    .replace(/\s+/g, "-")
    .replace(/[^\u0600-\u06FF\w-]/g, "");

  return {
    id: i + 1,
    slug,
    imgSrc: img,
    ...info,
  };
});

export default products;
