/**
 * All page copy lives here.
 *
 * SOURCE RULE: every fact below comes from the two briefing documents
 * ("Profile and ECMO Explained" and "Site structure"). Nothing is invented.
 * Values set to `null` are details the documents do not provide — they render
 * as a visible "to be confirmed" marker until the team fills them in.
 *
 * NMC compliance: no superlatives ("best", "top"), no testimonials,
 * no guaranteed outcomes.
 */

export const site = {
  name: "Dr. Sandeep Dewan",
  title: "Senior Director & Head of Department, Critical Care",
  hospital: "Fortis Memorial Research Institute (FMRI), Gurugram",
  hospitalShort: "FMRI, Gurugram",
  programmeRole: "Chairman, ECMO Program, Fortis Healthcare (Delhi NCR)",
  address: "Fortis Memorial Research Institute, Sector 44, Gurugram, Haryana",

  // ——— To be supplied by Dr. Dewan's team before launch ———
  referralPhone: null as string | null, // 24/7 ECMO retrieval line
  whatsapp: null as string | null, // only if the team reviews records remotely
  opdPhone: null as string | null, // appointment desk
  emergencyDesk: null as string | null, // FMRI emergency
  registrationNo: null as string | null, // NMC / State Medical Council number
  opdTimings: null as string | null,
  consultationFee: null as string | null, // show with an "as of [date]" note
  lastReviewed: null as string | null, // "Last medically reviewed" date
  portrait: "/images/dr-sandeep-dewan.jpg" as string | null, // source: fortishealthcare.com doctor profile — confirm usage rights
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "ECMO", href: "#ecmo" },
  { label: "For Doctors", href: "#referring" },
  { label: "Research & Teaching", href: "#research" },
  { label: "Families", href: "#families" },
  { label: "Contact", href: "#contact" },
];

export const trustFacts = [
  { value: "24 years", label: "In anaesthesia and critical care" },
  { value: "Head of Critical Care", label: "Fortis Memorial Research Institute" },
  { value: "Chairman, ECMO Program", label: "Fortis Healthcare, Delhi NCR" },
  { value: "24/7 ECMO retrieval", label: "By road or air" },
];

export const capabilities = [
  {
    title: "Severe lung failure & VV-ECMO",
    body: "Support for severe pneumonia, ARDS, flu or COVID lung failure, smoke-inhalation injury and infection-related lung damage, including TB.",
  },
  {
    title: "Heart failure & VA-ECMO",
    body: "Heart-and-lung support for cardiogenic shock, massive heart attack, myocarditis and heart failure after surgery.",
  },
  {
    title: "Multi-organ ICU care",
    body: "Round-the-clock intensive care for organ failure, sepsis, ventilated patients, major trauma and recovery after major surgery.",
  },
  {
    title: "Inter-hospital ECMO retrieval",
    body: "A 24/7 team that starts ECMO at the referring hospital's bedside and brings the patient to FMRI on ECMO.",
  },
];

export const credentials = [
  { k: "Current role", v: "Senior Director & Head of Department (HOD), Critical Care, Fortis Memorial Research Institute (FMRI), Gurugram" },
  { k: "Programme role", v: "Chairman, ECMO Program, Fortis Healthcare (Delhi NCR)" },
  { k: "Specialty", v: "Critical Care Medicine and ECMO" },
  { k: "Degrees", v: "MBBS; DNB (Anaesthesiology); IDCC (Critical Care)" },
  { k: "Training", v: "Postgraduate in Anaesthesia, PGIMS Rohtak; Fellowship in Critical Care Medicine, Fortis Hospital, Vasant Kunj" },
  { k: "Earlier hospitals", v: "Sir Ganga Ram Hospital; Escorts Heart Institute" },
  { k: "Academic work", v: "National and international publications; organiser of FECCS (Fortis Escort Critical Care Series)" },
];

export const career = [
  { place: "PGIMS Rohtak", role: "Postgraduate training in Anaesthesia" },
  { place: "Fortis Hospital, Vasant Kunj", role: "Fellowship in Critical Care Medicine" },
  { place: "Sir Ganga Ram Hospital · Escorts Heart Institute", role: "Earlier clinical appointments" },
  { place: "Fortis Memorial Research Institute, Gurugram", role: "Senior Director & HOD, Critical Care · Chairman, ECMO Program (Delhi NCR)" },
];

export const nameParts = [
  { term: "Extracorporeal", meaning: "outside the body" },
  { term: "Membrane", meaning: "the thin artificial lung inside the machine" },
  { term: "Oxygenation", meaning: "adding oxygen to the blood" },
];

export const howItWorks = [
  { title: "Connecting", body: "Soft, wide tubes (cannulas) are placed in large blood vessels, usually in the neck or groin." },
  { title: "Blood goes out", body: "Dark, low-oxygen blood flows out of the body into the machine." },
  { title: "Artificial lung", body: "The oxygenator adds oxygen and removes carbon dioxide, just like a real lung." },
  { title: "Warming", body: "A heater keeps the blood at body temperature." },
  { title: "Blood comes back", body: "A pump sends the fresh, oxygen-rich blood back into the body." },
  { title: "Organs rest", body: "The tired heart and lungs get time to heal while doctors treat the cause." },
];

