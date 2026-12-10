export const clinic = {
  name: "Urekka Health Care",
  shortName: "Urekka",
  tagline: "Super Speciality Urology & Men's Health Clinic",
  area: "Mahanadi Vihar, Cuttack",
  addressLines: [
    "Urekka Health Care, Near Haramani Mandap",
    "Nadikula Sahi, Mahanadi Vihar, Sikharpur",
    "Cuttack, Odisha – 753004",
  ],
  phoneDisplay: "+91 73819 95599",
  phoneHref: "tel:+917381995599",
  whatsapp: "https://wa.me/917381995599",
  email: "prabashnayak@ymail.com",
  hoursShort: "Mon – Sun · 10:00 AM – 2:00 PM",
  hoursLong: [
    { day: "Monday – Sunday", time: "10:00 AM – 2:00 PM" },
    { day: "Sunday", time: "10:00 AM – 2:00 PM" },
  ],
  coords: { lat: 20.467459, lng: 85.9137124 },
  mapEmbed:
    "https://www.google.com/maps?q=Urologist%20Surgeon%20%26%20Andrologist%20Dr.%20Prabash%20Nayak%2C%20Mahanadi%20Vihar%2C%20Cuttack&hl=en&z=17&output=embed",
  mapLink:
    "https://www.google.com/maps/place/Urologist+Surgeon+%26+Andrologist+_Dr.+Prabash+Nayak/@20.4674571,85.9137439,50m/data=!3m1!1e3!4m6!3m5!1s0x3a1973317c5ef20d:0xa9a148713a1a70cf!8m2!3d20.467459!4d85.9137124!16s%2Fg%2F11c7sy7gch?entry=ttu&g_ep=EgoyMDI2MTIwMi4wIKXMDSoASAFQAw%3D%3D",
};

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "About Clinic", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Dr. Prabash Nayak", to: "/dr-prabash-nayak" },
  { label: "Problems A–Z", to: "/conditions" },
  { label: "Health Tools", to: "/tools" },
  { label: "Clinic Photos", to: "/gallery" },
  { label: "Book & Contact", to: "/book" },
];

export const stats = [
  { value: "24+", label: "Years in practice", sub: "Practising since 2002" },
  { value: "1,00,000+", label: "Patients tested & treated", sub: "Consultations, diagnostics & procedures" },
  { value: "82+", label: "Procedures offered", sub: "Stone, prostate & reconstructive" },
  { value: "4.9★", label: "Google rating", sub: "401 Google reviews" },
];

export type IconName =
  | "stone"
  | "laser"
  | "prostate"
  | "reconstruct"
  | "child"
  | "fertility"
  | "uti"
  | "bladder"
  | "lab";

