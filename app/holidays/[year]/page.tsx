import { TN_HOLIDAYS } from "@/lib/festivals";
import Link from "next/link";
import type { Metadata } from "next";
import { Calendar } from "lucide-react";

interface Props {
  params: Promise<{ year: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { year } = await params;
  const y = parseInt(year);
  return {
    title: `Tamil Nadu Government Holidays ${year}`,
    description: `Complete list of Tamil Nadu state government public holidays for ${year}.`,
    ...( (y < 2024 || y > 2028) && { robots: { index: false, follow: false } } ),
  };
}

const MONTH_NAMES = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];

const WEEKDAY_NAMES = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

export default async function HolidaysPage({ params }: Props) {
  const { year } = await params;
  const y = parseInt(year);
  const holidays = TN_HOLIDAYS[y] || [];
  const availableYears = [2025, 2026];

  const byMonth: Record<number, typeof holidays> = {};
  holidays.forEach((h) => {
    if (!byMonth[h.month]) byMonth[h.month] = [];
    byMonth[h.month].push(h);
  });

  return (
    <div className="leaf-bg min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-teal-600 mb-4">
            <Link href="/" className="hover:text-coral-500">Home</Link>
            <span>›</span>
            <span className="text-teal-900 font-medium">TN Holidays {y}</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Calendar size={22} className="text-coral-500" />
                <h1 className="text-3xl font-black text-teal-900">TN Govt Holidays</h1>
              </div>
              <p className="tamil text-teal-600">தமிழ்நாடு அரசு விடுமுறை நாட்கள் {y}</p>
            </div>
            <div className="flex gap-2">
              {availableYears.map((yr) => (
                <Link
                  key={yr}
                  href={`/holidays/${yr}`}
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

        {/* Total count */}
        <div className="bg-teal-900 rounded-2xl p-5 mb-6 text-white flex items-center justify-between">
          <div>
            <p className="text-teal-300 text-sm">Total Public Holidays</p>
            <p className="text-4xl font-black">{holidays.length}</p>
          </div>
          <div className="text-right">
            <p className="text-teal-300 text-sm">Government of Tamil Nadu</p>
            <p className="tamil text-teal-400 text-xs">தமிழ்நாடு அரசு {y}</p>
          </div>
        </div>

        {Object.keys(byMonth).length === 0 ? (
          <div className="bg-white rounded-2xl border border-cream-dark p-12 text-center text-teal-500">
            Holiday data for {y} not available yet.
          </div>
        ) : (
          <div className="space-y-4">
            {Object.entries(byMonth).map(([month, mHolidays]) => (
              <div key={month} className="bg-white rounded-2xl border border-cream-dark shadow-sm overflow-hidden">
                <div className="bg-cream px-5 py-2.5 border-b border-cream-dark">
                  <h2 className="text-teal-900 font-bold text-sm">{MONTH_NAMES[parseInt(month) - 1]}</h2>
                </div>
                <div className="divide-y divide-cream-dark">
                  {mHolidays.map((h, i) => {
                    const date = new Date(y, h.month - 1, h.day);
                    const wd = WEEKDAY_NAMES[date.getDay()];
                    return (
                      <Link
                        key={i}
                        href={`/calendar/${y}/${h.month}/${h.day}`}
                        className="flex items-center gap-4 px-5 py-3.5 hover:bg-cream transition-colors"
                      >
                        <div className="w-12 h-12 rounded-xl bg-teal-900 flex flex-col items-center justify-center flex-shrink-0">
                          <span className="text-white font-black text-sm leading-none">{h.day}</span>
                          <span className="text-teal-300 text-xs">{wd.slice(0, 3)}</span>
                        </div>
                        <div className="flex-1">
                          <p className="text-teal-900 font-semibold">{h.name}</p>
                          <p className="tamil text-teal-500 text-sm">{h.tamil}</p>
                        </div>
                        <span className="bg-teal-100 text-teal-700 text-xs px-2.5 py-1 rounded-full hidden sm:block">
                          {wd}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}

        <p className="text-center text-teal-400 text-xs mt-8">
          * Official holiday list subject to government notification. Verify with official TN Government gazette.
        </p>
      </div>
    </div>
  );
}