export const ecmoTypes = [
  {
    type: "VV-ECMO",
    full: "Veno-venous",
    supports: "Lungs only",
    route: "Out from a vein, back to a vein. The patient's own heart keeps pumping.",
    usedFor: "Severe pneumonia, ARDS, flu or COVID lung failure, smoke-inhalation injury, lung damage from infections such as TB",
  },
  {
    type: "VA-ECMO",
    full: "Veno-arterial",
    supports: "Heart and lungs",
    route: "Out from a vein, back to an artery, so the machine also pumps.",
    usedFor: "Cardiogenic shock, massive heart attack, myocarditis, heart failure after surgery",
  },
  {
    type: "ECPR",
    full: "ECMO-assisted CPR",
    supports: "Heart and lungs during cardiac arrest",
    route: "Started during resuscitation.",
    usedFor: "Selected cardiac-arrest patients who do not respond to normal CPR",
  },
];

export const situations = [
  "Severe pneumonia and ARDS",
  "Flu, COVID-19 or other infections that badly damage the lungs",
  "Lung injury from smoke or toxic fumes",
  "Massive heart attack or cardiogenic shock",
  "Myocarditis (inflammation of the heart muscle)",
  "Waiting for a heart or lung transplant (bridge to transplant)",
  "Support during or after high-risk heart or lung surgery",
  "Multi-organ failure",
];

export const risks = [
  "Bleeding, because blood thinners are used to stop clots in the machine",
  "Blood clots or stroke",
  "Infection where the tubes go in",
  "Poor blood flow to the legs",
  "Rarely, a machine problem, which trained staff are ready to handle at once",
];

/** Benchmark context, as given in the site-structure brief. Verify citations before launch. */
export const outcomes = [
  { value: "~54%", label: "Overall survival", source: "ELSO international registry" },
  { value: "~60%", label: "Adult pulmonary (VV-ECMO)", source: "ELSO international registry" },
  { value: "~49%", label: "Adult cardiac (VA-ECMO)", source: "ELSO international registry" },
  { value: "58.6%", label: "Survival, ARDS on VV-ECMO (n = 70)", source: "FMRI published cohort" },
];

export const referralChecklist = [
  "Current ventilator settings",
  "Arterial blood gases (ABG)",
  "Recent chest imaging",
  "Vasoactive support and lactate",
  "Primary diagnosis and timeline",
];

export const retrievalSteps = [
  { title: "Call early", body: "Contact the team before the patient becomes too unstable to move. Share the clinical details below." },
  { title: "Team travels to you", body: "The retrieval team comes to the hospital where the patient is and assesses at the bedside." },
  { title: "ECMO at the bedside", body: "If indicated, the team stabilises the patient and starts ECMO on site." },
  { title: "Transfer on ECMO", body: "The patient is brought to FMRI by road or air, on ECMO the whole way." },
];

export const centreNeeds = [
  { title: "Team", body: "Intensivists, cardiac surgeons, perfusionists, ECMO nurses, physiotherapists and blood-bank support, day and night." },
  { title: "Equipment", body: "ECMO machines, backup circuits, an advanced ICU and transport-ready systems." },
  { title: "Experience", body: "Results depend a lot on how many cases a centre handles and how well-trained its team is." },
];

export const recognition = [
  {
    date: "Aug 2026",
    title: "ECMOASIA 2026",
    body: "FMRI hosted the conference and presented its ECMO Retrieval Program, with three complex heart and lung recoveries led by Dr. Dewan's team.",
  },
  {
    date: "Jul 2025",
    title: "Excellence in Critical Care & Advanced ECMO Support",
    body: "Awarded at the ET Health Conclave 2025 for work in patient care, innovation and life support.",
  },
  {
    date: "Mar 2025",
    title: "Severe lung failure on ECMO",
    body: "ECMO support for severe lung failure, including a case caused by heavy smoke inhalation.",
  },
  {
    date: "2022",
    title: "ECMO in acute pancreatitis with multi-organ failure",
    body: "ECMO for a 44-year-old with acute pancreatitis and multiple organ failure, a situation in which very few patients worldwide have been successfully taken off ECMO.",
  },
  {
    date: "First reported",
    title: "ECMO in a tuberculosis patient",
    body: "Described as the first reported use of ECMO in a TB patient, one of two cases he has described as firsts in the field.",
  },
];

export const publications = [
  { kind: "Book chapter", title: "Chapter on transporting critically ill patients", where: "ICU Protocols, Vol. 2 — Springer", year: "2020" },
  { kind: "Journal", title: "Study of ARDS patients treated with VV-ECMO at FMRI (n = 70)", where: "Indian Journal of Critical Care Medicine (IJCCM)", year: null },
  { kind: "Textbook", title: "ISCCM Manual of RRT and ECMO in ICU", where: "Contributor", year: "2020" },
  { kind: "Textbook", title: "Critical Care Update 2020", where: "Contributor", year: "2020" },
  { kind: "Textbook", title: "Textbook of Critical Care", where: "Contributor", year: "2016" },
  { kind: "Media", title: "How ECMO helps when the heart and lungs fail", where: "Times of India — World Heart Day", year: null },
];

