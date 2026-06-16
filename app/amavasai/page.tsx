import { getMoonPhases } from "@/lib/panchangam";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Amavasai Dates 2025-2026 — New Moon Tamil Calendar",
  description: "All Amavasai (new moon) dates for 2025 and 2026 with Tamil month names.",
};

export default function AmavasaiPage() {
  const phases2025 = getMoonPhases(2025).filter((p) => p.phase === "amavasai");
  const phases2026 = getMoonPhases(2026).filter((p) => p.phase === "amavasai");

  return (
    <div className="leaf-bg min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-teal-600 mb-4">
            <Link href="/" className="hover:text-coral-500">Home</Link>
            <span>›</span>
            <span className="text-teal-900 font-medium">Amavasai Dates</span>
          </div>
          <h1 className="text-3xl font-black text-teal-900">Amavasai Dates</h1>
          <p className="tamil text-teal-600 mt-1">அமாவாசை நாட்கள் — புது நிலவு</p>
        </div>

        <div className="bg-pink-light border border-pink-brand/40 rounded-2xl p-4 mb-6">
          <p className="text-teal-800 text-sm">
            Amavasai (new moon day) is sacred for performing Pitru Tarpan — ancestor rituals. It is considered
            especially powerful for prayers dedicated to departed souls.
          </p>
          <p className="tamil text-teal-600 text-xs mt-2">
            அமாவாசை தினத்தில் பித்ரு தர்ப்பணம் செய்வது மிகவும் சிறந்தது என்று வழக்கத்தில் உள்ளது.
          </p>
        </div>

        {[{ year: 2025, phases: phases2025 }, { year: 2026, phases: phases2026 }].map(({ year, phases }) => (
          <div key={year} className="mb-8 bg-white rounded-2xl border border-cream-dark shadow-sm overflow-hidden">
            <div className="bg-teal-900 px-5 py-3">
              <h2 className="text-white font-bold text-lg">Amavasai {year}</h2>
              <p className="tamil text-teal-300 text-xs">அமாவாசை {year}</p>
            </div>
            <div className="divide-y divide-cream-dark">
              {phases.map((p, i) => {
                const d = p.date;
                return (
                  <Link
                    key={i}
                    href={`/calendar/${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`}
                    className="flex items-center gap-4 px-5 py-4 hover:bg-cream transition-colors"
                  >
                    <div className="w-12 h-12 rounded-full bg-pink-light border-2 border-pink-brand flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">🌑</span>
                    </div>
                    <div className="flex-1">
                      <span className="text-teal-900 font-bold">
                        {d.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                      </span>
                      <p className="tamil text-teal-600 text-sm mt-0.5">அமாவாசை</p>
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
