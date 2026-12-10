export type Urgency = "emergency" | "soon" | "routine";

export type ConditionCategory =
  | "Renal & Stones"
  | "Bladder & Urine"
  | "Prostate"
  | "Urethra & Reconstruction"
  | "Men's Health & Fertility"
  | "Children"
  | "Cancer & Screening"
  | "General & Other";

export type Condition = {
  name: string;
  cat: ConditionCategory;
  symptoms: string;
  care: string;
  urgency: Urgency;
  keywords: string;
};

const urgent = "emergency" as const;
const soon = "soon" as const;
const routine = "routine" as const;

export const conditions: Condition[] = [
  // ---------- Renal & Stones ----------
  { name: "Kidney stones (renal calculi)", cat: "Renal & Stones", symptoms: "Wave pain in side/back, nausea, blood in urine", care: "Ultrasound + urine test, then ESWL / RIRS / URS / PCNL", urgency: soon, keywords: "kidney stone pain back flank paiye" },
  { name: "Ureteric stones", cat: "Renal & Stones", symptoms: "Sudden colicky side pain radiating to groin", care: "Stone size scan, medical expulsion or laser URS", urgency: soon, keywords: "ureter stone groin paiye colicky" },
  { name: "Bladder stones", cat: "Renal & Stones", symptoms: "Sudden stop-start urine stream, pain", care: "Ultrasound, endoscopic stone removal (cystolithotripsy)", urgency: routine, keywords: "bladder stone stop stream" },
  { name: "Hydronephrosis (swollen kidney)", cat: "Renal & Stones", symptoms: "Flank heaviness, recurrent infections, sometimes no symptoms", care: "Ultrasound + renogram; treat the blockage cause", urgency: soon, keywords: "swollen kidney hydronephrosis blockage" },
  { name: "PUJ obstruction", cat: "Renal & Stones", symptoms: "Pain after drinking fluids, recurrent infections in child/adult", care: "Renogram; laparoscopic/pyeloplasty repair if significant", urgency: routine, keywords: "puj pyeloplasty junction obstruction" },
  { name: "Recurrent kidney infection (pyelonephritis)", cat: "Renal & Stones", symptoms: "Fever, loin pain, burning urine repeatedly", care: "Culture, antibiotics, ultrasound to rule out stones/reflux", urgency: soon, keywords: "pyelonephritis kidney infection fever loin" },
  { name: "Infected obstructed kidney (urosepsis)", cat: "Renal & Stones", symptoms: "High fever + shivering + severe flank pain + vomiting", care: "EMERGENCY: IV antibiotics + urgent drainage (stent/nephrostomy)", urgency: urgent, keywords: "urosepsis septic fever shivering emergency" },
  { name: "Chronic kidney disease (CKD)", cat: "Renal & Stones", symptoms: "Fatigue, swelling, poor appetite; often silent early", care: "Blood (creatinine, eGFR), urine ACR, BP, diabetes control, nephrology link", urgency: routine, keywords: "ckd chronic kidney failure creatinine" },
  { name: "Polycystic kidney disease", cat: "Renal & Stones", symptoms: "Flank ache, high BP, family history of kidney failure", care: "Ultrasound, BP and renal monitoring, genetic counselling", urgency: routine, keywords: "pckd pcos like kidney cysts" },
  { name: "Congenital single/horseshoe kidney", cat: "Renal & Stones", symptoms: "Usually none; found on scan by chance", care: "Ultrasound, periodic kidney function check, stone watch", urgency: routine, keywords: "horseshoe kidney single congenital" },
  { name: "Medullary sponge kidney", cat: "Renal & Stones", symptoms: "Recurrent stones and infections", care: "Metabolic stone work-up, fluids, citrate therapy", urgency: routine, keywords: "sponge kidney stones metabolic" },
  { name: "Recurrent stone former (metabolic)", cat: "Renal & Stones", symptoms: "Multiple stones over years", care: "24-hour urine + stone analysis; diet, hydration, citrate", urgency: routine, keywords: "recurrent stones metabolic citrate diet" },

  // ---------- Bladder & Urine ----------
  { name: "Urinary tract infection (UTI)", cat: "Bladder & Urine", symptoms: "Burning urination, frequency, urgency, cloudy urine", care: "Urine culture + targeted antibiotics", urgency: soon, keywords: "uti burning cloudy urine cystitis" },
  { name: "Recurrent UTI", cat: "Bladder & Urine", symptoms: "3+ infections a year, always coming back", care: "Culture each episode, ultrasound/flow scan, prophylaxis plan", urgency: routine, keywords: "recurrent uti repeated infection" },
  { name: "Overactive bladder", cat: "Bladder & Urine", symptoms: "Sudden strong urge, daytime frequency, night urination", care: "Bladder diary, bladder training, medicines (anticholinergic/beta-3)", urgency: routine, keywords: "overactive bladder urge frequency" },
  { name: "Urge incontinence", cat: "Bladder & Urine", symptoms: "Leakage with sudden urge, can't reach toilet in time", care: "Bladder training, medicines, sacral neuromodulation in severe cases", urgency: routine, keywords: "urge incontinence leakage" },
  { name: "Stress incontinence (women)", cat: "Bladder & Urine", symptoms: "Leakage on cough/sneeze/lifting, after delivery/menopause", care: "Pelvic floor physio, sling surgery, pessary", urgency: routine, keywords: "stress incontinence cough leak sling" },
  { name: "Urinary retention (can't pass urine)", cat: "Bladder & Urine", symptoms: "Distressing fullness, dribbling or complete inability", care: "EMERGENCY: catheter to relieve + find the cause", urgency: urgent, keywords: "retention can't pee blocked emergency" },
  { name: "Blood in urine (haematuria)", cat: "Bladder & Urine", symptoms: "Visible or microscopic blood, often painless", care: "Urine cytology, ultrasound/CT + cystoscopy to rule out cancer", urgency: soon, keywords: "blood hematuria haematuria blood in urine" },
  { name: "Painful bladder syndrome (interstitial cystitis)", cat: "Bladder & Urine", symptoms: "Chronic bladder pain + frequency, tests normal", care: "Cystoscopy + distension, diet change, bladder instillations", urgency: routine, keywords: "interstitial cystitis painful bladder" },
  { name: "Neurogenic bladder", cat: "Bladder & Urine", symptoms: "Poor sensation/emptying in diabetes or spine conditions", care: "Urodynamics, clean intermittent catheterisation, medicines", urgency: routine, keywords: "neurogenic bladder diabetes spine" },
  { name: "Bladder diverticulum", cat: "Bladder & Urine", symptoms: "Recurrent UTIs, residual urine, sometimes pain", care: "Ultrasound + cystoscopy; surgery if large/infected", urgency: routine, keywords: "bladder diverticulum pouch" },
  { name: "Nocturia (night-time urination)", cat: "Bladder & Urine", symptoms: "Waking to urinate 2+ times at night", care: "Voiding diary, fluid timing, rule out prostate/heart/diabetes causes", urgency: routine, keywords: "nocturia night waking urinate" },

  // ---------- Prostate ----------
  { name: "Benign enlarged prostate (BPH)", cat: "Prostate", symptoms: "Weak stream, hesitancy, incomplete emptying, night waking", care: "IPSS score, PSA, ultrasound; medicines then HoLEP/TURP", urgency: routine, keywords: "bph enlarged prostate weak stream" },
  { name: "Prostatitis (inflamed prostate)", cat: "Prostate", symptoms: "Pelvic/groin pain, burning, flu-like illness in acute form", care: "Antibiotics, alpha-blockers, anti-inflammatories, physio", urgency: soon, keywords: "prostatitis prostate pain burning" },
  { name: "Elevated PSA / prostate cancer screening", cat: "Prostate", symptoms: "Raised blood PSA, often with no symptoms", care: "PSA trend, DRE, MRI, MRI-targeted biopsy if needed", urgency: routine, keywords: "psa elevated screening prostate cancer" },
  { name: "Chronic pelvic pain syndrome", cat: "Prostate", symptoms: "Long-standing pelvic/perineal pain without infection", care: "Multimodal: medicines, stress, pelvic floor therapy, follow-up", urgency: routine, keywords: "chronic pelvic pain cpps" },
  { name: "Post-surgical prostate follow-up", cat: "Prostate", symptoms: "After TURP/HoLEP: mild burning, frequency settling over weeks", care: "Routine review, flow test, PSA monitoring, sexual health counselling", urgency: routine, keywords: "post turp holep follow up" },

  // ---------- Urethra & Reconstruction ----------
  { name: "Urethral stricture", cat: "Urethra & Reconstruction", symptoms: "Gradually weak stream, spraying, straining over years", care: "Uroflow + retrograde urethrogram; dilatation or urethroplasty", urgency: routine, keywords: "stricture urethral narrowed weak stream" },
  { name: "Hypospadias", cat: "Urethra & Reconstruction", symptoms: "Opening of urine passage on the underside of the penis", care: "Corrective surgery in childhood (after 6 months)", urgency: routine, keywords: "hypospadias opening underside" },
  { name: "Phimosis (tight foreskin)", cat: "Urethra & Reconstruction", symptoms: "Foreskin won't retract, ballooning, painful erections", care: "Steroid cream, stretching, or circumcision/preputioplasty", urgency: routine, keywords: "phimosis foreskin circumcision" },
  { name: "Urethral trauma/stricture after injury", cat: "Urethra & Reconstruction", symptoms: "Poor stream or inability to pass urine after pelvic injury/catheter", care: "Emergency drainage then delayed urethroplasty", urgency: soon, keywords: "urethral injury trauma stricture" },

  // ---------- Men's Health & Fertility ----------
  { name: "Erectile dysfunction (ED)", cat: "Men's Health & Fertility", symptoms: "Difficulty achieving/maintaining erection", care: "Hormones, sugar/BP work-up, PDE5 medicines, counselling", urgency: routine, keywords: "ed erection impotence" },
  { name: "Premature ejaculation", cat: "Men's Health & Fertility", symptoms: "Ejaculation sooner than wanted, distress", care: "Counselling, behavioural therapy, medicines", urgency: routine, keywords: "premature ejaculation pe" },
  { name: "Low sperm count (oligospermia)", cat: "Men's Health & Fertility", symptoms: "Trying to conceive 12+ months unsuccessfully", care: "Semen analysis ×2, hormones, scrotal scan, varicocele treatment", urgency: routine, keywords: "low sperm oligospermia fertility" },
  { name: "No sperm in semen (azoospermia)", cat: "Men's Health & Fertility", symptoms: "Infertility with empty semen analysis", care: "Hormone/genetic tests, TRUS, retrieval (TESA/PESA) if obstructive", urgency: routine, keywords: "azoospermia no sperm infertility" },
  { name: "Varicocele", cat: "Men's Health & Fertility", symptoms: "Bag of worms above testicle, dull ache, infertility", care: "Doppler scan; varicocelectomy if grade 2–3 with abnormal semen", urgency: routine, keywords: "varicocele veins testicle" },
  { name: "Hydrocele", cat: "Men's Health & Fertility", symptoms: "Smooth fluid swelling of one testicle, usually painless", care: "Ultrasound; observation or hydrocelectomy if large/symptomatic", urgency: routine, keywords: "hydrocele swelling fluid" },
  { name: "Epididymo-orchitis", cat: "Men's Health & Fertility", symptoms: "Sudden painful swollen testicle + fever/dysuria", care: "Antibiotics, rest, support; rule out torsion", urgency: soon, keywords: "epididymitis orchitis swollen painful testicle" },
  { name: "Testicular torsion", cat: "Men's Health & Fertility", symptoms: "Sudden severe one-sided testicular pain, nausea, high-riding testicle", care: "EMERGENCY: surgery within 6 hours to save the testicle", urgency: urgent, keywords: "torsion testicular emergency twisted" },
  { name: "Testicular lump", cat: "Men's Health & Fertility", symptoms: "Painless hard lump in the testicle", care: "Ultrasound + tumour markers; urgent specialist evaluation", urgency: soon, keywords: "testicle lump tumor cancer" },
  { name: "Peyronie's disease", cat: "Men's Health & Fertility", symptoms: "Curvature of erect penis, palpable plaque, pain on erection", care: "Ultrasound plaque, medicines, traction, surgery in stable severe cases", urgency: routine, keywords: "peyronie curvature plaque" },
  { name: "Low testosterone (hypogonadism)", cat: "Men's Health & Fertility", symptoms: "Low drive, fatigue, low muscle, mood change", care: "Morning testosterone + LH/FSH/prolactin; treat cause, replace if needed", urgency: routine, keywords: "low testosterone hypogonadism" },
  { name: "Vasectomy", cat: "Men's Health & Fertility", symptoms: "Permanent contraception after family complete", care: "Minor day-care procedure, semen check at 12 weeks", urgency: routine, keywords: "vasectomy permanent contraception" },
  { name: "Retrograde ejaculation", cat: "Men's Health & Fertility", symptoms: "Little/no semen after orgasm, urine turns cloudy", care: "Medicines; semen from urine for fertility; often after prostate surgery/diabetes", urgency: routine, keywords: "retrograde dry orgasm cloudy urine" },

  // ---------- Children ----------
  { name: "Undescended testis (cryptorchidism)", cat: "Children", symptoms: "One/both testicles not in the scrotum", care: "Exam + ultrasound/MRI; orchidopexy by age 1–2 years", urgency: soon, keywords: "undescended cryptorchidism child testis" },
  { name: "Bed-wetting (nocturnal enuresis)", cat: "Children", symptoms: "Wetting at night after age 5 years", care: "History + urine test; daytime correction, alarm, desmopressin", urgency: routine, keywords: "bedwetting enuresis night child" },
  { name: "Recurrent UTI in children", cat: "Children", symptoms: "Fever, poor feeding, vomiting in infants; burning in older children", care: "Culture + ultrasound; rule out reflux (VCUG) and treat", urgency: soon, keywords: "child uti recurrent fever" },
  { name: "Vesicoureteral reflux (VUR)", cat: "Children", symptoms: "Repeated kidney infections, sometimes detected antenatally", care: "Ultrasound + VCUG; antibiotics, surgery if high grade", urgency: soon, keywords: "vur reflux kidney infection child" },
  { name: "Hydrocele in children", cat: "Children", symptoms: "Painless scrotal swelling that changes size", care: "Observe till age 2; ligation of processus vaginalis if persistent", urgency: routine, keywords: "hydrocele children swelling" },
  { name: "Pediatric phimosis / ballooning", cat: "Children", symptoms: "Ballooning of foreskin with urination, recurrent balanitis", care: "Steroid cream + retraction advice; circumcision if problematic", urgency: routine, keywords: "phimosis children ballooning balanitis" },
  { name: "Inguinal hernia (child)", cat: "Children", symptoms: "Groin/scrotum lump appearing on crying or straining", care: "Surgical repair (herniorrhaphy) — earlier if reducible risk", urgency: soon, keywords: "hernia child inguinal groin lump" },
  { name: "Antenatal hydronephrosis follow-up", cat: "Children", symptoms: "Swollen kidney found on pregnancy scan", care: "Postnatally: ultrasound at 1–2 weeks, then renogram/VCUG if persistent", urgency: soon, keywords: "antenatal hydronephrosis pregnancy scan" },

  // ---------- Cancer & Screening ----------
  { name: "Prostate cancer", cat: "Cancer & Screening", symptoms: "Often silent; urinary symptoms or raised PSA", care: "PSA + MRI + MRI-guided biopsy; stage, treat (surgery/RT/hormones)", urgency: soon, keywords: "prostate cancer psa biopsy" },
  { name: "Bladder cancer", cat: "Cancer & Screening", symptoms: "Painless visible blood in urine — classic sign", care: "Cystoscopy + TURBT + biopsy; stage-wise treatment", urgency: soon, keywords: "bladder cancer blood urine turbt" },
  { name: "Kidney (renal) cancer", cat: "Cancer & Screening", symptoms: "Usually none; found on scan — pain/mass/blood in urine late", care: "CT, renal mass biopsy if needed, partial/radical nephrectomy", urgency: soon, keywords: "kidney cancer renal mass tumor" },
  { name: "Testicular cancer", cat: "Cancer & Screening", symptoms: "Painless hard lump or heaviness in a testicle", care: "Ultrasound + tumour markers (AFP, hCG, LDH); radical orchidectomy", urgency: soon, keywords: "testicular cancer lump markers" },
  { name: "Penile cancer", cat: "Cancer & Screening", symptoms: "Non-healing sore/wart/ulcer on the penis", care: "Biopsy; circumcision/laser/surgery by stage", urgency: soon, keywords: "penile cancer sore wart" },
  { name: "Cancer screening for men 40+", cat: "Cancer & Screening", symptoms: "Family history of prostate/kidney/bladder cancer", care: "PSA, urine routine, ultrasound; tailored follow-up plan", urgency: routine, keywords: "screening family history prostate cancer" },

  // ---------- General & Other ----------
  { name: "Haematuria work-up (unexplained)", cat: "General & Other", symptoms: "Blood found on test with no clear cause", care: "Repeat urine + cytology + ultrasound/CT + cystoscopy", urgency: soon, keywords: "hematuria workup unexplained blood" },
  { name: "Chronic loin pain", cat: "General & Other", symptoms: "Persistent dull side pain, normal routine tests", care: "History + imaging; rule out stones, PUJ, muscle/spine causes", urgency: routine, keywords: "loin flank chronic pain" },
  { name: "Adrenal (suprarenal) tumours", cat: "General & Other", symptoms: "Usually none; found incidentally on scan", care: "Hormonal work-up + CT; observation vs surgery (urologist/endocrine)", urgency: routine, keywords: "adrenal tumor incidentaloma" },
  { name: "Urethral caruncle", cat: "General & Other", symptoms: "Small red bump at urethral opening, spotting", care: "Examination; topical oestrogen, surgery if troublesome", urgency: routine, keywords: "caruncle urethral bump spotting" },
  { name: "Balanitis (foreskin inflammation)", cat: "General & Other", symptoms: "Redness, itch, discharge under the foreskin", care: "Hygiene advice, topical antifungal/antibiotic; check sugar", urgency: routine, keywords: "balanitis foreskin inflammation thrush" },
  { name: "Post-operative care: TURP / HoLEP / stone surgery", cat: "General & Other", symptoms: "Mild burning, frequency, pink urine — normal early on", care: "Routine review, flow/PSA if needed, drink plenty of fluids", urgency: routine, keywords: "post op turp holep recovery" },
  { name: "Catheter (Foley) insertion & care", cat: "General & Other", symptoms: "Need for catheter: retention, surgery, monitoring", care: "Sterile insertion, leg bag training, timely change/removal", urgency: routine, keywords: "foley catheter change care" },
  { name: "Second opinion for a urology report", cat: "General & Other", symptoms: "Confused by a scan/PSA/biopsy report", care: "Full review with the patient, written opinion + plan", urgency: routine, keywords: "second opinion report review" },
  { name: "Kidney donation evaluation (living donors)", cat: "General & Other", symptoms: "Healthy relative wishing to donate a kidney", care: "Team evaluation: blood, imaging, GFR, counselling, legal forms", urgency: routine, keywords: "kidney donation living donor" },
  { name: "Preventive urology check (men 35+)", cat: "General & Other", symptoms: "No symptoms — wants a baseline check", care: "Urine routine, PSA, ultrasound, BP, sugar; personalised advice", urgency: routine, keywords: "checkup baseline prevention men" },
];

export const conditionCategories: ("All" | ConditionCategory)[] = [
  "All",
  "Renal & Stones",
  "Bladder & Urine",
  "Prostate",
  "Urethra & Reconstruction",
  "Men's Health & Fertility",
  "Children",
  "Cancer & Screening",
  "General & Other",
];

export const urgencyStyle: Record<Urgency, { label: string; className: string; dot: string }> = {
  emergency: {
    label: "Emergency",
    className: "bg-rose-50 text-rose-700 ring-rose-200",
    dot: "bg-rose-500",
  },
  soon: {
    label: "See soon",
    className: "bg-amber-50 text-amber-800 ring-amber-200",
    dot: "bg-amber-500",
  },
  routine: {
    label: "Routine",
    className: "bg-brand-50 text-brand-700 ring-brand-200",
    dot: "bg-brand-500",
  },
};

export const totalConditions = conditions.length;
