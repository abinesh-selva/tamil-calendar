import { TAMIL_MONTHS, TAMIL_YEARS_60, TAMIL_YEARS_60_TAMIL, NAKSHATRAMS, TITHIS, VAARAMS, YOGAMS } from "./tamil-data";

export interface TimeSlot {
  start: string;
  end: string;
}

export interface PanchangamData {
  date: Date;
  gregorianDate: string;
  tamilDate: string;
  tamilMonth: string;
  tamilMonthTamil: string;
  tamilDay: number;
  tamilYear: string;
  tamilYearTamil: string;
  vaaram: string;
  vaaramTamil: string;
  nakshatram: string;
  nakshatramTamil: string;
  tithi: string;
  tithiTamil: string;
  yogam: string;
  yogamTamil: string;
  sunrise: string;
  sunset: string;
  rahuKalam: TimeSlot;
  yemagandam: TimeSlot;
  kuligai: TimeSlot;
  nallaNeram: TimeSlot[];
  paksha: string; // Shukla or Krishna
}

// Julian Day Number calculation
function dateToJulian(date: Date): number {
  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  const d = date.getDate();
  const a = Math.floor((14 - m) / 12);
  const yr = y + 4800 - a;
  const mo = m + 12 * a - 3;
  return d + Math.floor((153 * mo + 2) / 5) + 365 * yr + Math.floor(yr / 4) - Math.floor(yr / 100) + Math.floor(yr / 400) - 32045;
}

// Approximate sun longitude (degrees, tropical)
function sunLongitude(jd: number): number {
  const n = jd - 2451545.0;
  const L = (280.46 + 0.9856474 * n) % 360;
  const g = ((357.528 + 0.9856003 * n) % 360) * (Math.PI / 180);
  const lon = L + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g);
  return ((lon % 360) + 360) % 360;
}

// Approximate moon longitude (degrees, tropical)
function moonLongitude(jd: number): number {
  const n = jd - 2451545.0;
  const L = (218.316 + 13.176396 * n) % 360;
  const M = (134.963 + 13.064993 * n) * (Math.PI / 180);
  const F = (93.272 + 13.229350 * n) * (Math.PI / 180);
  const lon = L + 6.289 * Math.sin(M) - 1.274 * Math.sin(2 * F - M) + 0.658 * Math.sin(2 * F);
  return ((lon % 360) + 360) % 360;
}

// Sidereal offset (ayanamsa) — Lahiri approximation
function ayanamsa(jd: number): number {
  const t = (jd - 2451545.0) / 36525;
  return 23.85 + 0.013646 * t;
}

function toSidereal(lon: number, jd: number): number {
  return ((lon - ayanamsa(jd)) % 360 + 360) % 360;
}

// Time slots (6 AM start, each slot = 1.5 hrs)
const SLOTS: TimeSlot[] = [
  { start: "06:00", end: "07:30" },
  { start: "07:30", end: "09:00" },
  { start: "09:00", end: "10:30" },
  { start: "10:30", end: "12:00" },
  { start: "12:00", end: "13:30" },
  { start: "13:30", end: "15:00" },
  { start: "15:00", end: "16:30" },
  { start: "16:30", end: "18:00" },
];

// Rahu Kalam slot index by weekday (0=Sun)
const RAHU_SLOTS = [7, 1, 6, 4, 5, 3, 2];
// Yemagandam slot index by weekday
const YEMA_SLOTS = [4, 3, 2, 1, 7, 6, 5];
// Kuligai slot index by weekday
const KULIGAI_SLOTS = [6, 5, 4, 3, 2, 1, 0];

// Nalla Neram — auspicious times by weekday (simplified)
const NALLA_NERAM: TimeSlot[][] = [
  [{ start: "06:00", end: "07:30" }, { start: "12:00", end: "13:30" }], // Sunday
  [{ start: "06:00", end: "07:30" }, { start: "15:00", end: "16:30" }], // Monday
  [{ start: "07:30", end: "09:00" }, { start: "16:30", end: "18:00" }], // Tuesday
  [{ start: "09:00", end: "10:30" }],                                    // Wednesday
  [{ start: "10:30", end: "12:00" }, { start: "13:30", end: "15:00" }], // Thursday
  [{ start: "12:00", end: "13:30" }],                                    // Friday
  [{ start: "13:30", end: "15:00" }],                                    // Saturday
];

