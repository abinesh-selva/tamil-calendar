import type { ReactNode } from "react";
import { getPanchangam } from "@/lib/panchangam";
import { getFestivalsForDate } from "@/lib/festivals";
import PanchangamCard from "@/components/PanchangamCard";
import TraditionalCalendarView from "@/components/TraditionalCalendarView";
import ViewToggle from "@/components/ViewToggle";
import MonthGrid from "@/components/MonthGrid";
import Link from "next/link";
import { RASIS } from "@/lib/tamil-data";
import { Calendar, Star, Moon, Sun, MapPin } from "lucide-react";

export const revalidate = 3600;

export default function HomePage() {
  const today = new Date();
  const y = today.getFullYear();
  const m = today.getMonth() + 1;
  const d = today.getDate();

  const data = getPanchangam(today);
  const festivals = getFestivalsForDate(y, m, d);

  return (
    <div className="leaf-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-10">

        {/* Hero strip */}
        <div className="mb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl sm:text-4xl font-black text-teal-900 leading-tight">
              Tamil Daily<br />
              <span className="text-coral-500">Panchangam</span>
            </h1>
            <p className="tamil text-teal-600 mt-1 text-lg">தமிழ் நாள் காட்டி</p>
          </div>
          <div className="flex items-center gap-2 text-teal-600 bg-white rounded-xl px-4 py-2 border border-cream-dark shadow-sm">
            <MapPin size={15} className="text-coral-500" />
            <span className="text-sm font-medium">Tamil Nadu, India</span>
          </div>
        </div>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Panchangam — spans 2 cols */}
          <div className="lg:col-span-2 space-y-4">
            <ViewToggle
              modern={<PanchangamCard data={data} festivals={festivals} />}
              traditional={<TraditionalCalendarView data={data} festivals={festivals} />}
            />

            {/* Quick nav to other days */}
            <div className="grid grid-cols-3 gap-3">
              <QuickDayLink
                label="Yesterday"
                tamilLabel="நேற்று"
                date={new Date(y, m - 1, d - 1)}
              />
              <div className="flex items-center justify-center rounded-xl bg-coral-500 text-white font-bold text-sm py-3">
                <div className="text-center">
                  <p>Today</p>
                  <p className="tamil text-xs opacity-80">இன்று</p>
                </div>
              </div>
              <QuickDayLink
                label="Tomorrow"
                tamilLabel="நாளை"
                date={new Date(y, m - 1, d + 1)}
              />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            <MonthGrid year={y} month={m} activeDay={d} />

            {/* Rasi Palan shortcut */}
            <div className="bg-white rounded-2xl border border-cream-dark shadow-sm p-4">
              <div className="flex items-center gap-2 mb-3">
                <Star size={17} className="text-coral-500" />
                <h2 className="font-bold text-teal-900 text-sm">Rasi Palan</h2>
                <span className="tamil text-teal-500 text-xs">ராசி பலன்</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {RASIS.map((r) => (
                  <Link
                    key={r.index}
                    href={`/rasi-palan/${r.name.toLowerCase()}`}
                    className="flex flex-col items-center py-2 px-1 rounded-xl hover:bg-teal-50 border border-transparent hover:border-teal-100"
                  >
                    <span className="text-lg leading-none">{r.symbol}</span>
                    <span className="tamil text-teal-700 text-xs mt-1 leading-tight text-center">{r.tamil}</span>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Feature cards */}
        <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
          <FeatureCard
            icon={<Sun size={22} />}
            title="Muhurtham"
            tamilTitle="முகூர்த்தம்"
            href={`/muhurtham/${y}`}
            color="coral"
          />
          <FeatureCard
            icon={<Moon size={22} />}
            title="Pournami"
            tamilTitle="பௌர்ணமி"
            href="/pournami"
            color="sky"
          />
          <FeatureCard
            icon={<Calendar size={22} />}
            title="Festivals"
            tamilTitle="திருவிழாக்கள்"
            href={`/festivals/${y}`}
            color="green"
          />
          <FeatureCard
            icon={<Star size={22} />}
            title="Rasi Palan"
            tamilTitle="ராசி பலன்"
            href="/rasi-palan/mesham"
            color="pink"
          />
        </div>

        <p className="mt-10 text-center text-teal-500 text-xs">
          Panchangam calculations are approximate. Please verify with a local priest for important events.
        </p>
      </div>
    </div>
  );
}

function QuickDayLink({ label, tamilLabel, date }: { label: string; tamilLabel: string; date: Date }) {
  const yr = date.getFullYear();
  const mo = date.getMonth() + 1;
  const dy = date.getDate();
  return (
    <Link
      href={`/calendar/${yr}/${mo}/${dy}`}
      className="flex flex-col items-center justify-center rounded-xl border border-cream-dark bg-white hover:bg-teal-50 hover:border-teal-200 py-3 text-sm font-medium text-teal-700"
    >
      <span>{label}</span>
      <span className="tamil text-teal-500 text-xs">{tamilLabel}</span>
    </Link>
  );
}

function FeatureCard({
  icon, title, tamilTitle, href, color,
}: {
  icon: ReactNode; title: string; tamilTitle: string; href: string;
  color: "coral" | "sky" | "green" | "pink";
}) {
  const colors = {
    coral: "bg-coral-500 text-white",
    sky:   "bg-sky-brand text-teal-900",
    green: "bg-green-brand text-white",
    pink:  "bg-pink-brand text-teal-900",
  };
  return (
    <Link
      href={href}
      className={`rounded-2xl p-5 flex flex-col gap-3 hover:opacity-90 transition-opacity ${colors[color]}`}
    >
      {icon}
      <div>
        <p className="font-bold text-sm">{title}</p>
        <p className="tamil text-xs opacity-80">{tamilTitle}</p>
      </div>
    </Link>
  );
}
