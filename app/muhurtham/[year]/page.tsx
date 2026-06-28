import { getMuhurthamDates } from "@/lib/festivals";
import Link from "next/link";
import type { Metadata } from "next";
import { Sun, CheckCircle } from "lucide-react";

interface Props {
  params: Promise<{ year: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { year } = await params;
  const y = parseInt(year);
  return {
    title: `Tamil Muhurtham Dates ${year}`,
    description: `Auspicious muhurtham and wedding dates for ${year} according to Tamil panchangam.`,
    ...( (y < 2024 || y > 2028) && { robots: { index: false, follow: false } } ),
  };
}

const MONTH_NAMES = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];
const WEEKDAYS = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const WEEKDAYS_TAMIL = ["ஞா","தி","செ","பு","வி","வெ","ச"];

export default async function MuhurthamPage({ params }: Props) {
  const { year } = await params;
  const y = parseInt(year);
  const muhurthamDates = getMuhurthamDates(y);
  const availableYears = [2025, 2026, 2027];

  const byMonth: Record<number, typeof muhurthamDates> = {};
  muhurthamDates.forEach((m) => {
    const mo = m.date.getMonth() + 1;
    if (!byMonth[mo]) byMonth[mo] = [];
    byMonth[mo].push(m);
  });

  return (
    <div className="leaf-bg min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-teal-600 mb-4">
            <Link href="/" className="hover:text-coral-500">Home</Link>
            <span>›</span>
            <span className="text-teal-900 font-medium">Muhurtham Dates {y}</span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Sun size={22} className="text-coral-500" />
                <h1 className="text-3xl font-black text-teal-900">Muhurtham Dates</h1>
              </div>
              <p className="tamil text-teal-600">முகூர்த்த நாட்கள் {y}</p>
            </div>
            <div className="flex gap-2">
              {availableYears.map((yr) => (
                <Link
                  key={yr}
                  href={`/muhurtham/${yr}`}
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

        {/* Info banner */}
        <div className="bg-green-brand/10 border border-green-brand/30 rounded-2xl p-4 mb-6">
          <div className="flex items-start gap-3">
            <CheckCircle size={20} className="text-green-brand flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-teal-900 font-semibold text-sm">About Muhurtham</p>
              <p className="text-teal-700 text-sm mt-1">
                Muhurtham dates are chosen based on auspicious Nakshatram, Tithi, and the absence of Raahu Kalam
                during the main ceremony time. Always consult a qualified astrologer for important life events.
              </p>
              <p className="tamil text-teal-500 text-xs mt-1">
                முகூர்த்த நாட்கள் நல்ல நட்சத்திரம், திதி மற்றும் ராகு காலம் இல்லாத நேரத்தில் தேர்வு செய்யப்படுகின்றன.
              </p>
            </div>
          </div>
        </div>

        {/* Dates by month */}
        <div className="space-y-6">
          {Object.entries(byMonth).map(([month, dates]) => (
            <div key={month} className="bg-white rounded-2xl border border-cream-dark shadow-sm overflow-hidden">
              <div className="bg-cream px-5 py-3 border-b border-cream-dark">
                <h2 className="text-teal-900 font-bold">{MONTH_NAMES[parseInt(month) - 1]} {y}</h2>
              </div>
              <div className="p-4 flex flex-wrap gap-3">
                {dates.map((d, i) => {
                  const wd = d.date.getDay();
                  return (
                    <Link
                      key={i}
                      href={`/calendar/${y}/${d.date.getMonth() + 1}/${d.date.getDate()}`}
                      className="flex flex-col items-center w-16 bg-green-brand/10 hover:bg-green-brand/20 border border-green-brand/30 rounded-xl py-3 transition-colors"
                    >
                      <span className="tamil text-green-brand text-xs">{WEEKDAYS_TAMIL[wd]}</span>
                      <span className="text-teal-900 font-black text-xl leading-none mt-1">{d.date.getDate()}</span>
                      <span className="text-teal-600 text-xs">{WEEKDAYS[wd]}</span>
                      <CheckCircle size={12} className="text-green-brand mt-1" />
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