export const services: {
  icon: IconName;
  title: string;
  body: string;
  tags: string[];
  featured?: boolean;
}[] = [
  {
    icon: "stone",
    title: "Kidney & Urinary Stone Treatment",
    body: "Complete stone care from diagnosis to clearance — RIRS, URS and PCNL for stones of every size, with a focus on painless, same-week treatment.",
    tags: ["RIRS", "URS", "PCNL", "Micro-PCNL"],
    featured: true,
  },
  {
    icon: "laser",
    title: "Lithotripsy (ESWL)",
    body: "Non-invasive extracorporeal shock wave treatment that breaks stones into fine fragments — no cuts, no admission, back to work the same day.",
    tags: ["Non-invasive", "Day care"],
    featured: true,
  },
  {
    icon: "prostate",
    title: "Holmium Laser Prostatectomy",
    body: "HoLEP and laser enucleation for enlarged prostate — minimal bleeding, shorter catheter time and faster recovery than open surgery.",
    tags: ["HoLEP", "TURP", "BPH"],
    featured: true,
  },
  {
    icon: "uti",
    title: "Urinary Tract Infection (UTI)",
    body: "Culture-guided antibiotic therapy for recurrent and complicated UTIs, plus screening for the underlying cause in men and children.",
    tags: ["Culture & sensitivity", "Recurrent UTI"],
  },
  {
    icon: "reconstruct",
    title: "Reconstructive Urology",
    body: "Surgical correction of urethral stricture, pelvi-ureteric junction obstruction, hypospadias and other structural urinary tract conditions.",
    tags: ["Stricture", "PUJ obstruction"],
  },
  {
    icon: "child",
    title: "Paediatric Urology & Counselling",
    body: "Gentle evaluation and counselling for bed-wetting, undescended testis, phimosis and congenital kidney problems in children.",
    tags: ["Bed-wetting", "Phimosis"],
  },
  {
    icon: "fertility",
    title: "Male Fertility & Sexual Health",
    body: "Confidential evaluation of low sperm count, erectile dysfunction, premature ejaculation and hormonal causes of infertility.",
    tags: ["Semen analysis", "Andrology"],
  },
  {
    icon: "bladder",
    title: "Bladder & Kidney Care",
    body: "Management of overactive bladder, incontinence, blood in urine, hydronephrosis and chronic kidney disease follow-up.",
    tags: ["Urodynamics", "Cystoscopy"],
  },
  {
    icon: "lab",
    title: "Diagnostics & Health Packages",
    body: "In-clinic ultrasound, digital X-ray, urine & blood work plus preventive urology health packages for early detection.",
    tags: ["Ultrasound", "Health packages"],
  },
];

export const differentiators = [
  {
    title: "Super-speciality urology focus",
    body: "Not a general clinic — every chair, instrument and protocol here is built around the urinary tract and men's health.",
  },
  {
    title: "Laser & endoscopic technology",
    body: "Holmium laser, thin scopes and shock-wave lithotripsy mean smaller incisions, less pain and shorter hospital stays.",
  },
  {
    title: "Truly private consultations",
    body: "A dedicated one-to-one consultation room. Sensitive men's health issues are discussed with complete confidentiality.",
  },
  {
    title: "Clear, unhurried explanations",
    body: "Every scan, test report and treatment option is explained step by step in Odia, Hindi or English so your family can decide with confidence.",
  },
  {
    title: "Open seven days a week",
    body: "OPD runs Monday to Sunday, so you rarely need to take extra time off work to get a specialist opinion.",
  },
  {
    title: "Right here in Mahanadi Vihar",
    body: "Walking distance from Haramani Mandap and close to Katha Jori station — specialist care without a trip to Bhubaneswar.",
  },
];

export const facilities = [
  "Procedure room with Holmium laser & endoscopy stack",
  "Digital X-ray and high-resolution ultrasound",
  "In-house pathology and urine culture lab",
  "Day-care observation beds with attendant space",
  "Sterile single-use consumables, every time",
  "Digital records with WhatsApp follow-up",
];

export const process = [
  {
    step: "01",
    title: "Book a slot",
    body: "Call, WhatsApp or use the appointment form. We confirm your slot the same day.",
  },
  {
    step: "02",
    title: "Consult & examine",
    body: "A detailed history, physical examination and review of your previous reports.",
  },
  {
    step: "03",
    title: "Get tested, not guessed",
    body: "Ultrasound, urine or blood tests on the spot so the diagnosis is confirmed before treatment.",
  },
  {
    step: "04",
    title: "Treat & follow up",
    body: "A written plan, medicine or procedure, and a follow-up message to track your recovery.",
  },
];

