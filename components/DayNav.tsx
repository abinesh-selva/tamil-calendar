import Link from "next/link";
import { ChevronLeft, ChevronRight, Home } from "lucide-react";

interface Props {
  year: number;
  month: number;
  day: number;
}

function prevDay(year: number, month: number, day: number) {
  const d = new Date(year, month - 1, day - 1);
  return { year: d.getFullYear(), month: d.getMonth() + 1, day: d.getDate() };
}

function nextDay(year: number, month: number, day: number) {
  const d = new Date(year, month - 1, day + 1);
  return { year: d.getFullYear(), month: d.getMonth() + 1, day: d.getDate() };
}

const MONTH_NAMES = [
  "Jan","Feb","Mar","Apr","May","Jun",
  "Jul","Aug","Sep","Oct","Nov","Dec",
];

export default function DayNav({ year, month, day }: Props) {
  const prev = prevDay(year, month, day);
  const next = nextDay(year, month, day);
  const today = new Date();
  const isToday =
    today.getFullYear() === year &&
    today.getMonth() + 1 === month &&
    today.getDate() === day;

  return (
    <div className="flex items-center justify-between bg-white rounded-xl border border-cream-dark px-3 py-2 shadow-sm">
      <Link
        href={`/calendar/${prev.year}/${prev.month}/${prev.day}`}
        className="flex items-center gap-1.5 px-3 py-2 rounded-lg hover:bg-cream text-teal-700 text-sm font-medium"
      >
        <ChevronLeft size={16} />
        <span className="hidden sm:block">{MONTH_NAMES[prev.month - 1]} {prev.day}</span>
        <span className="sm:hidden">Prev</span>
      </Link>

      <div className="flex items-center gap-2">
        <Link
          href="/"
          className="p-2 rounded-lg hover:bg-cream text-teal-600"
          title="Today"
        >
          <Home size={16} />
        </Link>
        <div className="text-center">
          <p className="text-teal-900 font-bold text-sm">
            {MONTH_NAMES[month - 1]} {day}, {year}
          </p>
          {isToday && (
            <span className="text-xs text-coral-500 font-medium">Today</span>
          )}
        </div>
      </div>

      <Link
        href={`/calendar/${next.year}/${next.month}/${next.day}`}
        className="flex items-center gap-1.5 px-3 py-2 rounded-lg hover:bg-cream text-teal-700 text-sm font-medium"
      >
        <span className="hidden sm:block">{MONTH_NAMES[next.month - 1]} {next.day}</span>
        <span className="sm:hidden">Next</span>
        <ChevronRight size={16} />
      </Link>
    </div>
  );
}
