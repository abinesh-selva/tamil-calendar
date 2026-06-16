import { getMoonPhases } from "@/lib/panchangam";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pournami Dates 2025-2026 — Full Moon Tamil Calendar",
  description: "All Pournami (full moon) dates for 2025 and 2026 with Tamil month names.",
};

const MONTH_NAMES = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const TAMIL_MONTHS_MAP = [
  "தை","மாசி","பங்குனி","சித்திரை","வைகாசி","ஆனி",
  "ஆடி","ஆவணி","புரட்டாசி","ஐப்பசி","கார்த்திகை","மார்கழி",
];

export default function PournamiPage() {
  const phases2025 = getMoonPhases(2025).filter((p) => p.phase === "pournami");
  const phases2026 = getMoonPhases(2026).filter((p) => p.phase === "pournami");

  return (
    <div className="leaf-bg min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-teal-600 mb-4">
            <Link href="/" className="hover:text-coral-500">Home</Link>
            <span>›</span>
            <span className="text-teal-900 font-medium">Pournami Dates</span>
          </div>
          <h1 className="text-3xl font-black text-teal-900">Pournami Dates</h1>
          <p className="tamil text-teal-600 mt-1">பௌர்ணமி நாட்கள் — முழு நிலவு</p>
        </div>

        <div className="bg-sky-brand/20 border border-sky-brand/40 rounded-2xl p-4 mb-6">
          <p className="text-teal-800 text-sm">
            Pournami (full moon) is considered highly auspicious in Tamil tradition. Many devotees observe fasting
            and visit temples on this day. It is the 15th Tithi of Shukla Paksha.
          </p>
          <p className="tamil text-teal-600 text-xs mt-2">
            பௌர்ணமி நாளில் விரதம் இருந்து கோவில் சென்று வழிபடுவது சிறந்தது என்று நம்பப்படுகிறது.
          </p>
        </div>

        {[{ year: 2025, phases: phases2025 }, { year: 2026, phases: phases2026 }].map(({ year, phases }) => (
          <div key={year} className="mb-8 bg-white rounded-2xl border border-cream-dark shadow-sm overflow-hidden">
            <div className="bg-teal-900 px-5 py-3">
              <h2 className="text-white font-bold text-lg">Pournami {year}</h2>
              <p className="tamil text-teal-300 text-xs">பௌர்ணமி {year}</p>
            </div>
            <div className="divide-y divide-cream-dark">
              {phases.map((p, i) => {
                const d = p.date;
                const m = d.getMonth();
                return (
                  <Link
                    key={i}
                    href={`/calendar/${d.getFullYear()}/${m + 1}/${d.getDate()}`}
                    className="flex items-center gap-4 px-5 py-4 hover:bg-cream transition-colors"
                  >
                    <div className="w-12 h-12 rounded-full bg-sky-brand/30 border-2 border-sky-brand flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">🌕</span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-teal-900 font-bold">
                          {d.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                        </span>
                      </div>
                      <p className="tamil text-teal-600 text-sm mt-0.5">{TAMIL_MONTHS_MAP[m]} பௌர்ணமி</p>
                    </div>
                    <div className="text-right hidden sm:block">
                      <span className="text-teal-400 text-xs">{MONTH_NAMES[m]} {d.getDate()}</span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
