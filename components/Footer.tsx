import Link from "next/link";

const FOOTER_LINKS = [
  {
    title: "Calendar",
    links: [
      { label: "Today", href: "/" },
      { label: "Monthly Calendar", href: `/calendar/${new Date().getFullYear()}/${new Date().getMonth() + 1}` },
      { label: "Muhurtham Dates", href: `/muhurtham/${new Date().getFullYear()}` },
    ],
  },
  {
    title: "Moon & Stars",
    links: [
      { label: "Pournami Dates", href: "/pournami" },
      { label: "Amavasai Dates", href: "/amavasai" },
      { label: "Pradosham Dates", href: "/pradosham" },
    ],
  },
  {
    title: "Festivals",
    links: [
      { label: "Tamil Festivals", href: `/festivals/${new Date().getFullYear()}` },
      { label: "TN Govt Holidays", href: `/holidays/${new Date().getFullYear()}` },
      { label: "Wedding Dates", href: `/muhurtham/${new Date().getFullYear()}` },
    ],
  },
  {
    title: "Rasi Palan",
    links: [
      { label: "Mesham", href: "/rasi-palan/mesham" },
      { label: "Rishabham", href: "/rasi-palan/rishabham" },
      { label: "All 12 Rasis", href: "/rasi-palan/mesham" },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-teal-950 text-teal-200 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10">
          {FOOTER_LINKS.map((section) => (
            <div key={section.title}>
              <h3 className="text-white font-semibold text-sm mb-3">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-teal-400 hover:text-coral-400 text-sm">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-teal-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-coral-500 flex items-center justify-center">
              <span className="text-white font-black text-base">G</span>
            </div>
            <div>
              <p className="text-white font-bold text-sm">Gradiolex Tamil Calendar</p>
              <p className="tamil text-teal-400 text-xs">தமிழ் காலண்டர் — கிரேடியோலெக்ஸ்</p>
            </div>
          </div>
          <div className="text-center sm:text-right">
            <p className="text-teal-500 text-xs">
              © {year} Gradiolex. Serving Tamil communities worldwide.
            </p>
            <p className="tamil text-teal-600 text-xs mt-1">
              உலகெங்கும் உள்ள தமிழர்களுக்காக
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
