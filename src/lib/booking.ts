// Mock clinic data + pure booking rules for the Lumina prototype (no backend).

export type TreatmentCategory = "consultations" | "glow-laser" | "injectables";

export interface Treatment {
  id: string;
  name: string;
  shortName: string;
  price: number;
  durationMins: number;
  downtime: "Zero Downtime" | "Minimal Downtime";
  category: TreatmentCategory;
  description: string;
  note?: string;
  image: string;
}

const unsplash = (id: string, w = 900) =>
  `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;

export const IMAGES = {
  doctor: unsplash("1614608682850-e0d6ed316d47", 1100),
  skin: unsplash("1601412436009-d964bd02edbc", 1400),
  clinic: unsplash("1629909613654-28e377c37b09", 1200),
};

export const TREATMENTS: Treatment[] = [
  {
    id: "visia-consult",
    name: "Comprehensive Skin Analysis & 3D VISIA Consultation",
    shortName: "VISIA Skin Analysis",
    price: 150,
    durationMins: 45,
    downtime: "Zero Downtime",
    category: "consultations",
    description:
      "Multi-spectral 3D imaging of pores, pigment, UV damage and vascularity, followed by a physician-written treatment plan.",
    note: "Fee credited toward any procedure",
    image: unsplash("1666214280557-f1b5022eb634"),
  },
  {
    id: "hydrafacial",
    name: "Glass-Skin Platinum HydraFacial & Medical LED Therapy",
    shortName: "Platinum HydraFacial + LED",
    price: 275,
    durationMins: 60,
    downtime: "Zero Downtime",
    category: "glow-laser",
    description:
      "Vortex cleansing, lymphatic drainage and peptide infusion, finished with 633nm/830nm medical LED for calm, even tone.",
    image: unsplash("1570172619644-dfd03ed5d881"),
  },
  {
    id: "picosure",
    name: "PicoSure Laser Toning (Melasma & Pigmentation)",
    shortName: "PicoSure Laser Toning",
    price: 450,
    durationMins: 45,
    downtime: "Zero Downtime",
    category: "glow-laser",
    description:
      "Picosecond pressure-wave energy fragments pigment with minimal heat — safe across Fitzpatrick types with a tailored protocol.",
    image: unsplash("1552693673-1bf958298935"),
  },
  {
    id: "micro-botox",
    name: "Precision Micro-Botox & Subtle Facial Contouring",
    shortName: "Micro-Botox Contouring",
    price: 550,
    durationMins: 45,
    downtime: "Minimal Downtime",
    category: "injectables",
    description:
      "Micro-dosed neuromodulator mapped to your facial anatomy to soften lines while preserving natural expression.",
    image: unsplash("1512290923902-8a9f81dc236c"),
  },
];

export const CATEGORY_TABS: { value: "all" | TreatmentCategory; label: string }[] = [
  { value: "all", label: "All Treatments" },
  { value: "consultations", label: "Consultations" },
  { value: "glow-laser", label: "Glow & Laser" },
  { value: "injectables", label: "Injectables" },
];

export const SKIN_CONCERNS = [
  "Melasma & pigmentation",
  "Fine lines & expression lines",
  "Acne & post-acne marks",
  "Texture & enlarged pores",
  "Redness & sensitivity",
  "Dullness & dehydration",
  "Not sure — I'd like an assessment",
];

export const CLINIC = {
  name: "Lumina Skin & Aesthetic Studio",
  address: "142 Mercer St, SoHo, NY",
  addressFull: "142 Mercer St, SoHo, New York, NY 10012",
  phone: "(212) 555-0142",
  email: "concierge@luminaskin.studio",
  referenceId: "#LUM-8492",
  timezone: "America/New_York",
};

export const formatUSD = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

export const getTreatment = (id: string | null | undefined) =>
  TREATMENTS.find((t) => t.id === id) ?? null;

// ---------- Schedule rules ----------

export type SlotPeriod = "Morning" | "Afternoon" | "Evening";
export interface Slot {
  time: string; // "HH:mm" 24h
  label: string; // "9:00 AM"
  period: SlotPeriod;
  booked: boolean;
}

const WEEKDAY_TIMES = ["09:00", "09:45", "10:30", "11:15", "12:30", "13:15", "14:00", "14:45", "15:30", "16:30", "17:15", "18:00"];
const SATURDAY_TIMES = ["09:00", "09:45", "10:30", "11:15", "12:30", "13:15", "14:00", "14:45"];

export const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

/** Clinic is closed Sundays; past days cannot be booked. */
export function isDateBookable(date: Date, now: Date = new Date()): boolean {
  if (date.getDay() === 0) return false;
  return startOfDay(date).getTime() >= startOfDay(now).getTime();
}

function periodOf(time: string): SlotPeriod {
  const h = Number(time.slice(0, 2));
  if (h < 12) return "Morning";
  if (h < 16) return "Afternoon";
  return "Evening";
}

function parseTime(time: string): [number, number] {
  const [h = 0, m = 0] = time.split(":").map(Number);
  return [h, m];
}

export function formatTimeLabel(time: string): string {
  const [h, m] = parseTime(time);
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
}

// Deterministic pseudo-random "booked" state so every visitor sees the same matrix.
function seeded(key: string): number {
  let h = 2166136261;
  for (let i = 0; i < key.length; i++) {
    h ^= key.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 1000) / 1000;
}

const dateKey = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export function getSlotsForDate(date: Date, now: Date = new Date()): Slot[] {
  if (!isDateBookable(date, now)) return [];
  const times = date.getDay() === 6 ? SATURDAY_TIMES : WEEKDAY_TIMES;
  const isToday = startOfDay(date).getTime() === startOfDay(now).getTime();
  const key = dateKey(date);
  return times.map((time) => {
    const [h, m] = parseTime(time);
    const slotDate = new Date(date.getFullYear(), date.getMonth(), date.getDate(), h, m);
    const passed = isToday && slotDate.getTime() <= now.getTime() + 60 * 60 * 1000;
    return {
      time,
      label: formatTimeLabel(time),
      period: periodOf(time),
      booked: passed || seeded(`${key}T${time}`) < 0.38,
    };
  });
}

export function findNextAvailable(now: Date = new Date()): { date: Date; slot: Slot } | null {
  for (let i = 0; i < 60; i++) {
    const d = startOfDay(new Date(now.getFullYear(), now.getMonth(), now.getDate() + i));
    const slot = getSlotsForDate(d, now).find((s) => !s.booked);
    if (slot) return { date: d, slot };
  }
  return null;
}

// ---------- Calendar invite (.ics) ----------

const pad = (n: number) => String(n).padStart(2, "0");
const icsLocal = (d: Date) =>
  `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