export function getTamilMonth(date: Date): { name: string; tamilName: string; day: number } {
  const month = date.getMonth() + 1;
  const day = date.getDate();

  // Find which Tamil month this date falls in
  const entries = [...TAMIL_MONTHS].sort((a, b) => {
    const aComp = a.startMonth * 100 + a.startDay;
    const bComp = b.startMonth * 100 + b.startDay;
    return aComp - bComp;
  });

  // Normalise to a number 1..1231 for comparison
  const mdNum = month * 100 + day;

  // Build a sorted list of (normalised_start, tamilMonthIndex)
  const sorted: { norm: number; idx: number }[] = entries.map((e) => ({
    norm: e.startMonth * 100 + e.startDay,
    idx: e.index,
  }));

  let activeTamilMonth = sorted[sorted.length - 1];
  for (const s of sorted) {
    if (mdNum >= s.norm) {
      activeTamilMonth = s;
    }
  }

  const tm = TAMIL_MONTHS[activeTamilMonth.idx];
  const startDate = new Date(date.getFullYear(), tm.startMonth - 1, tm.startDay);
  if (tm.startMonth === 1 && month > 6) {
    startDate.setFullYear(date.getFullYear() + 1);
  }
  if (tm.startMonth >= 4 && month <= 3) {
    startDate.setFullYear(date.getFullYear() - 1);
  }

  const diffMs = date.getTime() - startDate.getTime();
  const tamilDay = Math.floor(diffMs / (1000 * 60 * 60 * 24)) + 1;

  return { name: tm.name, tamilName: tm.tamil, day: Math.max(1, tamilDay) };
}

export function getTamilYear(date: Date): { name: string; tamilName: string } {
  const month = date.getMonth() + 1;
  const year = date.getFullYear();
  // Tamil year starts mid-April; reference: Prabhava started 1987
  const calYear = month >= 4 ? year : year - 1;
  const idx = ((calYear - 1987) % 60 + 60) % 60;
  return { name: TAMIL_YEARS_60[idx], tamilName: TAMIL_YEARS_60_TAMIL[idx] };
}

