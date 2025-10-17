import React, { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./routes/ScrollToTop";
import ScrollToAnchor from "./routes/ScrollToAnchor";

// 🌟 Lazy-load top-level pages
const LandingPage = lazy(() => import("./pages/LandingPage"));
const CollectionsPage = lazy(() => import("./pages/CollectionsPage"));
const PLPPage = lazy(() => import("./pages/PLP"));
const VirtualShowroomPage = lazy(() => import("./pages/VirtualShowroomPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const FAQPage = lazy(() => import("./pages/FAQPage"));
const JournalPage = lazy(() => import("./pages/JournalPage"));
const ArticlePage = lazy(() => import("./pages/ArticlePage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const InspirationPage = lazy(() => import("./pages/InspirationPage"));
const ProjectDetailPage = lazy(() => import("./pages/ProjectDetailPage"));

// // Optional placeholders — create real ones later if you like
// const ProductsPage = lazy(() => import("./pages/ProductsPage")); // create file or remove route
// const JournalPage = lazy(() => import("./pages/JournalPage")); // create file or remove route
// const InspirationPage = lazy(() => import("./pages/InspirationPage")); // create file or remove route
const ProductPage = lazy(() => import("./pages/ProductPage"));
const BookingPage = lazy(() => import("./pages/BookingPage"));
const NotFound = lazy(() => import("./routes/NotFound"));

export default function App() {
  return (
    <>
      {/* Scroll management */}
      <ScrollToTop />
      <ScrollToAnchor />

      <Suspense
        fallback={<div className="p-8 text-center">در حال بارگذاری…</div>}
      >
        <Routes>
          {/* Home / Landing (also supports section anchors like /#products) */}
          <Route path="/" element={<LandingPage />} />

          {/* Dedicated pages */}
          <Route path="/collections" element={<CollectionsPage />} />
          <Route path="/products" element={<PLPPage />} />
          <Route path="/product/:slug" element={<ProductPage />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/virtual-showroom" element={<VirtualShowroomPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/faq" element={<FAQPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/journal" element={<JournalPage />} />
          <Route path="/journal/:slug" element={<ArticlePage />} />
          <Route path="/inspiration" element={<InspirationPage />} />
          <Route path="/project/:slug" element={<ProjectDetailPage />} />

          {/* <Route path="/journal" element={<JournalPage />} /> */}
          {/* <Route path="/inspiration" element={<InspirationPage />} /> */}

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
}
