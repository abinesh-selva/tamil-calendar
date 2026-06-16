import type { ReactNode } from "react";
import { PanchangamData, formatTime } from "@/lib/panchangam";
import { Festival } from "@/lib/festivals";
import { Sun, Moon, Clock, Star, Calendar, AlertCircle, CheckCircle, Zap } from "lucide-react";

interface Props {
  data: PanchangamData;
  festivals?: Festival[];
}

export default function PanchangamCard({ data, festivals = [] }: Props) {
  return (
    <div className="space-y-4">
      {/* Date Banner */}
      <div className="bg-teal-900 rounded-2xl p-6 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-coral-500 opacity-10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-green-brand opacity-10 rounded-full translate-y-1/2 -translate-x-1/2" />
        <div className="relative">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
            <div>
              <p className="text-teal-300 text-xs font-medium uppercase tracking-widest">Today</p>
              <h1 className="text-2xl sm:text-3xl font-bold mt-1 leading-tight">{data.gregorianDate}</h1>
            </div>
            <div className="text-right">
              <p className="tamil text-teal-200 text-sm">{data.tamilDate}</p>
              <p className="tamil text-coral-400 font-semibold">{data.tamilYearTamil} ஆண்டு</p>
              <p className="text-teal-300 text-xs mt-1">{data.paksha}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mt-3">
            <Tag label={data.vaaramTamil} sublabel={data.vaaram} color="coral" />
            <Tag label={data.tamilMonthTamil} sublabel={data.tamilMonth} color="green" />
            <Tag label={data.tamilYearTamil} sublabel={data.tamilYear} color="sky" />
          </div>
        </div>
      </div>

      {/* Festivals today */}
      {festivals.length > 0 && (
        <div className="bg-coral-50 border border-coral-100 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <Star size={18} className="text-coral-500" />
            <h2 className="font-semibold text-teal-900">Today&apos;s Festivals</h2>
          </div>
          <div className="space-y-2">
            {festivals.map((f, i) => (
              <div key={i} className="flex items-center gap-3">
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                    f.type === "major" ? "bg-coral-500 text-white" :
                    f.type === "holiday" ? "bg-teal-900 text-white" :
                    "bg-green-brand text-white"
                  }`}
                >
                  {f.type}
                </span>
                <div>
                  <p className="text-teal-900 font-medium text-sm">{f.name}</p>
                  <p className="tamil text-teal-600 text-xs">{f.tamil}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Astro Details */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <AstroItem icon={<Moon size={18} />} label="Nakshatram" labelTamil="நட்சத்திரம்" value={data.nakshatramTamil} valueSub={data.nakshatram} />
        <AstroItem icon={<Calendar size={18} />} label="Tithi" labelTamil="திதி" value={data.tithiTamil} valueSub={data.tithi} />
        <AstroItem icon={<Star size={18} />} label="Yogam" labelTamil="யோகம்" value={data.yogamTamil} valueSub={data.yogam} />
        <AstroItem icon={<Sun size={18} />} label="Sunrise" labelTamil="சூரிய உதயம்" value={formatTime(data.sunrise)} />
        <AstroItem icon={<Moon size={18} />} label="Sunset" labelTamil="சூரிய அஸ்தமனம்" value={formatTime(data.sunset)} />
        <AstroItem icon={<Calendar size={18} />} label="Tamil Date" labelTamil="தமிழ் தேதி" value={data.tamilDate} />
      </div>

      {/* Timings */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* Nalla Neram */}
        <div className="bg-green-brand/10 border border-green-brand/30 rounded-2xl p-4">
          <div className="flex items-center gap-2 mb-3">
            <CheckCircle size={18} className="text-green-brand" />
            <div>
              <p className="font-semibold text-teal-900 text-sm">Nalla Neram</p>
              <p className="tamil text-teal-600 text-xs">நல்ல நேரம்</p>
            </div>
          </div>
          <div className="space-y-1.5">
            {data.nallaNeram.map((slot, i) => (
              <div key={i} className="flex items-center gap-2">
                <Clock size={13} className="text-green-brand" />
                <span className="text-teal-900 font-medium text-sm">
                  {formatTime(slot.start)} – {formatTime(slot.end)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Bad timings */}
        <div className="space-y-3">
          <TimingBadge
            label="Raahu Kalam"
            tamilLabel="ராகு காலம்"
            slot={data.rahuKalam}
            variant="danger"
          />
          <TimingBadge
            label="Yemagandam"
            tamilLabel="யமகண்டம்"
            slot={data.yemagandam}
            variant="warning"
          />
          <TimingBadge
            label="Kuligai"
            tamilLabel="குளிகை"
            slot={data.kuligai}
            variant="muted"
          />
        </div>
      </div>
    </div>
  );
}

function Tag({ label, sublabel, color }: { label: string; sublabel?: string; color: "coral" | "green" | "sky" }) {
  const colors = {
    coral: "bg-coral-500/20 text-coral-200 border-coral-500/30",
    green: "bg-green-brand/20 text-green-200 border-green-brand/30",
    sky: "bg-sky-brand/20 text-sky-200 border-sky-brand/30",
  };
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium border tamil ${colors[color]}`}>
      {label} {sublabel && <span className="opacity-70 font-normal" style={{ fontFamily: "Outfit, sans-serif" }}>{sublabel}</span>}
    </span>
  );
}

function AstroItem({
  icon, label, labelTamil, value, valueSub,
}: {
  icon: ReactNode; label: string; labelTamil: string; value: string; valueSub?: string;
}) {
  return (
    <div className="bg-white rounded-xl p-3.5 border border-cream-dark shadow-sm">
      <div className="flex items-center gap-1.5 mb-2 text-teal-600">
        {icon}
        <div>
          <p className="text-teal-500 text-xs">{label}</p>
          <p className="tamil text-teal-400 text-xs leading-none">{labelTamil}</p>
        </div>
      </div>
      <p className="tamil text-teal-900 font-bold text-base leading-tight">{value}</p>
      {valueSub && <p className="text-teal-600 text-xs mt-0.5">{valueSub}</p>}
    </div>
  );
}

function TimingBadge({
  label, tamilLabel, slot, variant,
}: {
  label: string; tamilLabel: string; slot: { start: string; end: string }; variant: "danger" | "warning" | "muted";
}) {
  const styles = {
    danger: "bg-red-50 border-red-100 text-red-700",
    warning: "bg-orange-50 border-orange-100 text-orange-700",
    muted: "bg-gray-50 border-gray-100 text-gray-600",
  };
  const icons = {
    danger: <AlertCircle size={15} className="text-red-500 flex-shrink-0" />,
    warning: <Zap size={15} className="text-orange-500 flex-shrink-0" />,
    muted: <Clock size={15} className="text-gray-400 flex-shrink-0" />,
  };
  return (
    <div className={`flex items-center gap-2.5 border rounded-xl px-3.5 py-2.5 ${styles[variant]}`}>
      {icons[variant]}
      <div className="flex-1 min-w-0">
        <div className="flex items-baseline gap-1.5">
          <span className="font-semibold text-sm">{label}</span>
          <span className="tamil text-xs opacity-70">{tamilLabel}</span>
        </div>
        <p className="text-xs font-medium mt-0.5">
          {formatTime(slot.start)} – {formatTime(slot.end)}
        </p>
      </div>
    </div>
  );
}