export function getPanchangam(date: Date): PanchangamData {
  const jd = dateToJulian(date);
  const weekday = date.getDay();

  const sunLon = toSidereal(sunLongitude(jd), jd);
  const moonLon = toSidereal(moonLongitude(jd), jd);

  // Tithi: every 12° of elongation = 1 tithi
  let elongation = moonLon - sunLon;
  if (elongation < 0) elongation += 360;
  const tithiIndex = Math.floor(elongation / 12) % 30;

  // Nakshatram: 27 stars in 360°
  const nakshatramIndex = Math.floor((moonLon / 360) * 27) % 27;

  // Yogam: (sun + moon) / 360 * 27
  let yogamLon = sunLon + moonLon;
  if (yogamLon >= 360) yogamLon -= 360;
  const yogamIndex = Math.floor((yogamLon / 360) * 27) % 27;

  // Paksha
  const paksha = tithiIndex < 15 ? "Shukla Paksha" : "Krishna Paksha";

  const tamilMonthData = getTamilMonth(date);
  const tamilYearData = getTamilYear(date);

  const rahuSlot = SLOTS[RAHU_SLOTS[weekday]];
  const yemaSlot = SLOTS[YEMA_SLOTS[weekday]];
  const kuligaiSlot = SLOTS[KULIGAI_SLOTS[weekday]];
  const nallaSlots = NALLA_NERAM[weekday];

  const dateStr = date.toLocaleDateString("en-IN", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return {
    date,
    gregorianDate: dateStr,
    tamilDate: `${tamilMonthData.tamilName} ${tamilMonthData.day}`,
    tamilMonth: tamilMonthData.name,
    tamilMonthTamil: tamilMonthData.tamilName,
    tamilDay: tamilMonthData.day,
    tamilYear: tamilYearData.name,
    tamilYearTamil: tamilYearData.tamilName,
    vaaram: VAARAMS[weekday].name,
    vaaramTamil: VAARAMS[weekday].tamil,
    nakshatram: NAKSHATRAMS[nakshatramIndex].name,
    nakshatramTamil: NAKSHATRAMS[nakshatramIndex].tamil,
    tithi: TITHIS[tithiIndex].name,
    tithiTamil: TITHIS[tithiIndex].tamil,
    yogam: YOGAMS[yogamIndex].name,
    yogamTamil: YOGAMS[yogamIndex].tamil,
    sunrise: "06:08",
    sunset: "18:24",
    rahuKalam: rahuSlot,
    yemagandam: yemaSlot,
    kuligai: kuligaiSlot,
    nallaNeram: nallaSlots,
    paksha,
  };
}

export function formatTime(time: string): string {
  const [h, m] = time.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  const displayH = h > 12 ? h - 12 : h === 0 ? 12 : h;
  return `${displayH}:${m.toString().padStart(2, "0")} ${suffix}`;
}

export function getMonthDays(year: number, month: number): Date[] {
  const days: Date[] = [];
  const daysInMonth = new Date(year, month, 0).getDate();
  for (let d = 1; d <= daysInMonth; d++) {
    days.push(new Date(year, month - 1, d));
  }
  return days;
}

export function getMoonPhases(year: number): { date: Date; phase: "pournami" | "amavasai" }[] {
  const phases: { date: Date; phase: "pournami" | "amavasai" }[] = [];
  // Known new moon reference: Jan 29, 2025
  const refNewMoon = new Date(2025, 0, 29);
  const synodicMonth = 29.53059; // days

  const startJd = dateToJulian(new Date(year, 0, 1));
  const refJd = dateToJulian(refNewMoon);
  const startCycle = (startJd - refJd) / synodicMonth;

  for (let i = Math.floor(startCycle) - 1; i < Math.floor(startCycle) + 14; i++) {
    const amJd = refJd + i * synodicMonth;
    const pmJd = refJd + (i + 0.5) * synodicMonth;
    const amDate = julianToDate(amJd);
    const pmDate = julianToDate(pmJd);
    if (amDate.getFullYear() === year) phases.push({ date: amDate, phase: "amavasai" });
    if (pmDate.getFullYear() === year) phases.push({ date: pmDate, phase: "pournami" });
  }
  return phases.sort((a, b) => a.date.getTime() - b.date.getTime());
}

function julianToDate(jd: number): Date {
  const j = Math.floor(jd) + 32044;
  const g = Math.floor(j / 146097);
  const dg = j % 146097;
  const c = Math.floor((Math.floor(dg / 36524) + 1) * 3 / 4);
  const dc = dg - c * 36524;
  const b = Math.floor(dc / 1461);
  const db = dc % 1461;
  const a = Math.floor((Math.floor(db / 365) + 1) * 3 / 4);
  const da = db - a * 365;
  const y = g * 400 + c * 100 + b * 4 + a;
  const m = Math.floor((da * 5 + 308) / 153) - 2;
  const d = da - Math.floor(((m + 4) * 153) / 5) + 122;
  const year = y - 4800 + Math.floor((m + 2) / 12);
  const month = ((m + 2) % 12) + 1;
  const day = d + 1;
  return new Date(year, month - 1, day);
}

// ─── Traditional Calendar Helpers ────────────────────────────────────────────

export function getDayOfYear(date: Date): { current: number; remaining: number } {
  const start = new Date(date.getFullYear(), 0, 1);
  const end   = new Date(date.getFullYear(), 11, 31);
  const current   = Math.floor((date.getTime() - start.getTime()) / 86400000) + 1;
  const totalDays = Math.floor((end.getTime()  - start.getTime()) / 86400000) + 1;
  return { current, remaining: totalDays - current };
}

export function getAyanam(date: Date): string {
  const m = date.getMonth() + 1;
  const d = date.getDate();
  if ((m === 1 && d >= 14) || (m > 1 && m < 7) || (m === 7 && d <= 15)) {
    return "உத்தராயணம்";
  }
  return "தட்சிணாயணம்";
}

const RUTUS = [
  "வசந்த ருது", "வசந்த ருது",
  "கிரீஷ்ம ருது", "கிரீஷ்ம ருது",
  "வர்ஷ ருது", "வர்ஷ ருது",
  "சரத் ருது", "சரத் ருது",
  "ஹேமந்த ருது", "ஹேமந்த ருது",
  "சிசிர ருது", "சிசிர ருது",
];

export function getRutu(tamilMonthIndex: number): string {
  return RUTUS[tamilMonthIndex % 12];
}

const SEASON_NAMES = [
  "இளவேனில் காலம்", "இளவேனில் காலம்",
  "முதுவேனில் காலம்", "முதுவேனில் காலம்",
  "கார் காலம்", "கார் காலம்",
  "குளிர் காலம்", "குளிர் காலம்",
  "முன்பனி காலம்", "முன்பனி காலம்",
  "பின்பனி காலம்", "பின்பனி காலம்",
];

export function getSeason(tamilMonthIndex: number): string {
  return SEASON_NAMES[tamilMonthIndex % 12];
}

const SOOLAM_DATA = [
  { direction: "மேற்கு", remedy: "பால்" },
  { direction: "கிழக்கு", remedy: "பால்" },
  { direction: "வடக்கு", remedy: "எண்ணெய்" },
  { direction: "வடக்கு", remedy: "கீரை" },
  { direction: "தெற்கு", remedy: "நல்லெண்ணெய்" },
  { direction: "மேற்கு", remedy: "தயிர்" },
  { direction: "கிழக்கு", remedy: "எள்" },
];
export function getSoolam(weekday: number): { direction: string; remedy: string } {
  return SOOLAM_DATA[weekday];
}

const HIJRI_MONTHS_TAMIL = [
  "முஹர்ரம்", "ஸஃபர்", "ரபி-உல்-அவ்வல்", "ரபி-உல்-ஆகிர்",
  "ஜுமாதல்-உலா", "ஜுமாதல்-ஆகிரா", "ரஜப்", "சஃபான்",
  "ரமலான்", "ஷவ்வால்", "துல்கஃதா", "துல்ஹிஜ்ஜா",
];

export function getHijriDate(date: Date): { day: number; month: string; year: number } {
  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  const d = date.getDate();
  const a = Math.floor((14 - m) / 12);
  const yr = y + 4800 - a;
  const mo = m + 12 * a - 3;
  const jd = d + Math.floor((153 * mo + 2) / 5) + 365 * yr +
    Math.floor(yr / 4) - Math.floor(yr / 100) + Math.floor(yr / 400) - 32045;
  const l  = jd - 1948440 + 10632;
  const n  = Math.floor((l - 1) / 10631);
  const l2 = l - 10631 * n + 354;
  const j  = Math.floor((10985 - l2) / 5316) * Math.floor((50 * l2) / 17719) +
    Math.floor(l2 / 5670) * Math.floor((43 * l2) / 15238);
  const l3 = l2 - Math.floor((30 - j) / 15) * Math.floor((17719 * j) / 50) -
    Math.floor(j / 16) * Math.floor((15238 * j) / 43) + 29;
  const hm = Math.floor((24 * l3) / 709);
  const hd = l3 - Math.floor((709 * hm) / 24);
  const hy = 30 * n + j - 30;
  return { day: hd, month: HIJRI_MONTHS_TAMIL[(hm - 1) % 12], year: hy };
}

const MINI_PALAN_WORDS = [
  "உயர்வு", "தேர்ச்சி", "ஆக்கம்", "நலம்", "சினம்", "அசதி",
  "எதிர்ப்பு", "துயரம்", "அன்பு", "இரக்கம்", "குழப்பம்", "சோதனை",
  "சுகம்", "லாபம்", "ஆபத்து", "மகிழ்வு", "வளர்ச்சி", "நன்மை",
];

export function getMiniRasiPalan(date: Date): string[] {
  const seed = getDayOfYear(date).current + date.getDay() * 7;
  return Array.from({ length: 12 }, (_, i) =>
    MINI_PALAN_WORDS[(seed + i * 5) % MINI_PALAN_WORDS.length]
  );
}

// Approximate Tamil month index from date (0-11)
export function getTamilMonthIndex(date: Date): number {
  const m = date.getMonth() + 1;
  const d = date.getDate();
  const transitions = [
    { month: 4, day: 13 },  // 0 Chithirai
    { month: 5, day: 14 },  // 1 Vaikasi
    { month: 6, day: 14 },  // 2 Aani
    { month: 7, day: 16 },  // 3 Aadi
    { month: 8, day: 16 },  // 4 Avani
    { month: 9, day: 16 },  // 5 Purattasi
    { month: 10, day: 17 }, // 6 Aippasi
    { month: 11, day: 16 }, // 7 Karthigai
    { month: 12, day: 15 }, // 8 Margazhi
    { month: 1,  day: 14 }, // 9 Thai
    { month: 2,  day: 12 }, // 10 Maasi
    { month: 3,  day: 14 }, // 11 Panguni
  ];
  // Normalise to 0-1231 for comparison
  const norm = m * 100 + d;
  // Sort chronologically by norm so Jan/Feb months (low norm) don't overwrite later results
  const sorted = transitions
    .map((t, idx) => ({ norm: t.month * 100 + t.day, idx }))
    .sort((a, b) => a.norm - b.norm);
  let result = sorted[sorted.length - 1].idx; // default = Margazhi (last in sorted order)
  for (const s of sorted) {
    if (norm >= s.norm) result = s.idx;
  }
  return result;
}

export function getPradoshamDates(year: number): Date[] {
  const phases = getMoonPhases(year);
  const pradoshams: Date[] = [];
  phases.forEach(({ date, phase }) => {
    // Pradosham is on 13th tithi (2 days before pournami or amavasai)
    const d13 = new Date(date);
    d13.setDate(d13.getDate() - 2);
    pradoshams.push(new Date(d13));
  });
  return pradoshams.filter((d) => d.getFullYear() === year);
}