export const familyExpect = [
  { title: "The patient", body: "Usually kept sedated for comfort. Some lung patients stay awake and may even do light physiotherapy." },
  { title: "Round-the-clock care", body: "Intensivists, ECMO-trained nurses and perfusionists watch the patient and the machine 24 hours a day." },
  { title: "Daily checks", body: "Blood tests, scans and machine adjustments decide how much support is still needed." },
  { title: "Family updates", body: "The team explains progress and decisions regularly and supports the family." },
];

export const weaning = [
  "As the heart or lungs heal, the team slowly lowers the support.",
  "A \u201Ctrial off\u201D checks whether the organs can manage on their own.",
  "When the patient is ready, the tubes are removed.",
  "The patient stays in the ICU for a while, sometimes still on a ventilator, then moves to the ward.",
  "Physiotherapy, good nutrition and follow-up help rebuild strength. Full recovery can take weeks to months.",
];

export const faqs = [
  {
    q: "What is the difference between VV-ECMO and VA-ECMO?",
    a: "VV-ECMO supports the lungs only: blood leaves and returns through veins and the patient's own heart keeps pumping. VA-ECMO supports both the heart and the lungs: blood returns to an artery, so the machine also does the pumping.",
  },
  {
    q: "Does ECMO cure the illness?",
    a: "No. ECMO is not a cure, it is a bridge. It supports the body while the heart and lungs heal (bridge to recovery), or until a transplant or another treatment is possible (bridge to transplant).",
  },
  {
    q: "How long does a patient stay on ECMO?",
    a: "Most patients stay on ECMO for a few days to a few weeks, depending on how fast their organs heal. The team reviews this every day.",
  },
  {
    q: "What are the main risks?",
    a: "Bleeding (because blood thinners are used), clots or stroke, infection where the tubes go in, and poor blood flow to the legs. Machine problems are rare and trained staff are ready to handle them at once. This is why an experienced team matters.",
  },
  {
    q: "Can a patient in another hospital be moved for ECMO?",
    a: "Yes. The 24/7 retrieval team travels to the patient's hospital, starts ECMO at the bedside if needed, and brings the patient to FMRI by road or air on ECMO.",
  },
  {
    q: "How is ECMO paid for? Is insurance accepted?",
    a: "ECMO consumables are usually billed separately from standard hospital packages. Speak to the hospital's insurance desk early about cashless approval, so decisions about care are not delayed.",
  },
  {
    q: "Can we ask for a second opinion?",
    a: "Yes. Families and treating doctors can request a review. For an unstable patient, call the referral line rather than waiting for an appointment.",
  },
  {
    q: "What happens after the patient goes home?",
    a: "Rehabilitation, breathing and strength checks, and physiotherapy often continue for months after discharge, with follow-up visits.",
  },
];

export const qualifications = [
  { short: "MBBS", name: "Bachelor of Medicine, Bachelor of Surgery", where: "Primary medical degree", img: "/images/credentials/cert-mbbs.svg" },
  { short: "PG Anaesthesia", name: "Postgraduate training / Diploma in Anaesthesia", where: "PGIMS Rohtak", img: "/images/credentials/cert-anaesthesia.svg" },
  { short: "DNB", name: "Diplomate of National Board", where: "Anaesthesiology", img: "/images/credentials/cert-dnb.svg" },
  { short: "Fellowship", name: "Fellowship in Critical Care Medicine", where: "Fortis Hospital, Vasant Kunj", img: "/images/credentials/cert-fellowship.svg" },
  { short: "IDCCM", name: "Indian Diploma in Critical Care Medicine", where: "Also listed as IDCC", img: "/images/credentials/cert-idccm.svg" },
];

export const leadershipRole = {
  role: "Director, ECMO Programme",
  where: "Fortis Memorial Research Institute (FMRI), Gurugram",
  img: "/images/ecmo-circuit.webp",
};

export const memberships = [
  { role: "Life Member", name: "Indian Society of Critical Care Medicine", short: "ISCCM", logo: "/images/credentials/logo-isccm.svg" },
  { role: "Executive Member", name: "Delhi SCCM", short: "Delhi SCCM", logo: "/images/credentials/logo-dsccm.svg" },
  { role: "Member", name: "Indian Society of Anaesthesia", short: "ISA", logo: "/images/credentials/logo-isa.svg" },
  { role: "Member", name: "Society of Critical Care Medicine", short: "SCCM", logo: "/images/credentials/logo-sccm.svg" },
  { role: "Member", name: "ECMO Society of India", short: "ESI", logo: "/images/credentials/logo-esi.svg" },
];