const icsEscape = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");

export function buildIcs(opts: { treatment: Treatment; date: Date; time: string; patientName: string }): string {
  const [h, m] = parseTime(opts.time);
  const start = new Date(opts.date.getFullYear(), opts.date.getMonth(), opts.date.getDate(), h, m);
  const end = new Date(start.getTime() + opts.treatment.durationMins * 60 * 1000);
  const stamp = new Date();
  const utcStamp = `${stamp.getUTCFullYear()}${pad(stamp.getUTCMonth() + 1)}${pad(stamp.getUTCDate())}T${pad(stamp.getUTCHours())}${pad(stamp.getUTCMinutes())}00Z`;
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Lumina Skin & Aesthetic Studio//Booking//EN",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:LUM-8492-${icsLocal(start)}@luminaskin.studio`,
    `DTSTAMP:${utcStamp}`,
    `DTSTART;TZID=${CLINIC.timezone}:${icsLocal(start)}`,
    `DTEND;TZID=${CLINIC.timezone}:${icsLocal(end)}`,
    `SUMMARY:${icsEscape(`${opts.treatment.shortName} — Lumina (Dr. Kavya Nair)`)}`,
    `LOCATION:${icsEscape(CLINIC.addressFull)}`,
    `DESCRIPTION:${icsEscape(
      `Reference ${CLINIC.referenceId}\nPatient: ${opts.patientName}\nTreatment: ${opts.treatment.name}\nDuration: ${opts.treatment.durationMins} mins\nFee: ${formatUSD(opts.treatment.price)} (no advance payment)\nFree rescheduling up to 24 hrs before.`,
    )}`,
    "BEGIN:VALARM",
    "TRIGGER:-PT2H",
    "ACTION:DISPLAY",
    "DESCRIPTION:Lumina appointment in 2 hours",
    "END:VALARM",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");
}

// ---------- Patient form ----------

export interface PatientForm {
  fullName: string;
  email: string;
  phone: string;
  concern: string;
}

export function validatePatient(f: PatientForm): Partial<Record<keyof PatientForm, string>> {
  const errors: Partial<Record<keyof PatientForm, string>> = {};
  if (f.fullName.trim().length < 2) errors.fullName = "Please enter your full name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) errors.email = "Enter a valid email address.";
  if (f.phone.replace(/\D/g, "").length < 10) errors.phone = "Enter a valid mobile number.";
  if (!f.concern) errors.concern = "Select your primary concern.";
  return errors;
}
