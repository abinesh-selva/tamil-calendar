import { getPanchangam } from "@/lib/panchangam";
import { getFestivalsForDate } from "@/lib/festivals";
import PanchangamCard from "@/components/PanchangamCard";
import TraditionalCalendarView from "@/components/TraditionalCalendarView";
import ViewToggle from "@/components/ViewToggle";
import DayNav from "@/components/DayNav";
import MonthGrid from "@/components/MonthGrid";
import Link from "next/link";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ year: string; month: string; day: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { year, month, day } = await params;
  const y = parseInt(year);
  return {
    title: `${day}/${month}/${year} Tamil Panchangam`,
    description: `Tamil panchangam for ${day}/${month}/${year} — Nalla Neram, Raahu Kalam, Nakshatram, and more.`,
    ...( (y < 2024 || y > 2028) && { robots: { index: false, follow: false } } ),
  };
}

export default async function DayPage({ params }: Props) {
  const { year, month, day } = await params;
  const y = parseInt(year);
  const m = parseInt(month);
  const d = parseInt(day);
  const date = new Date(y, m - 1, d);
  const data = getPanchangam(date);
  const festivals = getFestivalsForDate(y, m, d);

  return (
    <div className="leaf-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="mb-5">
          <DayNav year={y} month={m} day={d} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <ViewToggle
              modern={<PanchangamCard data={data} festivals={festivals} />}
              traditional={<TraditionalCalendarView data={data} festivals={festivals} />}
            />
          </div>
          <div className="space-y-4">
            <MonthGrid year={y} month={m} activeDay={d} />
            <div className="bg-white rounded-2xl border border-cream-dark p-4 shadow-sm text-center">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-coral-500 hover:text-coral-600 font-semibold text-sm"
              >
                ← Back to Today
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
