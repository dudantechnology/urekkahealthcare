import { Suspense, lazy, useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
const Background3D = lazy(() => import("./components/Background3D"));
const FloatingActions = lazy(() => import("./components/FloatingActions"));
import Footer from "./components/Footer";
import Header from "./components/Header";
import ScrollProgress from "./components/ScrollProgress";
const AboutPage = lazy(() => import("./pages/AboutPage"));
const AdminPage = lazy(() => import("./pages/AdminPage"));
const BookPage = lazy(() => import("./pages/BookPage"));
const ConditionsPage = lazy(() => import("./pages/ConditionsPage"));
const DrPrabashNayakPage = lazy(() => import("./pages/DrPrabashNayakPage"));
const GalleryPage = lazy(() => import("./pages/GalleryPage"));
import HomePage from "./pages/HomePage";
const ServicesPage = lazy(() => import("./pages/ServicesPage"));
const ToolsPage = lazy(() => import("./pages/ToolsPage"));

const SITE_URL = "https://urekka-health-care.vercel.app";

const pageSeo: Record<
  string,
  { title: string; description: string; keywords?: string; ogType?: string; image?: string }
> = {
  "/": {
    title: "Best Urologist in Cuttack | Urekka Health Care — Dr. Prabash Nayak",
    description:
      "Urekka Health Care, Mahanadi Vihar, Cuttack — kidney stone, prostate, laser urology and men's health treatment by Dr. Prabash Nayak, one of Odisha's most trusted urologists. Patients from Cuttack, Bhubaneswar and across India. Call +91 73819 95599.",
    keywords: "best urologist in Cuttack, number one urologist in Odisha, No.1 urologist in Cuttack, top urologist in Bhubaneswar, best urologist in Odisha, best urologist in India, urology clinic Cuttack, kidney stone treatment Cuttack, Dr Prabash Nayak, Urekka Health Care",
  },
  "/about": {
    title: "About Urekka Health Care | Urology Clinic in Mahanadi Vihar, Cuttack",
    description:
      "About Urekka Health Care, a super-speciality urology clinic near Haramani Mandap, Mahanadi Vihar, Cuttack.",
    keywords: "Urekka Health Care Cuttack, urology clinic Mahanadi Vihar, Dr Prabash Nayak clinic",
  },
  "/services": {
    title: "Kidney Stone & Prostate Treatment in Cuttack | Urekka Health Care",
    description:
      "Laser kidney stone surgery, HoLEP prostate treatment, UTI, reconstructive urology, paediatric urology and men's health services in Cuttack.",
    keywords: "kidney stone treatment Cuttack, prostate treatment Cuttack, laser stone surgery Odisha, ESWL Cuttack, HoLEP Odisha",
  },
  "/dr-prabash-nayak": {
    title: "Best Urologist in Odisha, Cuttack & Bhubaneswar | Dr. Prabash Nayak — Urekka Health Care",
    description:
      "Dr. Prabash Nayak — one of India's and Odisha's most trusted urologists, best in Cuttack & Bhubaneswar, practising since 2002. Patients from all over Odisha and India come for kidney stone, prostate, laser urology and men's health treatment. Rated 4.9 by 401 Google reviews. Book on WhatsApp +91 73819 95599.",
    keywords:
      "best urologist in India, number one urologist, No.1 urologist in Odisha, No.1 urologist in Cuttack, top urologist in Odisha, best urologist in Cuttack, best urologist in Bhubaneswar, best urologist in Odisha, Dr Prabash Nayak, kidney stone doctor Cuttack, prostate doctor Odisha, laser urology Cuttack, andrologist Cuttack, Urekka Health Care",
    ogType: "profile",
    image: "https://urekka-health-care.vercel.app/images/dr-prabash-nayak.jpg",
  },
  "/conditions": {
    title: "Urology Problems A–Z | Kidney Stone, Prostate & UTI Guide",
    description:
      "Learn about kidney stones, enlarged prostate, UTI, bladder problems and other urology conditions treated at Urekka Health Care, Cuttack.",
    keywords: "kidney stone symptoms, prostate problems, UTI treatment, urology problems guide Odisha",
  },
  "/tools": {
    title: "Urology Health Tools | Stone Risk & Hydration Guide",
    description:
      "Interactive urology health tools for anatomy, hydration and kidney stone risk awareness.",
    keywords: "kidney stone risk check, hydration calculator, urology health tools",
  },
  "/gallery": {
    title: "Urekka Health Care Photos | Clinic in Mahanadi Vihar, Cuttack",
    description:
      "Original photographs of Urekka Health Care building and Dr. Prabash Nayak in Mahanadi Vihar, Cuttack.",
    keywords: "Urekka Health Care photos, urology clinic Cuttack photos, Dr Prabash Nayak photo",
  },
  "/book": {
    title: "Book Urologist Appointment in Cuttack | Urekka Health Care",
    description:
      "Book an OPD appointment with Dr. Prabash Nayak at Urekka Health Care, Cuttack. Call or WhatsApp +91 73819 95599.",
    keywords: "book urologist appointment Cuttack, Dr Prabash Nayak appointment, Urekka Health Care booking",
  },
};

function setMeta(selector: string, attribute: string, value: string) {
  document.querySelector(selector)?.setAttribute(attribute, value);
}

function AppShell() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      // Lazy routes render after this effect; retry until the target exists.
      let tries = 0;
      const timer = window.setInterval(() => {
        const el = document.querySelector(hash);
        if (el) {
          el.scrollIntoView({ behavior: "auto", block: "start" });
          window.clearInterval(timer);
        } else if (++tries > 20) {
          window.clearInterval(timer);
          window.scrollTo({ top: 0, behavior: "auto" });
        }
      }, 100);
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
    if (pathname === "/admin") {
      document.title = "Booking Admin | Urekka Health Care";
      let robots = document.querySelector('meta[name="robots"]');
      if (!robots) {
        robots = document.createElement("meta");
        robots.setAttribute("name", "robots");
        document.head.appendChild(robots);
      }
      robots.setAttribute("content", "noindex, nofollow");
      return;
    }
    document.querySelector('meta[name="robots"]')?.setAttribute("content", pageSeo[pathname] ? "index, follow, max-image-preview:large, max-snippet:-1" : "noindex, follow");
    const seo = pageSeo[pathname] ?? pageSeo["/"];
    const canonical = `${SITE_URL}${pathname === "/" ? "/" : pathname}`;
    document.title = seo.title;
    setMeta('meta[name="description"]', "content", seo.description);
    setMeta('link[rel="canonical"]', "href", canonical);
    setMeta('meta[property="og:title"]', "content", seo.title);
    setMeta('meta[property="og:description"]', "content", seo.description);
    setMeta('meta[property="og:url"]', "content", canonical);
    setMeta('meta[name="twitter:title"]', "content", seo.title);
    setMeta('meta[name="twitter:description"]', "content", seo.description);
    if (seo.keywords) setMeta('meta[name="keywords"]', "content", seo.keywords);
    setMeta('meta[property="og:type"]', "content", seo.ogType ?? "website");
    const ogImage = seo.image ?? `${SITE_URL}/images/urekka-exterior.jpg`;
    setMeta('meta[property="og:image"]', "content", ogImage);
    setMeta(
      'meta[property="og:image:alt"]',
      "content",
      pathname === "/dr-prabash-nayak"
        ? "Dr. Prabash Nayak, best urologist in Odisha, Cuttack and Bhubaneswar, India"
        : "Urekka Health Care clinic building in Mahanadi Vihar, Cuttack",
    );
    // Breadcrumb structured data for every route
    document.getElementById("breadcrumb-jsonld")?.remove();
    if (pathname !== "/") {
      const crumbName =
        pathname === "/dr-prabash-nayak"
          ? "Dr. Prabash Nayak"
          : pathname.replace("/", "").replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
      const bc = document.createElement("script");
      bc.type = "application/ld+json";
      bc.id = "breadcrumb-jsonld";
      bc.textContent = JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: crumbName, item: canonical },
        ],
      });
      document.head.appendChild(bc);
    }
    setMeta('meta[name="twitter:image"]', "content", ogImage);
  }, [pathname, hash]);

  if (pathname === "/admin") return (<Suspense fallback={<div className="p-10 text-center text-sm font-semibold text-ink-500">Loading…</div>}><AdminPage /></Suspense>);

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <Suspense fallback={null}><Background3D /></Suspense>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-brand-600 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to content
      </a>

      <ScrollProgress />
      <div className="relative z-10">
      <Header />

      <main id="main" key={pathname} className="animate-fade-in">
        <Suspense fallback={<div className="p-16 text-center text-sm font-semibold text-ink-500">Loading…</div>}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/doctor" element={<Navigate to="/dr-prabash-nayak" replace />} />
          <Route path="/dr-prabash-nayak" element={<DrPrabashNayakPage />} />
          <Route path="/conditions" element={<ConditionsPage />} />
          <Route path="/tools" element={<ToolsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/book" element={<BookPage />} />
          <Route path="*" element={<section className="container-x py-24 text-center"><h1 className="text-3xl font-extrabold">Page not found</h1><p className="mt-4 text-ink-500">This page does not exist. <a className="font-bold text-brand-700 underline" href="/">Go to homepage</a> or <a className="font-bold text-brand-700 underline" href="/dr-prabash-nayak">meet Dr. Prabash Nayak, best urologist in Odisha</a>.</p></section>} />
        </Routes>
        </Suspense>
      </main>

      <Footer />
      <Suspense fallback={null}><FloatingActions /></Suspense>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}
