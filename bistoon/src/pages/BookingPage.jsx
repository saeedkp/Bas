import React, { useMemo, useRef, useState, useLayoutEffect } from "react";
import { gsap } from "gsap";

const Container = ({ children, className = "" }) => (
  <div className={`container-safe ${className}`}>{children}</div>
);

// داده‌های ساختگی اسلات‌ها (تاریخ/ساعت) — می‌تونی هر زمان تغییر بدی
const buildSlots = (days = 10) => {
  const base = new Date();
  const out = [];
  for (let i = 0; i < days; i++) {
    const d = new Date(base);
    d.setDate(base.getDate() + i + 1);
    const key = d.toISOString().slice(0, 10); // YYYY-MM-DD
    out.push({
      date: key,
      faLabel: d.toLocaleDateString("fa-IR", {
        weekday: "long",
        month: "long",
        day: "2-digit",
      }),
      times: ["10:00", "11:30", "13:00", "15:00", "17:00", "18:30"],
    });
  }
  return out;
};

const FIELD = {
  NAME: "name",
  PHONE: "phone",
  EMAIL: "email",
  TYPE: "type",
  CITY: "city",
  SHOWROOM: "showroom",
  DATE: "date",
  TIME: "time",
  NOTES: "notes",
};

const TYPES = [
  { id: "inperson", label: "مشاوره حضوری در شوروم" },
  { id: "online", label: "مشاوره آنلاین (ویدئویی)" },
  { id: "visit", label: "بازدید حضوری پروژه" },
];

const CITIES = ["تهران", "کرج", "اصفهان"];
const SHOWROOMS = {
  تهران: ["شوروم مرکزی ونک", "شعبه الهیه"],
  کرج: ["شعبه گوهردشت"],
  اصفهان: ["نمایندگی چهارباغ"],
};

function SectionCard({ title, children }) {
  return (
    <div className="rounded-2xl bg-white shadow-soft p-5 md:p-6">
      {title ? (
        <h3 className="text-lg md:text-xl font-semibold mb-4 text-charcoal">
          {title}
        </h3>
      ) : null}
      {children}
    </div>
  );
}

// دکمه عمومی
function Btn({ as = "button", className = "", ...props }) {
  const Comp = as;
  return (
    <Comp
      className={`inline-flex items-center justify-center px-5 py-3 rounded-full text-sm transition
      bg-brass text-white shadow-brass hover:bg-terra ${className}`}
      {...props}
    />
  );
}

// انتخاب نوع مشاوره
function TypeSelector({ value, onChange }) {
  return (
    <div className="grid sm:grid-cols-3 gap-3">
      {TYPES.map((t) => (
        <label
          key={t.id}
          className={`cursor-pointer rounded-xl border p-4 text-sm
          ${
            value === t.id
              ? "border-brass bg-ceramic"
              : "border-g300 bg-white hover:border-brass/60"
          }`}
        >
          <input
            type="radio"
            name="type"
            className="hidden"
            checked={value === t.id}
            onChange={() => onChange(t.id)}
          />
          <div className="flex items-center gap-3">
            <span
              className={`w-4 h-4 rounded-full border ${
                value === t.id ? "border-brass bg-brass" : "border-g500"
              }`}
            />
            <span>{t.label}</span>
          </div>
        </label>
      ))}
    </div>
  );
}

