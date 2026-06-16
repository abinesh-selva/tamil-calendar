import { getPradoshamDates } from "@/lib/panchangam";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Pradosham Dates 2025-2026 — Tamil Calendar",
  description: "All Pradosham dates for 2025 and 2026. Pradosham is dedicated to Lord Shiva.",
};

export default function PradoshamPage() {
  const dates2025 = getPradoshamDates(2025);
  const dates2026 = getPradoshamDates(2026);

  return (
    <div className="leaf-bg min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-teal-600 mb-4">
            <Link href="/" className="hover:text-coral-500">Home</Link>
            <span>›</span>
            <span className="text-teal-900 font-medium">Pradosham Dates</span>
          </div>
          <h1 className="text-3xl font-black text-teal-900">Pradosham Dates</h1>
          <p className="tamil text-teal-600 mt-1">பிரதோஷம் நாட்கள்</p>
        </div>

        <div className="bg-coral-50 border border-coral-100 rounded-2xl p-4 mb-6">
          <p className="text-teal-800 text-sm">
            Pradosham occurs twice a month on the 13th Tithi (Trayodashi) of both Shukla and Krishna Paksha.
            It is highly auspicious for Lord Shiva worship and falls during twilight hours (1.5 hrs before sunset).
          </p>
          <p className="tamil text-teal-600 text-xs mt-2">
            பிரதோஷம் ஒவ்வொரு மாதமும் இரண்டு முறை வரும். இந்நாளில் சிவபெருமானை வழிபடுவது மிகவும் உத்தமம்.
          </p>
        </div>

        {[{ year: 2025, dates: dates2025 }, { year: 2026, dates: dates2026 }].map(({ year, dates }) => (
          <div key={year} className="mb-8 bg-white rounded-2xl border border-cream-dark shadow-sm overflow-hidden">
            <div className="bg-teal-900 px-5 py-3">
              <h2 className="text-white font-bold text-lg">Pradosham {year}</h2>
              <p className="tamil text-teal-300 text-xs">பிரதோஷம் {year}</p>
            </div>
            <div className="divide-y divide-cream-dark">
              {dates.slice(0, 26).map((d, i) => (
                <Link
                  key={i}
                  href={`/calendar/${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`}
                  className="flex items-center gap-4 px-5 py-3.5 hover:bg-cream transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-coral-50 border border-coral-100 flex items-center justify-center flex-shrink-0">
                    <span className="text-coral-500 font-black text-sm">{d.getDate()}</span>
                  </div>
                  <div>
                    <span className="text-teal-900 font-semibold text-sm">
                      {d.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })}
                    </span>
                    <p className="tamil text-teal-500 text-xs">
                      {i % 2 === 0 ? "சுக்ல பட்சம் பிரதோஷம்" : "கிருஷ்ண பட்சம் பிரதோஷம்"}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
