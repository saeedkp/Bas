// نمونه‌ی سبک داده؛ بعداً به CMS وصل کن
const POSTS = [
  {
    id: "textured-tiles-1404",
    slug: "textured-tiles-1404",
    title: "ترند ۱۴۰۴: کاشی‌های بافت‌دار",
    excerpt: "مرور ترندهای متریال و تکنیک‌های نصب حرفه‌ای.",
    cover:
      "https://images.pexels.com/photos/6585753/pexels-photo-6585753.jpeg?auto=compress&cs=tinysrgb&w=1600",
    category: "ترندها",
    tags: ["کاشی", "بافت‌دار", "نصب"],
    author: { name: "تیم محتوا بیستون" },
    publishedAt: "2025-03-07",
    readMins: 6,
    // بلوک‌های محتوایی ساده (می‌تونی Markdown هم بکنی)
    content: [
      { type: "h2", text: "چرا بافت مهم است؟" },
      {
        type: "p",
        text: "بافت نور را می‌شکند، عمق می‌دهد و حتی در فضاهای مینیمال، نقطه‌ی تمرکز ایجاد می‌کند.",
      },
      {
        type: "img",
        src: "https://images.pexels.com/photos/6316066/pexels-photo-6316066.jpeg?auto=compress&cs=tinysrgb&w=1600",
        alt: "نمونه بافت",
      },
      { type: "h2", text: "توصیه‌های نصب" },
      {
        type: "ul",
        items: [
          "ملات مناسب با توجه به جذب آب انتخاب شود.",
          "فواصل بند یکنواخت (۲–۳ میلی‌متر).",
          "استفاده از صلیب و تراز لیزری.",
        ],
      },
      { type: "h2", text: "جمع‌بندی" },
      {
        type: "p",
        text: "کاشی‌های بافت‌دار اگر درست انتخاب و نصب شوند، جلوه‌ای پایدار و حرفه‌ای می‌سازند.",
      },
    ],
  },
  {
    id: "small-bath-choices",
    slug: "small-bath-choices",
    title: "راهنمای انتخاب برای حمام‌های کوچک",
    excerpt: "انتخاب کاشی مناسب برای فضاهای کوچک و روشن.",
    cover:
      "https://images.pexels.com/photos/6316066/pexels-photo-6316066.jpeg?auto=compress&cs=tinysrgb&w=1600",
    category: "راهنما",
    tags: ["حمام", "کوچک", "روشن"],
    author: { name: "گروه طراحی" },
    publishedAt: "2025-02-20",
    readMins: 5,
    content: [
      { type: "h2", text: "اصل روشنایی" },
      {
        type: "p",
        text: "رنگ‌های روشن، بندکشی هم‌خانواده و کاشی‌های براق کمک می‌کنند فضا بزرگ‌تر دیده شود.",
      },
      { type: "h2", text: "ابعاد پیشنهادی" },
      { type: "p", text: "۱۰×۲۰ مترو برای دیوار؛ ۶۰×۶۰ یا ۳۰×۶۰ برای کف." },
    ],
  },
  {
    id: "gloss-vs-matte-care",
    slug: "gloss-vs-matte-care",
    title: "نگهداری از سطوح براق و مات",
    excerpt: "نکات کلیدی برای دوام و درخشش متریال.",
    cover:
      "https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=1600",
    category: "نگهداری",
    tags: ["نگهداری", "براق", "مات"],
    author: { name: "واحد فنی" },
    publishedAt: "2025-01-15",
    readMins: 4,
    content: [
      { type: "h2", text: "مواد شوینده مناسب" },
      {
        type: "p",
        text: "از شوینده‌های بدون اسید استفاده کنید؛ سپس با دستمال میکروفایبر خشک کنید.",
      },
    ],
  },
];

export default POSTS;
