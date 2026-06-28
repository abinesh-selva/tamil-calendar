import { ALL_FESTIVALS } from "@/lib/festivals";
import Link from "next/link";
import type { Metadata } from "next";
import { Star, Calendar } from "lucide-react";

interface Props {
  params: Promise<{ year: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { year } = await params;
  const y = parseInt(year);
  return {
    title: `Tamil Festival Dates ${year}`,
    description: `Complete list of Tamil Hindu festivals, holidays and auspicious dates for ${year}.`,
    ...( (y < 2024 || y > 2028) && { robots: { index: false, follow: false } } ),
  };
}

const MONTH_NAMES = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];

const TYPE_STYLES: Record<string, { badge: string; dot: string }> = {
  major: { badge: "bg-coral-500 text-white", dot: "bg-coral-500" },
  festival: { badge: "bg-green-brand text-white", dot: "bg-green-brand" },
  holiday: { badge: "bg-teal-900 text-white", dot: "bg-teal-900" },
  auspicious: { badge: "bg-sky-brand text-teal-900", dot: "bg-sky-brand" },
  fasting: { badge: "bg-pink-brand text-teal-900", dot: "bg-pink-brand" },
};

export default async function FestivalsPage({ params }: Props) {
  const { year } = await params;
  const y = parseInt(year);
  const festivals = ALL_FESTIVALS[y] || [];

  const byMonth: Record<number, typeof festivals> = {};
  festivals.forEach((f) => {
    if (!byMonth[f.month]) byMonth[f.month] = [];
    byMonth[f.month].push(f);
  });

  const availableYears = [2025, 2026, 2027];

  return (
    <div className="leaf-bg min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-teal-600 mb-4">
            <Link href="/" className="hover:text-coral-500">Home</Link>
            <span>›</span>
            <span className="text-teal-900 font-medium">Tamil Festivals {y}</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Star size={22} className="text-coral-500" />
                <h1 className="text-3xl font-black text-teal-900">Tamil Festivals</h1>
              </div>
              <p className="tamil text-teal-600">தமிழ் திருவிழாக்கள் {y}</p>
            </div>
            <div className="flex gap-2">
              {availableYears.map((yr) => (
                <Link
                  key={yr}
                  href={`/festivals/${yr}`}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold ${
                    yr === y ? "bg-teal-900 text-white" : "bg-white border border-cream-dark text-teal-700 hover:bg-teal-50"
                  }`}
                >
                  {yr}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-3 mb-6">
          {Object.entries(TYPE_STYLES).map(([type, s]) => (
            <div key={type} className="flex items-center gap-1.5">
              <span className={`w-2.5 h-2.5 rounded-full ${s.dot}`} />
              <span className="text-teal-700 text-xs capitalize">{type}</span>
            </div>
          ))}
        </div>

        {/* By month */}
        {Object.keys(byMonth).length === 0 ? (
          <div className="bg-white rounded-2xl border border-cream-dark p-12 text-center">
            <Calendar size={40} className="text-teal-300 mx-auto mb-3" />
            <p className="text-teal-600">Festival data for {y} coming soon.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {Object.entries(byMonth).map(([month, mFestivals]) => (
              <div key={month} className="bg-white rounded-2xl border border-cream-dark shadow-sm overflow-hidden">
                <div className="bg-cream px-5 py-3 border-b border-cream-dark">
                  <h2 className="text-teal-900 font-bold">{MONTH_NAMES[parseInt(month) - 1]} {y}</h2>
                </div>
                <div className="divide-y divide-cream-dark">
                  {mFestivals.map((f, i) => (
                    <Link
                      key={i}
                      href={`/calendar/${y}/${month}/${f.day}`}
                      className="flex items-center gap-4 px-5 py-4 hover:bg-cream transition-colors"
                    >
                      <div className="w-12 h-12 rounded-xl bg-cream-dark flex flex-col items-center justify-center flex-shrink-0">
                        <span className="text-teal-900 font-black text-lg leading-none">{f.day}</span>
                        <span className="text-teal-500 text-xs">{MONTH_NAMES[parseInt(month) - 1].slice(0, 3)}</span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-teal-900 font-semibold">{f.name}</span>
                          <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${TYPE_STYLES[f.type]?.badge || "bg-gray-100 text-gray-700"}`}>
                            {f.type}
                          </span>
                        </div>
                        <p className="tamil text-teal-600 text-sm mt-0.5">{f.tamil}</p>
                        {f.description && (
                          <p className="text-teal-500 text-xs mt-1">{f.description}</p>
                        )}
                      </div>
                      <span className="text-teal-300 text-sm hidden sm:block">›</span>
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
