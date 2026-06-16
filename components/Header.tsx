"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

const NAV_ITEMS = [
  {
    label: "Calendar",
    tamilLabel: "காலண்டர்",
    href: "/",
    children: [
      { label: "Today", tamil: "இன்று", href: "/" },
      { label: "Monthly View", tamil: "மாதாந்திரம்", href: `/calendar/${new Date().getFullYear()}/${new Date().getMonth() + 1}` },
    ],
  },
  {
    label: "Auspicious Dates",
    tamilLabel: "நல்ல நாட்கள்",
    href: `/muhurtham/${new Date().getFullYear()}`,
    children: [
      { label: "Muhurtham", tamil: "முகூர்த்தம்", href: `/muhurtham/${new Date().getFullYear()}` },
      { label: "Wedding Dates", tamil: "திருமண நாட்கள்", href: `/muhurtham/${new Date().getFullYear()}` },
    ],
  },
  {
    label: "Moon Phases",
    tamilLabel: "சந்திர கலைகள்",
    href: "/pournami",
    children: [
      { label: "Pournami", tamil: "பௌர்ணமி", href: "/pournami" },
      { label: "Amavasai", tamil: "அமாவாசை", href: "/amavasai" },
      { label: "Pradosham", tamil: "பிரதோஷம்", href: "/pradosham" },
    ],
  },
  {
    label: "Festivals",
    tamilLabel: "திருவிழாக்கள்",
    href: `/festivals/${new Date().getFullYear()}`,
    children: [
      { label: "Tamil Festivals", tamil: "தமிழ் திருவிழாக்கள்", href: `/festivals/${new Date().getFullYear()}` },
      { label: "TN Govt Holidays", tamil: "அரசு விடுமுறைகள்", href: `/holidays/${new Date().getFullYear()}` },
    ],
  },
  {
    label: "Rasi Palan",
    tamilLabel: "ராசி பலன்",
    href: "/rasi-palan/mesham",
    children: [
      { label: "Mesham", tamil: "மேஷம்", href: "/rasi-palan/mesham" },
      { label: "Rishabham", tamil: "ரிஷபம்", href: "/rasi-palan/rishabham" },
      { label: "Midhunam", tamil: "மிதுனம்", href: "/rasi-palan/midhunam" },
      { label: "All Rasis", tamil: "அனைத்து ராசிகள்", href: "/rasi-palan/mesham" },
    ],
  },
  {
    label: "Tools",
    tamilLabel: "கணிப்பீடுகள்",
    href: "/tools/numerology",
    children: [
      { label: "Numerology", tamil: "எண் கணிதம்", href: "/tools/numerology" },
      { label: "Porutham", tamil: "பொருத்தம்", href: "/tools/porutham" },
    ],
  },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 bg-teal-900 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-9 h-9 rounded-xl bg-coral-500 flex items-center justify-center flex-shrink-0 group-hover:bg-coral-400">
              <span className="text-white font-black text-lg leading-none">G</span>
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-white font-bold text-lg tracking-tight">Gradiolex</span>
              <span className="text-teal-100 text-xs tamil">தமிழ் காலண்டர்</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => setOpenDropdown(item.label)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <Link
                  href={item.href}
                  className="flex items-center gap-1 px-3 py-2 rounded-lg text-teal-100 hover:text-white hover:bg-teal-800 text-sm font-medium"
                >
                  {item.label}
                  {item.children && <ChevronDown size={14} />}
                </Link>
                {item.children && openDropdown === item.label && (
                  <div className="absolute top-full left-0 mt-1 w-48 bg-white rounded-xl shadow-xl border border-teal-100 py-2 z-50">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className="flex items-center justify-between px-4 py-2.5 hover:bg-cream text-teal-900 text-sm"
                      >
                        <span>{child.label}</span>
                        <span className="tamil text-xs text-teal-600">{child.tamil}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          {/* Right — Indian time */}
          <div className="hidden lg:flex items-center gap-3">
            <div className="text-right">
              <p className="text-teal-300 text-xs">Indian Standard Time</p>
              <LiveTime />
            </div>
          </div>

          {/* Mobile burger */}
          <button
            className="lg:hidden p-2 rounded-lg text-teal-100 hover:bg-teal-800"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-teal-900 border-t border-teal-800 py-3 px-4 space-y-1">
          {NAV_ITEMS.map((item) => (
            <div key={item.label}>
              <p className="text-teal-400 text-xs font-semibold uppercase tracking-wider px-2 py-1">
                {item.label}
              </p>
              {item.children?.map((child) => (
                <Link
                  key={child.label}
                  href={child.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between px-3 py-2 rounded-lg text-teal-100 hover:bg-teal-800 text-sm"
                >
                  <span>{child.label}</span>
                  <span className="tamil text-xs text-teal-400">{child.tamil}</span>
                </Link>
              ))}
            </div>
          ))}
        </div>
      )}
    </header>
  );
}

function LiveTime() {
  const [time, setTime] = useState(() =>
    new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })
  );

  useEffect(() => {
    const id = setInterval(() => {
      setTime(new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" }));
    }, 30000);
    return () => clearInterval(id);
  }, []);

  return <p className="text-white text-sm font-semibold">{time}</p>;
}
