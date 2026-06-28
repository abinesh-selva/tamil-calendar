import MonthGrid from "@/components/MonthGrid";
import { getFestivalsForMonth } from "@/lib/festivals";
import Link from "next/link";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ year: string; month: string }>;
}

const MONTH_NAMES = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { year, month } = await params;
  const m = parseInt(month);
  const y = parseInt(year);
  return {
    title: `${MONTH_NAMES[m - 1]} ${year} Tamil Calendar`,
    description: `Tamil calendar for ${MONTH_NAMES[m - 1]} ${year} with festivals, holidays and auspicious dates.`,
    ...( (y < 2024 || y > 2028) && { robots: { index: false, follow: false } } ),
  };
}

const FESTIVAL_TYPE_COLORS: Record<string, string> = {
  major: "bg-coral-500 text-white",
  festival: "bg-green-brand text-white",
  holiday: "bg-teal-900 text-white",
  auspicious: "bg-sky-brand text-teal-900",
  fasting: "bg-pink-brand text-teal-900",
};

export default async function MonthPage({ params }: Props) {
  const { year, month } = await params;
  const y = parseInt(year);
  const m = parseInt(month);

  const festivals = getFestivalsForMonth(y, m);

  return (
    <div className="leaf-bg min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-teal-600 mb-6">
          <Link href="/" className="hover:text-coral-500">Home</Link>
          <span>›</span>
          <span className="text-teal-900 font-medium">{MONTH_NAMES[m - 1]} {y}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <MonthGrid year={y} month={m} />
          </div>

          {/* Festival sidebar */}
          <div className="bg-white rounded-2xl border border-cream-dark shadow-sm overflow-hidden">
            <div className="bg-teal-900 px-4 py-3">
              <h2 className="text-white font-bold">Festivals & Events</h2>
              <p className="tamil text-teal-300 text-xs">திருவிழாக்கள் &amp; நிகழ்வுகள்</p>
            </div>
            {festivals.length === 0 ? (
              <div className="p-6 text-center text-teal-500 text-sm">No events this month</div>
            ) : (
              <div className="divide-y divide-cream-dark">
                {festivals.map((f, i) => (
                  <Link
                    key={i}
                    href={`/calendar/${y}/${m}/${f.day}`}
                    className="flex items-start gap-3 px-4 py-3 hover:bg-cream transition-colors"
                  >
                    <div className="w-10 h-10 rounded-xl bg-cream-dark flex items-center justify-center flex-shrink-0">
                      <span className="text-teal-900 font-black text-sm">{f.day}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-teal-900 font-semibold text-sm leading-tight">{f.name}</p>
                      <p className="tamil text-teal-600 text-xs mt-0.5">{f.tamil}</p>
                      <span className={`inline-block mt-1 px-2 py-0.5 rounded-full text-xs font-medium ${FESTIVAL_TYPE_COLORS[f.type]}`}>
                        {f.type}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Year month nav */}
        <div className="mt-8 grid grid-cols-6 sm:grid-cols-12 gap-2">
          {MONTH_NAMES.map((name, i) => (
            <Link
              key={i}
              href={`/calendar/${y}/${i + 1}`}
              className={`py-2 rounded-xl text-center text-xs font-medium transition-colors ${
                i + 1 === m
                  ? "bg-teal-900 text-white"
                  : "bg-white border border-cream-dark text-teal-700 hover:bg-teal-50"
              }`}
            >
              {name.slice(0, 3)}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
