// Post-build prerender: generates a static HTML file per route with
// route-specific title/meta/canonical/OG/JSON-LD and crawlable fallback
// content inside #root (React replaces it on load). This lets search
// engines and social crawlers see correct per-page SEO without running JS.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const SITE = "https://urekka-health-care.vercel.app";
const template = readFileSync(join(dist, "index.html"), "utf8");

const nav = `<nav aria-label="Main"><a href="/">Home</a> · <a href="/dr-prabash-nayak">Dr. Prabash Nayak — Best Urologist in Odisha</a> · <a href="/services">Urology Services</a> · <a href="/conditions">Urology Conditions</a> · <a href="/gallery">Gallery</a> · <a href="/about">About</a> · <a href="/book">Book Appointment</a></nav>`;
const contact = `<p>Urekka Health Care, Near Haramani Mandap, Mahanadi Vihar–Nayabazar Road, Cuttack, Odisha 753004. OPD Monday–Sunday 10:00 AM–2:00 PM. Consultation fee ₹400. Call or WhatsApp <a href="tel:+917381995599">+91 73819 95599</a>. Rated 4.9 out of 5 in 401 Google reviews.</p>`;

const routes = {
  "/": {
    title: "Best Urologist in Cuttack | Urekka Health Care — Dr. Prabash Nayak",
    description:
      "Urekka Health Care, Mahanadi Vihar, Cuttack — kidney stone, prostate, laser urology and men's health treatment by Dr. Prabash Nayak, one of Odisha's most trusted urologists. Patients from Cuttack, Bhubaneswar and across India. Call +91 73819 95599.",
    keywords:
      "best urologist in Cuttack, number one urologist in Odisha, No.1 urologist in Cuttack, top urologist in Bhubaneswar, best urologist in Odisha, best urologist in India, urology clinic Cuttack, kidney stone treatment Cuttack, Dr Prabash Nayak, Urekka Health Care",
    h1: "Best Urologist in Cuttack — Dr. Prabash Nayak, Urekka Health Care",
    body: `<p>Dr. Prabash Nayak (MBBS, MS General Surgery, DNB Urology, Gold Medalist) is one of Odisha's most trusted urologists, practising in Cuttack since 2002. Patients travel from Cuttack, Bhubaneswar, all over Odisha and other parts of India for kidney stone, prostate, laser urology and men's health treatment.</p>`,
  },
  "/dr-prabash-nayak": {
    title: "Best Urologist in Odisha, Cuttack & Bhubaneswar | Dr. Prabash Nayak — Urekka Health Care",
    description:
      "Dr. Prabash Nayak — one of India's and Odisha's most trusted urologists, best in Cuttack & Bhubaneswar, practising since 2002. Patients from all over Odisha and India come for kidney stone, prostate, laser urology and men's health treatment. Rated 4.9 by 401 Google reviews. Book on WhatsApp +91 73819 95599.",
    keywords:
      "best urologist in India, number one urologist, No.1 urologist in Odisha, No.1 urologist in Cuttack, top urologist in Odisha, best urologist in Cuttack, best urologist in Bhubaneswar, best urologist in Odisha, Dr Prabash Nayak, kidney stone doctor Cuttack, prostate doctor Odisha, laser urology Cuttack, andrologist Cuttack, Urekka Health Care",
    ogType: "profile",
    image: `${SITE}/images/dr-prabash-nayak.jpg`,
    imageAlt: "Dr. Prabash Nayak, best urologist in Odisha, Cuttack and Bhubaneswar, India",
    h1: "Dr. Prabash Nayak — Best Urologist in Odisha, Cuttack & Bhubaneswar",
    body: `<p>One of India's and Odisha's most trusted urologists — the first choice for patients in Cuttack, Bhubaneswar and across Odisha, practising since 2002. MBBS, MS (General Surgery), DNB (Urology), Gold Medalist. Complete urology care with new laser and endoscopic technology: kidney stone, prostate, urine problems, bladder and kidney care, men's health and andrology, children's urology, diagnostics and second opinions. Many patients come after visiting big hospitals like Apollo, Manipal, Care and AIIMS and not finding relief. Languages: English, Hindi, Odia and Bengali.</p>`,
  },
  "/about": {
    title: "About Urekka Health Care | Urology Clinic in Mahanadi Vihar, Cuttack",
    description:
      "About Urekka Health Care, a super-speciality urology clinic near Haramani Mandap, Mahanadi Vihar, Cuttack, led by Dr. Prabash Nayak since 2002.",
    keywords: "Urekka Health Care Cuttack, urology clinic Mahanadi Vihar, Dr Prabash Nayak clinic",
    h1: "About Urekka Health Care, Cuttack",
    body: `<p>A super-speciality urology and men's health clinic in Mahanadi Vihar, Cuttack, led by Dr. Prabash Nayak.</p>`,
  },
  "/services": {
    title: "Kidney Stone & Prostate Treatment in Cuttack | Urekka Health Care",
    description:
      "Laser kidney stone surgery, HoLEP prostate treatment, ESWL, UTI, reconstructive urology, paediatric urology and men's health services in Cuttack, Odisha.",
    keywords:
      "kidney stone treatment Cuttack, prostate treatment Cuttack, laser stone surgery Odisha, ESWL Cuttack, HoLEP Odisha, top urologist services India",
    h1: "Urology Services in Cuttack — Kidney Stone, Prostate & Laser Treatment",
    body: `<p>Complete urology services: kidney stone treatment (ESWL, RIRS, URS, PCNL), Holmium laser prostate treatment, UTI and bladder care, reconstructive urology, paediatric urology, men's health and fertility, diagnostics.</p>`,
  },
  "/conditions": {
    title: "Urology Problems A–Z | Kidney Stone, Prostate & UTI Guide",
    description:
      "Learn about kidney stones, enlarged prostate, UTI, bladder problems and other urology conditions treated at Urekka Health Care, Cuttack.",
    keywords: "kidney stone symptoms, prostate problems, UTI treatment, urology problems guide Odisha",
    h1: "Urology Conditions We Treat",
    body: `<p>Kidney stones, enlarged prostate, urinary tract infection, bladder problems and men's health conditions — explained simply, treated at Urekka Health Care, Cuttack.</p>`,
  },
  "/tools": {
    title: "Urology Health Tools | Stone Risk & Hydration Guide",
    description: "Interactive urology health tools for anatomy, hydration and kidney stone risk awareness.",
    keywords: "kidney stone risk check, hydration calculator, urology health tools",
    h1: "Urology Health Tools",
    body: `<p>Interactive tools for kidney stone risk awareness, hydration and urinary anatomy.</p>`,
  },
  "/gallery": {
    title: "Urekka Health Care Photos | Clinic in Mahanadi Vihar, Cuttack",
    description:
      "Original photographs of Urekka Health Care building and Dr. Prabash Nayak in Mahanadi Vihar, Cuttack.",
    keywords: "Urekka Health Care photos, urology clinic Cuttack photos, Dr Prabash Nayak photo",
    h1: "Urekka Health Care Gallery",
    body: `<p>Original photographs of the clinic, consultation room, laser suite and Dr. Prabash Nayak.</p>`,
  },
  "/book": {
    title: "Book Urologist Appointment in Cuttack | Urekka Health Care",
    description:
      "Book an OPD appointment with Dr. Prabash Nayak at Urekka Health Care, Cuttack. Consultation fee ₹400, OPD Mon–Sun 10 AM–2 PM. Call or WhatsApp +91 73819 95599.",
    keywords: "book urologist appointment Cuttack, Dr Prabash Nayak appointment, Urekka Health Care booking",
    h1: "Book an Appointment with Dr. Prabash Nayak",
    body: `<p>Book your OPD slot on WhatsApp or call. Patients travelling from outside Cuttack should book before travelling.</p>`,
  },
};

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
function setAttr(html, regex, value) {
  return html.replace(regex, (m, pre, post) => `${pre}${esc(value)}${post}`);
}

