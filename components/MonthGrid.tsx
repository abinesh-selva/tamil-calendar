import Link from "next/link";
import { getMonthDays } from "@/lib/panchangam";
import { getFestivalsForDate } from "@/lib/festivals";
import { VAARAMS } from "@/lib/tamil-data";

interface Props {
  year: number;
  month: number;
  activeDay?: number;
}

const MONTH_NAMES = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];

export default function MonthGrid({ year, month, activeDay }: Props) {
  const days = getMonthDays(year, month);
  const firstDay = days[0].getDay(); // 0=Sun
  const today = new Date();
  const isCurrentMonth = today.getFullYear() === year && today.getMonth() + 1 === month;

  return (
    <div className="bg-white rounded-2xl border border-cream-dark shadow-sm overflow-hidden">
      {/* Month header */}
      <div className="bg-teal-900 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link
            href={`/calendar/${month === 1 ? year - 1 : year}/${month === 1 ? 12 : month - 1}`}
            className="w-8 h-8 rounded-lg bg-teal-800 hover:bg-teal-700 flex items-center justify-center text-white text-sm"
          >
            ‹
          </Link>
          <h2 className="text-white font-bold text-lg">
            {MONTH_NAMES[month - 1]} {year}
          </h2>
          <Link
            href={`/calendar/${month === 12 ? year + 1 : year}/${month === 12 ? 1 : month + 1}`}
            className="w-8 h-8 rounded-lg bg-teal-800 hover:bg-teal-700 flex items-center justify-center text-white text-sm"
          >
            ›
          </Link>
        </div>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 bg-cream border-b border-cream-dark">
        {VAARAMS.map((v) => (
          <div key={v.name} className="py-2 text-center">
            <p className="text-teal-700 text-xs font-semibold">{v.short}</p>
            <p className="tamil text-teal-500 text-xs">{v.tamil.slice(0, 2)}</p>
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7">
        {/* Empty cells before first day */}
        {Array.from({ length: firstDay }).map((_, i) => (
          <div key={`empty-${i}`} className="h-14 border-b border-r border-cream-dark bg-cream/50" />
        ))}

        {days.map((date) => {
          const d = date.getDate();
          const festivals = getFestivalsForDate(year, month, d);
          const isToday = isCurrentMonth && d === today.getDate();
          const isActive = d === activeDay;

          return (
            <Link
              key={d}
              href={`/calendar/${year}/${month}/${d}`}
              className={`h-14 border-b border-r border-cream-dark p-1.5 flex flex-col justify-between hover:bg-teal-50 transition-colors group ${
                isToday ? "bg-coral-50" : isActive ? "bg-teal-50" : ""
              }`}
            >
              <span
                className={`w-7 h-7 flex items-center justify-center rounded-full text-sm font-semibold mx-auto ${
                  isToday
                    ? "bg-coral-500 text-white"
                    : isActive
                    ? "bg-teal-900 text-white"
                    : "text-teal-800 group-hover:bg-teal-100"
                }`}
              >
                {d}
              </span>
              <div className="flex justify-center gap-0.5 flex-wrap">
                {festivals.slice(0, 2).map((f, i) => (
                  <span
                    key={i}
                    className={`w-1.5 h-1.5 rounded-full ${
                      f.type === "major" ? "bg-coral-500" :
                      f.type === "holiday" ? "bg-teal-900" :
                      "bg-green-brand"
                    }`}
                    title={f.name}
                  />
                ))}
              </div>
            </Link>
          );
        })}
      </div>

      {/* Legend */}
      <div className="px-4 py-3 flex flex-wrap gap-4 bg-cream/50 border-t border-cream-dark">
        <LegendDot color="bg-coral-500" label="Major Festival" />
        <LegendDot color="bg-green-brand" label="Festival" />
        <LegendDot color="bg-teal-900" label="Holiday" />
      </div>
    </div>
  );
}

function LegendDot({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className={`w-2.5 h-2.5 rounded-full ${color}`} />
      <span className="text-teal-600 text-xs">{label}</span>
    </div>
  );
}
