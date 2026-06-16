import type { ReactNode } from "react";
import {
  PanchangamData,
  formatTime,
  getDayOfYear,
  getAyanam,
  getRutu,
  getSeason,
  getSoolam,
  getHijriDate,
  getMiniRasiPalan,
  getTamilMonthIndex,
} from "@/lib/panchangam";
import { RASIS } from "@/lib/tamil-data";
import { NAKSHATRAMS } from "@/lib/tamil-data";
import { Festival } from "@/lib/festivals";

interface Props {
  data: PanchangamData;
  festivals?: Festival[];
}

const MONTHS_SHORT = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
const WEEKDAYS_SHORT = ["SUN","MON","TUE","WED","THU","FRI","SAT"];
const PAKSHA_TAMIL: Record<string, string> = {
  "Shukla Paksha": "வளர்பிறை",
  "Krishna Paksha": "தேய்பிறை",
};

// Approximate Saka era year (Gregorian - 78, adjusted for April start)
function getSakaYear(date: Date): number {
  const m = date.getMonth() + 1;
  return m >= 4 ? date.getFullYear() - 78 : date.getFullYear() - 79;
}

// Approximate lagna (ascendant) shifts every ~2 hours
function getMoolaLagnam(date: Date): string {
  const hour = date.getHours();
  const LAGNAMS = ["மேஷம்","ரிஷபம்","மிதுனம்","கடகம்","சிம்மம்","கன்னி",
                   "துலாம்","விருச்சிகம்","தனுசு","மகரம்","கும்பம்","மீனம்"];
  return LAGNAMS[Math.floor(hour / 2) % 12];
}

// Rough planetary positions for 2025-2026
function getPlanetaryGrid(): { planet: string; pos: string; color: string }[] {
  return [
    { planet: "சனி", pos: "மீ", color: "text-blue-700" },
    { planet: "செ",  pos: "மே", color: "text-red-600" },
    { planet: "பு",  pos: "மி", color: "text-green-700" },
    { planet: "சூ",  pos: "மி", color: "text-orange-500" },
    { planet: "கு",  pos: "மி", color: "text-yellow-600" },
    { planet: "சு",  pos: "க",  color: "text-pink-600" },
    { planet: "ர",   pos: "கு", color: "text-gray-700" },
    { planet: "கே",  pos: "சி", color: "text-gray-500" },
    { planet: "ச",   pos: "–",  color: "text-teal-700" },
  ];
}