function render(path, seo) {
  const canonical = path === "/" ? `${SITE}/` : `${SITE}${path}`;
  const image = seo.image ?? `${SITE}/images/urekka-exterior.jpg`;
  let html = template;
  html = html.replace(/<title>.*?<\/title>/s, `<title>${esc(seo.title)}</title>`);
  html = setAttr(html, /(<meta\s+name="description"\s+content=")[^"]*(")/s, seo.description);
  html = setAttr(html, /(<meta\s+name="keywords"\s+content=")[^"]*(")/s, seo.keywords);
  html = setAttr(html, /(<link rel="canonical" href=")[^"]*(")/, canonical);
  html = setAttr(html, /(<meta property="og:type" content=")[^"]*(")/, seo.ogType ?? "website");
  html = setAttr(html, /(<meta property="og:title" content=")[^"]*(")/, seo.title);
  html = setAttr(html, /(<meta\s+property="og:description"\s+content=")[^"]*(")/s, seo.description);
  html = setAttr(html, /(<meta property="og:url" content=")[^"]*(")/, canonical);
  html = setAttr(html, /(<meta property="og:image" content=")[^"]*(")/, image);
  if (seo.imageAlt) html = setAttr(html, /(<meta property="og:image:alt" content=")[^"]*(")/, seo.imageAlt);
  html = setAttr(html, /(<meta name="twitter:title" content=")[^"]*(")/, seo.title);
  html = setAttr(html, /(<meta\s+name="twitter:description"\s+content=")[^"]*(")/s, seo.description);
  html = setAttr(html, /(<meta name="twitter:image" content=")[^"]*(")/, image);
  // Doctor image preload only where it is the hero (home + Dr. Prabash Nayak page)
  if (!["/", "/dr-prabash-nayak"].includes(path)) {
    html = html.replace(/<link rel="preload" as="image"[^>]*>\s*/g, "");
  }
  // Breadcrumb JSON-LD (static, crawlable)
  if (path !== "/") {
    const name = path === "/dr-prabash-nayak" ? "Dr. Prabash Nayak" : path.slice(1).replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
    const bc = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name, item: canonical },
      ],
    };
    html = html.replace("</head>", `<script type="application/ld+json">${JSON.stringify(bc)}</script></head>`);
  }
  // Crawlable fallback content (React replaces #root children on load)
  const fallback = `<div style="max-width:760px;margin:0 auto;padding:32px 20px;font-family:system-ui,sans-serif;line-height:1.6;color:#123"><h1>${esc(seo.h1)}</h1>${seo.body}${contact}${nav}</div>`;
  html = html.replace('<div id="root"></div>', `<div id="root">${fallback}</div>`);
  return html;
}

for (const [path, seo] of Object.entries(routes)) {
  const html = render(path, seo);
  if (path === "/") {
    writeFileSync(join(dist, "index.html"), html);
  } else {
    const dir = join(dist, path.slice(1));
    mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, "index.html"), html);
  }
  console.log("prerendered", path);
}

// Proper 404 page (noindex), served by Vercel for unknown paths
let notFound = render("/", {
  title: "Page Not Found | Urekka Health Care",
  description: "This page does not exist. Visit Urekka Health Care, Cuttack — best urologist in Odisha, Dr. Prabash Nayak.",
  keywords: "Urekka Health Care",
  h1: "Page Not Found",
  body: `<p>The page you are looking for does not exist. <a href="/">Go to homepage</a> or <a href="/dr-prabash-nayak">meet Dr. Prabash Nayak</a>.</p>`,
});
notFound = notFound.replace(
  /<meta name="robots" content="[^"]*"/,
  '<meta name="robots" content="noindex, follow"',
);
writeFileSync(join(dist, "404.html"), notFound);
console.log("prerendered /404.html");