export const testimonials = [
  {
    quote:
      "Excellent doctor, who listens to your problem and gives a genuine solution. An expert urosurgeon with high skill in urology problems.",
    name: "T Sundar S.",
    meta: "Google review · 5 stars",
    initials: "TS",
  },
  {
    quote:
      "This clinic offers quick service and highly attentive staff who prioritize patient needs. Highly recommend for anyone seeking quality healthcare.",
    name: "Sulipta Panda",
    meta: "Google review · Urekka Healthcare",
    initials: "SP",
  },
  {
    quote:
      "My experience was excellent. Dr. Nayak provided an accurate diagnosis, and the services were reasonably priced. Highly recommended.",
    name: "Janbi Jena",
    meta: "Google review · Urekka Healthcare",
    initials: "JJ",
  },
  {
    quote:
      "I have never seen such a good doctor in my life. Very humble and down to earth. The behaviour of all staff members is very impressive.",
    name: "Jitendra Nayak",
    meta: "Google review · Patient experience",
    initials: "JN",
  },
  {
    quote: "Very caring staff and doctor.",
    name: "Sasmita Behera",
    meta: "Google review · Urekka Healthcare",
    initials: "SB",
  },
  {
    quote:
      "I have been to this hospital for my father's surgery. Dr. Prabash sir is very good. Highly recommended.",
    name: "Bipin Dash",
    meta: "Google review · Surgery experience",
    initials: "BD",
  },
];

export const faqs = [
  {
    q: "What are the clinic's OPD timings?",
    a: "The OPD is open Monday through Sunday, from 10:00 AM to 2:00 PM. We recommend calling ahead on busy days so we can reserve a comfortable slot for you without a long wait.",
  },
  {
    q: "Do I need an appointment, or can I walk in?",
    a: "Walk-ins are welcome, but pre-booking is better — especially for procedures and follow-ups. Use the appointment form on this page or message us on WhatsApp and we will confirm your time slot.",
  },
  {
    q: "Which kidney stone treatments are available?",
    a: "We offer the full range: ESWL (shock wave lithotripsy) for smaller stones, RIRS and URS with fine scopes and laser for ureteric stones, and PCNL for large or staghorn stones. The method is chosen based on size, position and your overall health.",
  },
  {
    q: "Is prostate surgery painful? How long is recovery?",
    a: "Holmium laser prostatectomy (HoLEP) is done through the urinary passage with no external cut. Most patients have a catheter for a day or two and return to normal routine activity within a week. Bleeding is significantly less than with open surgery.",
  },
  {
    q: "Are men's health and fertility issues kept confidential?",
    a: "Absolutely. Consultations happen one-to-one in a closed room, records are stored digitally with restricted access, and we never discuss your case with anyone without your consent.",
  },
  {
    q: "Who is the best urologist in Odisha?",
    a: "Dr. Prabash Nayak (MBBS, MS General Surgery, DNB Urology, Gold Medalist) is one of Odisha's most trusted urologists, practising in Cuttack since 2002 at Urekka Health Care. Patients come to him from Cuttack, Bhubaneswar and all over Odisha, and he is rated 4.9 out of 5 in 401 Google reviews.",
  },
  {
    q: "What is the consultation fee?",
    a: "The consultation fee is ₹400. OPD is open Monday to Sunday, 10:00 AM to 2:00 PM. Treatment and procedure costs are explained clearly after diagnosis, before you decide.",
  },
  {
    q: "I am coming from outside Cuttack. How should I plan my visit?",
    a: "Book your slot first on WhatsApp (+91 73819 95599) and carry your previous reports, scans and prescriptions. Patients travel to us from Bhubaneswar, all over Odisha and other parts of India; booking ahead keeps your visit short and fixed.",
  },
  {
    q: "Which areas of Cuttack do patients travel from?",
    a: "Most of our patients come from Mahanadi Vihar, Sikharpur, Jobra, Chauliaganj, Buxi Bazaar, Manglabag and Badambadi — and we regularly see patients from Jajpur, Kendrapara and Bhubaneswar as well.",
  },
];

export const departments = [
  "Kidney & urinary stone",
  "Prostate / laser surgery",
  "UTI & bladder care",
  "Paediatric urology",
  "Men's health & fertility",
  "General consultation",
];

export const timeSlots = [
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
  "01:00 PM",
  "01:30 PM",
];