export default function TraditionalCalendarView({ data, festivals = [] }: Props) {
  const date = data.date;
  const d = date.getDate();
  const m = date.getMonth();
  const y = date.getFullYear();
  const wd = date.getDay();

  const dayOfYear  = getDayOfYear(date);
  const ayanam     = getAyanam(date);
  const rutu       = getRutu(getTamilMonthIndex(date));
  const season     = getSeason(getTamilMonthIndex(date));
  const soolam     = getSoolam(wd);
  const hijri      = getHijriDate(date);
  const miniPalan  = getMiniRasiPalan(date);
  const sakaYear   = getSakaYear(date);
  const moonSymbol = data.paksha === "Shukla Paksha" ? "🌙" : "🌑";
  const pakshaTamil = PAKSHA_TAMIL[data.paksha] || "வளர்பிறை";
  const naksharChar = NAKSHATRAMS.find(n => n.name === data.nakshatram)?.char || "";
  const planets = getPlanetaryGrid();
  const lagna = getMoolaLagnam(date);

  return (
    <div className="overflow-x-auto -mx-1 px-1">
    <div id="trad-calendar-card" className="bg-white border-2 border-teal-900 rounded-2xl overflow-hidden shadow-xl font-outfit text-sm select-none min-w-[580px]">

      {/* ── 1. LARGE DATE HEADER ─────────────────────────────────────── */}
      <div className="bg-cream-dark px-4 pt-4 pb-2 text-center relative overflow-hidden">
        <div className="flex items-center justify-center gap-3 sm:gap-5">
          {/* Day */}
          <span className="text-6xl sm:text-8xl font-black leading-none" style={{ color: "#be2020" }}>
            {d}
          </span>

          {/* Moon + separators */}
          <div className="flex flex-col items-center gap-1">
            <div className="text-center leading-none">
              <div className="text-xs tamil text-teal-700 font-semibold leading-tight">சந்திர</div>
              <div className="text-xl sm:text-2xl">{moonSymbol}</div>
              <div className="text-xs tamil text-teal-700 font-semibold leading-tight">தரிசனம்</div>
            </div>
            <div className="flex gap-1 mt-1">
              <div className="w-4 h-2 bg-teal-900 rounded-sm" />
              <div className="w-4 h-2 bg-teal-900 rounded-sm" />
            </div>
          </div>

          {/* Month */}
          <span className="text-6xl sm:text-8xl font-black leading-none text-teal-900">
            {m + 1}
          </span>

          {/* Dash separators */}
          <div className="flex gap-1">
            <div className="w-3 h-3 sm:w-4 sm:h-4 bg-teal-900 rounded-sm" />
            <div className="w-3 h-3 sm:w-4 sm:h-4 bg-teal-900 rounded-sm" />
          </div>

          {/* Year */}
          <span className="text-6xl sm:text-8xl font-black leading-none text-green-brand">
            {y}
          </span>
        </div>
      </div>

      {/* ── 2. AYANAM / RUTU INFO STRIP ─────────────────────────────── */}
      <div className="bg-white px-3 py-2 border-t border-b border-teal-100">
        <p className="tamil text-teal-800 text-xs leading-relaxed text-center">
          {ayanam}. {rutu}. {season}. <strong>{data.tamilMonthTamil} மாதம்</strong>.{" "}
          {pakshaTamil}. சக {sakaYear} {data.tamilMonthTamil} {data.tamilDay}.
        </p>
      </div>

      {/* ── 3. NAKSHATRA CHARACTERISTICS ─────────────────────────────── */}
      <div className="bg-white px-3 py-1.5 border-b border-teal-100">
        <p className="tamil text-teal-700 text-xs leading-relaxed">
          <span className="font-bold text-teal-900">{data.nakshatramTamil}</span>
          {naksharChar ? ` - ${naksharChar}` : ""}
        </p>
      </div>

      {/* ── 4. FESTIVALS ────────────────────────────────────────────── */}
      {festivals.length > 0 && (
        <div className="bg-coral-50 px-3 py-1.5 border-b border-coral-100">
          {festivals.map((f, i) => (
            <span key={i} className="tamil text-coral-700 text-xs font-semibold mr-3">
              ★ {f.tamil}
            </span>
          ))}
        </div>
      )}

      {/* ── 5. MAIN DATA ROW ────────────────────────────────────────── */}
      <div className="grid grid-cols-4 border-b-2 border-teal-900">
        {/* Tamil year + day */}
        <div className="border-r border-teal-900 p-2 bg-white">
          <p className="tamil text-teal-600 text-xs">ஸ்ரீ {data.tamilYearTamil}</p>
          <p className="text-3xl font-black text-coral-500 leading-none">{data.tamilDay}</p>
          <p className="tamil text-teal-900 font-bold text-sm mt-0.5">{data.tamilMonthTamil}</p>
        </div>

        {/* Gregorian month + weekday */}
        <div className="border-r border-teal-900 p-2 bg-teal-900 text-center">
          <p className="text-white font-black text-base tracking-wide">
            {MONTHS_SHORT[m]} · {WEEKDAYS_SHORT[wd]}
          </p>
          <p className="tamil text-coral-300 font-bold text-sm mt-0.5">{data.vaaramTamil}</p>
        </div>

        {/* Islamic date */}
        <div className="border-r border-teal-900 p-2 bg-white text-center">
          <p className="tamil text-teal-600 text-xs">{hijri.month}</p>
          <p className="text-3xl font-black text-teal-900 leading-none">{hijri.day}</p>
          <p className="text-teal-500 text-xs">AH {hijri.year}</p>
        </div>

        {/* Rasi Palan header */}
        <div className="p-2 bg-teal-900 text-center flex items-center justify-center">
          <p className="tamil text-white font-black text-base">ராசிபலன்</p>
        </div>
      </div>

      {/* ── 6. SUB-ROW: paksha + day count ──────────────────────────── */}
      <div className="grid grid-cols-4 border-b border-teal-200">
        <div className="border-r border-teal-200 px-2 py-1 bg-cream">
          <p className="tamil text-teal-700 text-xs">{data.nakshatramTamil}</p>
        </div>
        <div className="border-r border-teal-200 px-2 py-1 text-center bg-cream">
          <p className="tamil text-teal-700 text-xs">{pakshaTamil}</p>
        </div>
        <div className="border-r border-teal-200 px-2 py-1 text-center bg-cream">
          <p className="text-teal-600 text-xs font-semibold">{dayOfYear.current} / {dayOfYear.remaining}</p>
        </div>
        <div className="px-2 py-1 text-center bg-cream">
          <p className="tamil text-teal-600 text-xs">{data.tithiTamil}</p>
        </div>
      </div>

      {/* ── 7. MAIN BODY: timings + rasi palan ──────────────────────── */}
      <div className="grid grid-cols-4">

        {/* Left 3 cols — timings */}
        <div className="col-span-3 border-r-2 border-teal-900">

          {/* Yogam info line */}
          <div className="px-3 py-1.5 border-b border-teal-100 bg-white">
            <p className="tamil text-teal-700 text-xs">
              <span className="font-bold">யோகம்:</span> {data.yogamTamil} ·{" "}
              <span className="font-bold">திதி:</span> {data.tithiTamil} ·{" "}
              <span className="font-bold">கரணம்:</span> {data.nakshatramTamil.slice(0, 4)}
            </p>
          </div>

          {/* ── TIMINGS TABLE ─────────────────────────────────────── */}
          <table className="w-full text-xs border-collapse border-b border-teal-200">
            <thead>
              <tr className="bg-teal-800 text-white">
                <Th>நல்லநேரம்</Th>
                <Th>குளிகை நேரம்</Th>
                <Th>இராகு</Th>
                <Th>குளிகை</Th>
                <Th>ஏமகண்டம்</Th>
              </tr>
            </thead>
            <tbody>
              {data.nallaNeram.map((slot, i) => (
                <tr key={i} className={i % 2 === 0 ? "bg-green-brand/5" : "bg-white"}>
                  <Td highlight>
                    <span className="tamil">{i === 0 ? "காலை" : "மாலை"}</span>
                    <br />
                    <span className="font-bold">{fmtTrad(slot.start)}–{fmtTrad(slot.end)}</span>
                  </Td>
                  <Td>
                    <span className="font-semibold text-teal-700">{fmtTrad(data.kuligai.start)}–{fmtTrad(data.kuligai.end)}</span>
                  </Td>
                  <Td danger>
                    <span className="font-bold text-red-700">{fmtTrad(data.rahuKalam.start)}</span>
                  </Td>
                  <Td>
                    <span className="font-semibold">{fmtTrad(data.kuligai.start)}</span>
                  </Td>
                  <Td>
                    <span className="font-semibold">{fmtTrad(data.yemagandam.start)}</span>
                  </Td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* ── BOTTOM INFO: soolam + planetary grid ─────────────── */}
          <div className="grid grid-cols-2 gap-0">

            {/* Soolam + Parikaaram + Sunrise */}
            <div className="border-r border-teal-200 px-3 py-2 bg-cream space-y-1.5">
              <InfoRow label="சூலம்" value={soolam.direction} />
              <InfoRow label="பரிகாரம்" value={soolam.remedy} />
              <InfoRow label="மூல லக்னம்" value={lagna} />
              <InfoRow label="கரணம்" value={`${fmtTrad(data.rahuKalam.start)}–${fmtTrad(data.rahuKalam.end)}`} />
              <InfoRow label="சூரிய உதயம்" value={formatTime(data.sunrise)} accent />
            </div>

            {/* Planetary grid */}
            <div className="px-2 py-2 bg-cream">
              <p className="tamil text-teal-700 text-xs font-bold mb-1 text-center">கிரக நிலைகள்</p>
              <div className="grid grid-cols-3 gap-1">
                {planets.map((p, i) => (
                  <div key={i} className="bg-white rounded border border-teal-100 px-1 py-0.5 text-center">
                    <span className={`tamil text-xs font-bold ${p.color}`}>{p.planet}</span>
                    <span className="tamil text-teal-500 text-xs ml-0.5">{p.pos}</span>
                  </div>
                ))}
              </div>
              {/* Chandrashtamam */}
              <div className="mt-2 bg-coral-50 border border-coral-200 rounded p-1.5 text-center">
                <p className="tamil text-coral-700 text-xs font-semibold">சந்திராஷ்டமம்</p>
                <p className="tamil text-teal-700 text-xs">{data.nakshatramTamil}, {
                  NAKSHATRAMS[(NAKSHATRAMS.findIndex(n => n.name === data.nakshatram) + 8) % 27]?.tamil
                }</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right col — Rasi Palan */}
        <div className="col-span-1">
          <div className="divide-y divide-teal-100">
            {RASIS.map((rasi, i) => (
              <div key={rasi.index} className={`flex items-center justify-between px-2 py-1 ${i % 2 === 0 ? "bg-white" : "bg-cream"}`}>
                <span className={`tamil text-xs font-semibold ${i < 4 ? "text-teal-900" : i < 8 ? "text-coral-600" : "text-green-700"}`}>
                  {rasi.tamil}
                </span>
                <span className="text-teal-600 text-xs mx-1">-</span>
                <span className={`tamil text-xs font-bold ${
                  miniPalan[i] === "ஆபத்து" || miniPalan[i] === "சினம்" || miniPalan[i] === "சோதனை"
                    ? "text-red-600" : "text-teal-800"
                }`}>
                  {miniPalan[i]}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── 8. FOOTER BANNER ──────────────────────────────────────────── */}
      <div className="bg-teal-900 px-4 py-2 flex items-center justify-between">
        <span className="text-teal-400 text-xs">இன்று {dayOfYear.current}</span>
        <span className="tamil text-white text-xs font-semibold text-center">
          உனக்கு தேவையான உதவி உன்னிடமே உள்ளது
        </span>
        <span className="text-teal-400 text-xs">இன்னும் {dayOfYear.remaining}</span>
      </div>
    </div>
    </div>
  );
}

// ─── Small helpers ────────────────────────────────────────────────────────────
function fmtTrad(time: string): string {
  const [h, min] = time.split(":").map(Number);
  return `${h}.${min.toString().padStart(2, "0")}`;
}

function Th({ children }: { children: ReactNode }) {
  return (
    <th className="tamil border border-teal-700 px-1.5 py-1 text-center font-semibold text-xs">
      {children}
    </th>
  );
}

function Td({ children, highlight, danger }: { children: ReactNode; highlight?: boolean; danger?: boolean }) {
  return (
    <td className={`border border-teal-100 px-1.5 py-1.5 text-center ${highlight ? "bg-green-brand/10" : ""} ${danger ? "bg-red-50" : ""}`}>
      {children}
    </td>
  );
}

function InfoRow({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="flex items-baseline gap-1.5">
      <span className={`tamil text-xs font-bold ${accent ? "text-coral-600" : "text-teal-700"} whitespace-nowrap`}>
        {label} :
      </span>
      <span className={`tamil text-xs font-semibold ${accent ? "text-coral-600" : "text-teal-900"}`}>
        {value}
      </span>
    </div>
  );
}