// انتخاب شهر/شوروم
function ShowroomSelector({ city, showroom, onCity, onShowroom }) {
  const showrooms = SHOWROOMS[city] || [];
  return (
    <div className="grid md:grid-cols-2 gap-4">
      <div>
        <label className="block text-sm mb-2">شهر</label>
        <select
          value={city}
          onChange={(e) => onCity(e.target.value)}
          className="w-full rounded-lg border border-g300 px-3 py-2 text-sm bg-white"
        >
          <option value="">انتخاب کنید</option>
          {CITIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-sm mb-2">شوروم</label>
        <select
          value={showroom}
          onChange={(e) => onShowroom(e.target.value)}
          className="w-full rounded-lg border border-g300 px-3 py-2 text-sm bg-white"
          disabled={!city}
        >
          <option value="">انتخاب کنید</option>
          {showrooms.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

// انتخاب تاریخ/ساعت
function DateTimePicker({ slots, selectedDate, selectedTime, onPick }) {
  return (
    <div className="grid lg:grid-cols-[1.2fr_.8fr] gap-6">
      <div className="rounded-xl border border-g300 p-4">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 max-h-[320px] overflow-auto no-scrollbar">
          {slots.map((d) => (
            <button
              key={d.date}
              onClick={() => onPick({ date: d.date, time: "" })}
              className={`text-right rounded-lg p-3 border transition
              ${
                selectedDate === d.date
                  ? "border-brass bg-ceramic"
                  : "border-g300 hover:border-brass/60 bg-white"
              }`}
            >
              <div className="text-sm">{d.faLabel}</div>
              <div className="text-xs text-g500 ltr">{d.date}</div>
            </button>
          ))}
        </div>
      </div>
      <div className="rounded-xl border border-g300 p-4">
        <div className="text-sm mb-3">
          ساعت‌های قابل رزرو
          {!selectedDate && (
            <span className="text-g500"> — ابتدا تاریخ را انتخاب کنید</span>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {selectedDate
            ? slots
                .find((x) => x.date === selectedDate)
                ?.times.map((t) => (
                  <button
                    key={t}
                    onClick={() => onPick({ date: selectedDate, time: t })}
                    className={`px-4 py-2 rounded-full border text-sm transition
                    ${
                      selectedTime === t
                        ? "border-brass bg-ceramic"
                        : "border-g300 bg-white hover:border-brass/60"
                    }`}
                  >
                    {t}
                  </button>
                ))
            : null}
        </div>
      </div>
    </div>
  );
}

// آپلود پلان + یادداشت
function Attachments({ notes, onNotes, file, onFile }) {
  return (
    <div className="grid md:grid-cols-[1fr_.8fr] gap-6">
      <div>
        <label className="block text-sm mb-2">توضیحات (اختیاری)</label>
        <textarea
          rows={5}
          value={notes}
          onChange={(e) => onNotes(e.target.value)}
          placeholder="توضیح کوتاه درباره فضا، سبک مورد علاقه، محدودیت‌ها…"
          className="w-full rounded-lg border border-g300 px-3 py-2 text-sm bg-white"
        />
      </div>
      <div>
        <label className="block text-sm mb-2">آپلود پلان (اختیاری)</label>
        <input
          type="file"
          accept=".jpg,.jpeg,.png,.pdf"
          onChange={(e) => onFile(e.target.files?.[0] || null)}
          className="w-full rounded-lg border border-g300 px-3 py-2 text-sm bg-white"
        />
        {file ? (
          <div className="text-xs mt-2 text-g700 truncate">
            فایل انتخاب‌شده: {file.name}
          </div>
        ) : (
          <div className="text-xs mt-2 text-g500">
            فرمت‌های مجاز: JPG, PNG, PDF — حداکثر ۱۰ مگابایت
          </div>
        )}
      </div>
    </div>
  );
}

// اطلاعات تماس
function ContactForm({ fields, onChange }) {
  return (
    <div className="grid md:grid-cols-3 gap-4">
      <div>
        <label className="block text-sm mb-2">نام و نام خانوادگی</label>
        <input
          value={fields[FIELD.NAME] || ""}
          onChange={(e) => onChange(FIELD.NAME, e.target.value)}
          placeholder="نام کامل"
          className="w-full rounded-lg border border-g300 px-3 py-2 text-sm bg-white"
        />
      </div>
      <div>
        <label className="block text-sm mb-2">شماره تماس</label>
        <input
          value={fields[FIELD.PHONE] || ""}
          onChange={(e) => onChange(FIELD.PHONE, e.target.value)}
          placeholder="09xxxxxxxxx"
          className="w-full rounded-lg border border-g300 px-3 py-2 text-sm bg-white ltr"
        />
      </div>
      <div>
        <label className="block text-sm mb-2">ایمیل (اختیاری)</label>
        <input
          value={fields[FIELD.EMAIL] || ""}
          onChange={(e) => onChange(FIELD.EMAIL, e.target.value)}
          placeholder="you@example.com"
          className="w-full rounded-lg border border-g300 px-3 py-2 text-sm bg-white ltr"
        />
      </div>
    </div>
  );
}

function Summary({ data, onConfirm, disabled }) {
  const code = useMemo(
    () =>
      "B-" +
      Math.random().toString(36).slice(2, 5).toUpperCase() +
      "-" +
      Math.random().toString(36).slice(2, 5).toUpperCase(),
    // eslint-disable-next-line
    [data?.date, data?.time, data?.name]
  );
  return (
    <div className="rounded-xl border border-g300 p-4 md:p-5 bg-ceramic">
      <div className="grid sm:grid-cols-2 gap-4 text-sm">
        <div>
          <div className="text-g500 mb-1">نوع مشاوره</div>
          <div className="text-g700">
            {TYPES.find((t) => t.id === data.type)?.label || "-"}
          </div>
        </div>
        <div>
          <div className="text-g500 mb-1">تاریخ و ساعت</div>
          <div className="text-g700 ltr">
            {data.date ? data.date : "-"} {data.time ? `• ${data.time}` : ""}
          </div>
        </div>
        <div>
          <div className="text-g500 mb-1">شهر / شوروم</div>
          <div className="text-g700">
            {data.city || "-"} {data.showroom ? `• ${data.showroom}` : ""}
          </div>
        </div>
        <div>
          <div className="text-g500 mb-1">نام / تماس</div>
          <div className="text-g700">
            {data.name || "-"} {data.phone ? `• ${data.phone}` : ""}
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between">
        <div className="text-xs text-g500">
          پس از تأیید، پیامک/ایمیل تأیید ارسال می‌شود.
        </div>
        <Btn
          onClick={() => onConfirm(code)}
          disabled={disabled}
          className={disabled ? "opacity-60 cursor-not-allowed" : ""}
        >
          تأیید و رزرو
        </Btn>
      </div>
    </div>
  );
}

function SuccessModal({ open, code, onClose }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/40">
      <div className="w-full max-w-md rounded-2xl bg-white shadow-soft p-6 text-center">
        <div className="w-14 h-14 mx-auto rounded-full bg-brass text-white flex items-center justify-center shadow-brass">
          ✓
        </div>
        <h4 className="mt-4 text-xl font-semibold text-charcoal">
          رزرو با موفقیت ثبت شد
        </h4>
        <p className="mt-2 text-sm text-g700">کد پیگیری شما:</p>
        <div className="mt-2 font-mono text-lg ltr">{code}</div>
        <p className="mt-3 text-xs text-g500">
          جزئیات برای شما پیامک/ایمیل شد. در صورت نیاز با شما تماس می‌گیریم.
        </p>
        <div className="mt-6">
          <Btn onClick={onClose}>باشه</Btn>
        </div>
      </div>
    </div>
  );
}

export default function BookingPage() {
  const wrap = useRef(null);
  const [slots] = useState(() => buildSlots(12));

  const [form, setForm] = useState({
    [FIELD.TYPE]: "inperson",
    [FIELD.CITY]: "تهران",
    [FIELD.SHOWROOM]: SHOWROOMS["تهران"][0],
    [FIELD.DATE]: slots?.[0]?.date || "",
    [FIELD.TIME]: slots?.[0]?.times?.[0] || "",
    [FIELD.NAME]: "",
    [FIELD.PHONE]: "",
    [FIELD.EMAIL]: "",
    [FIELD.NOTES]: "",
  });
  const [file, setFile] = useState(null);
  const [success, setSuccess] = useState({ open: false, code: "" });

  // ورود لطیف
  useLayoutEffect(() => {
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    )?.matches;
    const ctx = gsap.context(() => {
      gsap.from(".bk-step", {
        y: 16,
        opacity: 0,
        duration: reduce ? 0 : 0.7,
        stagger: 0.07,
        ease: "power2.out",
      });
    }, wrap);
    return () => ctx.revert();
  }, []);

  const update = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const canConfirm =
    form[FIELD.TYPE] &&
    form[FIELD.DATE] &&
    form[FIELD.TIME] &&
    form[FIELD.NAME]?.trim() &&
    /^09\d{9}$/.test(form[FIELD.PHONE] || "");

  const handleConfirm = (code) => {
    // ذخیره در localStorage صرفاً برای دمو
    const payload = {
      ...form,
      fileName: file?.name || null,
      code,
      ts: Date.now(),
    };
    try {
      const prev = JSON.parse(localStorage.getItem("bistoon_bookings") || "[]");
      prev.push(payload);
      localStorage.setItem("bistoon_bookings", JSON.stringify(prev));
    } catch {}
    setSuccess({ open: true, code });
  };

  return (
    <div ref={wrap} className="bg-ceramic min-h-[100dvh]">
      {/* هدر ساده صفحه */}
      <header className="sticky top-0 z-40 bg-ceramic/70 backdrop-blur border-b border-g300">
        <Container className="py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="w-9 h-9 rounded-full bg-charcoal" />
            <span className="font-semibold">رزرو مشاوره طراحی</span>
          </div>
          <a href="/" className="text-sm hover:text-brass">
            بازگشت به صفحه اصلی
          </a>
        </Container>
      </header>

      {/* بدنه */}
      <main className="py-8 md:py-12">
        <Container className="grid lg:grid-cols-[1.2fr_.8fr] gap-6">
          <div className="space-y-6">
            <SectionCard title="نوع مشاوره">
              <div className="bk-step">
                <TypeSelector
                  value={form[FIELD.TYPE]}
                  onChange={(v) => update(FIELD.TYPE, v)}
                />
              </div>
            </SectionCard>

            <SectionCard title="شهر و شوروم (برای حضوری)">
              <div className="bk-step">
                <ShowroomSelector
                  city={form[FIELD.CITY]}
                  showroom={form[FIELD.SHOWROOM]}
                  onCity={(v) => {
                    update(FIELD.CITY, v);
                    update(FIELD.SHOWROOM, "");
                  }}
                  onShowroom={(v) => update(FIELD.SHOWROOM, v)}
                />
                {form[FIELD.TYPE] === "online" ? (
                  <p className="mt-3 text-xs text-g500">
                    * برای مشاوره آنلاین، انتخاب شهر/شوروم الزامی نیست.
                  </p>
                ) : null}
              </div>
            </SectionCard>

            <SectionCard title="انتخاب تاریخ و ساعت">
              <div className="bk-step">
                <DateTimePicker
                  slots={slots}
                  selectedDate={form[FIELD.DATE]}
                  selectedTime={form[FIELD.TIME]}
                  onPick={({ date, time }) => {
                    if (date) update(FIELD.DATE, date);
                    if (typeof time === "string") update(FIELD.TIME, time);
                  }}
                />
              </div>
            </SectionCard>

            <SectionCard title="اطلاعات تماس و توضیحات">
              <div className="bk-step space-y-5">
                <ContactForm fields={form} onChange={update} />
                <Attachments
                  notes={form[FIELD.NOTES]}
                  onNotes={(v) => update(FIELD.NOTES, v)}
                  file={file}
                  onFile={setFile}
                />
              </div>
            </SectionCard>
          </div>

          {/* خلاصه و تأیید */}
          <div className="space-y-6">
            <SectionCard title="خلاصه رزرو">
              <div className="bk-step">
                <Summary
                  data={{
                    type: form[FIELD.TYPE],
                    date: form[FIELD.DATE],
                    time: form[FIELD.TIME],
                    city: form[FIELD.CITY],
                    showroom: form[FIELD.SHOWROOM],
                    name: form[FIELD.NAME],
                    phone: form[FIELD.PHONE],
                  }}
                  onConfirm={handleConfirm}
                  disabled={!canConfirm}
                />
                {!/^09\d{9}$/.test(form[FIELD.PHONE] || "") ? (
                  <p className="mt-3 text-xs text-red-600">
                    لطفاً شماره تماس معتبر (11 رقمی با 09) وارد کنید.
                  </p>
                ) : null}
              </div>
            </SectionCard>

            <div className="rounded-2xl p-5 bg-white shadow-soft">
              <h4 className="text-sm font-semibold mb-3">راهنما</h4>
              <ul className="text-sm text-g700 space-y-1 leading-7">
                <li>
                  • امکان تغییر یا لغو رزرو تا ۲۴ ساعت قبل از زمان تعیین‌شده.
                </li>
                <li>
                  • برای مشاوره آنلاین، لینک جلسه پس از تأیید ارسال می‌شود.
                </li>
                <li>
                  • برای بازدید پروژه، هماهنگی آدرس پس از تأیید انجام خواهد شد.
                </li>
              </ul>
            </div>
          </div>
        </Container>
      </main>

      {/* فوتر مینیمال */}
      <footer className="mt-10 py-8 border-t border-g300 text-sm text-g700">
        <Container className="flex items-center justify-between">
          <div>© {new Date().getFullYear()} Bistoon</div>
          <div className="flex gap-4">
            <a href="/downloads" className="hover:text-brass">
              دانلودها
            </a>
            <a href="/faq" className="hover:text-brass">
              سوالات متداول
            </a>
            <a href="/contact" className="hover:text-brass">
              تماس با ما
            </a>
          </div>
        </Container>
      </footer>

      {/* مودال موفقیت */}
      <SuccessModal
        open={success.open}
        code={success.code}
        onClose={() => setSuccess({ open: false, code: "" })}
      />
    </div>
  );
}
