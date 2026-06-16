import { RASIS } from "@/lib/tamil-data";
import Link from "next/link";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ rasi: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { rasi } = await params;
  const rasiData = RASIS.find((r) => r.name.toLowerCase() === rasi.toLowerCase());
  return {
    title: `${rasiData?.name || rasi} Rasi Palan 2026 — Tamil Horoscope`,
    description: `Daily, weekly, monthly and yearly horoscope predictions for ${rasiData?.name || rasi} rasi in Tamil.`,
  };
}

const PLANETARY_POSITIONS_2026 = [
  { planet: "Sun", tamilName: "சூரியன்", symbol: "☀️", position: "Mithuna (Gemini)", tamilPos: "மிதுனம்" },
  { planet: "Moon", tamilName: "சந்திரன்", symbol: "🌙", position: "Varies daily", tamilPos: "தினமும் மாறும்" },
  { planet: "Mars", tamilName: "செவ்வாய்", symbol: "♂", position: "Mesha (Aries)", tamilPos: "மேஷம்" },
  { planet: "Mercury", tamilName: "புதன்", symbol: "☿", position: "Rishabha (Taurus)", tamilPos: "ரிஷபம்" },
  { planet: "Jupiter", tamilName: "குரு", symbol: "♃", position: "Mithuna (Gemini)", tamilPos: "மிதுனம்" },
  { planet: "Venus", tamilName: "சுக்கிரன்", symbol: "♀", position: "Kadakam (Cancer)", tamilPos: "கடகம்" },
  { planet: "Saturn", tamilName: "சனி", symbol: "♄", position: "Kumbam (Aquarius)", tamilPos: "கும்பம்" },
  { planet: "Rahu", tamilName: "ராகு", symbol: "☊", position: "Meenam (Pisces)", tamilPos: "மீனம்" },
  { planet: "Ketu", tamilName: "கேது", symbol: "☋", position: "Kanni (Virgo)", tamilPos: "கன்னி" },
];

const PALAN_BY_RASI: Record<string, {
  yearly: { title: string; body: string };
  monthly: string;
  weekly: string;
  lucky: { number: number; color: string; day: string; stone: string };
}> = {
  mesham: {
    yearly: {
      title: "Growth and Transformation Year",
      body: "2026 brings significant career advancement for Mesham rasi natives. Jupiter's transit through Mithuna activates your 3rd house of communication and siblings. You will find new opportunities in technology and business. Health requires attention mid-year. Family life remains harmonious. Financial gains are expected in Q2 and Q3. Avoid major investments in Q1.",
    },
    monthly: "This month favors professional decisions. Saturn's aspect on your 10th house brings discipline and reward for consistent effort. Relationships deepen. A new creative project may begin.",
    weekly: "A favorable week for career moves. Wednesday is especially auspicious. Avoid confrontations on Tuesday. Financial matters stabilize by Friday.",
    lucky: { number: 9, color: "Red", day: "Tuesday", stone: "Coral" },
  },
  rishabham: {
    yearly: {
      title: "Stability and Material Progress",
      body: "Venus rules your rasi and 2026 brings material prosperity. Career growth is steady. Jupiter in Mithuna activates your 2nd house of wealth and family speech. Relationships flourish in the second half. Health is generally good — watch digestive health. Spiritual inclinations increase.",
    },
    monthly: "Property matters get resolved. New income sources emerge. Family bonds strengthen this month.",
    weekly: "Focus on financial planning early in the week. Friday brings social opportunities.",
    lucky: { number: 6, color: "White", day: "Friday", stone: "Diamond" },
  },
  midhunam: {
    yearly: {
      title: "Personal Power Year — Jupiter in Your Sign",
      body: "2026 is a landmark year — Jupiter transits your own sign (Mithuna). This is a rare opportunity for personal growth, knowledge, and expansion. Career reaches new heights. Marriage prospects are excellent for singles. Existing relationships deepen. Health is vibrant. Travel is likely.",
    },
    monthly: "Your natural communication gifts shine. New contacts prove valuable. A mentor figure may appear.",
    weekly: "Strong week for negotiations and deals. Wednesday is your power day.",
    lucky: { number: 5, color: "Green", day: "Wednesday", stone: "Emerald" },
  },
  kadakam: {
    yearly: {
      title: "Emotional Depth and Family Focus",
      body: "Moon rules Kadakam and 2026 brings deep emotional wisdom. Family matters take center stage. Property investments made now yield long-term results. Career is stable but slow — patience required. Mother's health needs attention mid-year.",
    },
    monthly: "Home improvement and family gatherings feature prominently. Intuition is strong — trust it.",
    weekly: "Monday is your best day. Nurture close relationships this week.",
    lucky: { number: 2, color: "Silver", day: "Monday", stone: "Pearl" },
  },
  simmam: {
    yearly: {
      title: "Authority and Recognition Year",
      body: "Sun rules Simmam and 2026 illuminates your leadership potential. Career recognition is earned. A promotion or new role is possible. Love life brightens in mid-year. Creative projects thrive. Health is robust — maintain exercise routines.",
    },
    monthly: "Leadership opportunities arise at work. Social status improves. Romance may spark.",
    weekly: "Sunday is powerfully auspicious. Bold moves pay off this week.",
    lucky: { number: 1, color: "Gold", day: "Sunday", stone: "Ruby" },
  },
  kanni: {
    yearly: {
      title: "Service, Skill and Precision Year",
      body: "Mercury-ruled Kanni natives excel in analytical fields in 2026. Ketu transits your sign — a time of spiritual introspection and releasing old patterns. Career grows through skill development. Health is good but anxiety requires management. Financial discipline brings rewards.",
    },
    monthly: "Organize finances and health routines. A skill upgrade brings dividends.",
    weekly: "Detail-oriented tasks shine Wednesday. Avoid overthinking over the weekend.",
    lucky: { number: 5, color: "Blue", day: "Wednesday", stone: "Emerald" },
  },
  thulam: {
    yearly: {
      title: "Partnership and Balance Year",
      body: "Venus rules Thulam. 2026 brings harmony in partnerships — both business and personal. Marriage prospects are excellent. Legal matters resolve favorably. Career grows through collaborations. Luxury and aesthetics attract you — be mindful of overspending.",
    },
    monthly: "Partnership negotiations succeed. Social calendar fills up. Romance thrives.",
    weekly: "Friday is your day of peak energy. Joint ventures initiated now prosper.",
    lucky: { number: 6, color: "Pink", day: "Friday", stone: "Diamond" },
  },
  viruchigam: {
    yearly: {
      title: "Transformation and Hidden Power Year",
      body: "Mars rules Viruchigam. 2026 brings intense transformation. Research, investigation, and depth of understanding increase. Financial gains through inheritance or investments are possible. Relationships deepen beyond surface level. Health requires vigilance with stress management.",
    },
    monthly: "Hidden matters come to light. Trust your instincts in financial decisions.",
    weekly: "Tuesday is powerful. Avoid impulsive decisions over the weekend.",
    lucky: { number: 9, color: "Deep Red", day: "Tuesday", stone: "Coral" },
  },
  dhanusu: {
    yearly: {
      title: "Expansion, Philosophy and Travel Year",
      body: "Jupiter rules Dhanusu. 2026 brings wisdom through travel and higher learning. Career in education, law, or international fields thrives. Optimism and generosity mark your personality this year. Long-distance relationships flourish. Spiritual growth accelerates.",
    },
    monthly: "Long-distance travel or communication brings opportunity. Higher education pursuits pay off.",
    weekly: "Thursday is auspicious for new beginnings. Avoid overcommitting.",
    lucky: { number: 3, color: "Purple", day: "Thursday", stone: "Yellow Sapphire" },
  },
  makaram: {
    yearly: {
      title: "Discipline, Ambition and Achievement Year",
      body: "Saturn rules Makaram. Sade Sati effects ease for many natives in 2026. Hard work from previous years begins to bear fruit. Career achievements are recognized. Authority and respect increase. Health is stable — maintain routine checkups.",
    },
    monthly: "Professional goals come within reach. Structure and planning yield dividends.",
    weekly: "Saturday favors disciplined action. Slow and steady wins this week.",
    lucky: { number: 8, color: "Black/Blue", day: "Saturday", stone: "Blue Sapphire" },
  },
  kumbam: {
    yearly: {
      title: "Innovation, Technology and Freedom Year",
      body: "Saturn in your sign continues through 2026. A time of hard lessons and ultimate liberation. Technology and innovation fields thrive. Friendships and networks prove valuable. Spiritual awakening is possible. Unconventional paths lead to success.",
    },
    monthly: "Community involvement rewards you. A technology-based opportunity emerges.",
    weekly: "Saturday is strong. Networking mid-week opens doors.",
    lucky: { number: 8, color: "Turquoise", day: "Saturday", stone: "Amethyst" },
  },
  meenam: {
    yearly: {
      title: "Intuition, Creativity and Spiritual Year",
      body: "Jupiter rules Meenam. Rahu transits your sign in 2026 — expect sudden changes and foreign connections. Creative and artistic endeavors flourish. Spiritual wisdom deepens. Career in arts, healing, or spiritual fields grows. Dreams carry important messages.",
    },
    monthly: "Imagination is heightened. Creative projects gain recognition. Spiritual practices deepen.",
    weekly: "Thursday is your peak day. Artistic pursuits shine through the weekend.",
    lucky: { number: 3, color: "Sea Green", day: "Thursday", stone: "Yellow Sapphire" },
  },
};

export default async function RasiPalanPage({ params }: Props) {
  const { rasi } = await params;
  const rasiData = RASIS.find((r) => r.name.toLowerCase() === rasi.toLowerCase()) || RASIS[0];
  const palan = PALAN_BY_RASI[rasiData.name.toLowerCase()] || PALAN_BY_RASI["mesham"];

  return (
    <div className="leaf-bg min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-teal-600 mb-6">
          <Link href="/" className="hover:text-coral-500">Home</Link>
          <span>›</span>
          <span className="text-teal-900 font-medium">Rasi Palan — {rasiData.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Rasi selector */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-cream-dark shadow-sm overflow-hidden sticky top-20">
              <div className="bg-teal-900 px-4 py-3">
                <h2 className="text-white font-bold text-sm">Select Rasi</h2>
                <p className="tamil text-teal-300 text-xs">ராசி தேர்வு</p>
              </div>
              <div className="py-2">
                {RASIS.map((r) => (
                  <Link
                    key={r.index}
                    href={`/rasi-palan/${r.name.toLowerCase()}`}
                    className={`flex items-center gap-2.5 px-4 py-2.5 hover:bg-cream transition-colors ${
                      r.index === rasiData.index ? "bg-coral-50 border-r-2 border-coral-500" : ""
                    }`}
                  >
                    <span className="text-lg">{r.symbol}</span>
                    <div>
                      <p className={`text-sm font-medium ${r.index === rasiData.index ? "text-coral-600" : "text-teal-900"}`}>
                        {r.name}
                      </p>
                      <p className="tamil text-teal-500 text-xs">{r.tamil}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Main content */}
          <div className="lg:col-span-3 space-y-4">
            {/* Header */}
            <div className="bg-teal-900 rounded-2xl p-6 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 text-8xl opacity-10 translate-x-4 -translate-y-2">{rasiData.symbol}</div>
              <div className="relative">
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-4xl">{rasiData.symbol}</span>
                  <div>
                    <h1 className="text-2xl font-black">{rasiData.name}</h1>
                    <p className="tamil text-teal-300">{rasiData.tamil}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2 mt-3">
                  <span className="bg-teal-800 text-teal-200 px-3 py-1 rounded-full text-xs">
                    Lord: {rasiData.lord}
                  </span>
                  <span className="bg-teal-800 tamil text-teal-200 px-3 py-1 rounded-full text-xs">
                    {rasiData.tamilLord}
                  </span>
                </div>
              </div>
            </div>

            {/* Yearly */}
            <div className="bg-white rounded-2xl border border-cream-dark shadow-sm p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-8 h-8 rounded-lg bg-coral-500 text-white flex items-center justify-center text-xs font-bold">Y</span>
                <div>
                  <h2 className="text-teal-900 font-bold">Yearly Palan 2026</h2>
                  <p className="tamil text-teal-500 text-xs">ஆண்டு பலன் 2026</p>
                </div>
              </div>
              <h3 className="text-coral-600 font-semibold mb-2">{palan.yearly.title}</h3>
              <p className="text-teal-700 text-sm leading-relaxed">{palan.yearly.body}</p>
            </div>

            {/* Monthly */}
            <div className="bg-white rounded-2xl border border-cream-dark shadow-sm p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-8 h-8 rounded-lg bg-green-brand text-white flex items-center justify-center text-xs font-bold">M</span>
                <div>
                  <h2 className="text-teal-900 font-bold">Monthly Palan — June 2026</h2>
                  <p className="tamil text-teal-500 text-xs">மாத பலன் — ஆனி 2026</p>
                </div>
              </div>
              <p className="text-teal-700 text-sm leading-relaxed">{palan.monthly}</p>
            </div>

            {/* Weekly */}
            <div className="bg-white rounded-2xl border border-cream-dark shadow-sm p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-8 h-8 rounded-lg bg-sky-brand text-teal-900 flex items-center justify-center text-xs font-bold">W</span>
                <div>
                  <h2 className="text-teal-900 font-bold">Weekly Palan</h2>
                  <p className="tamil text-teal-500 text-xs">வார பலன்</p>
                </div>
              </div>
              <p className="text-teal-700 text-sm leading-relaxed">{palan.weekly}</p>
            </div>

            {/* Lucky */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <LuckyCard label="Lucky Number" tamilLabel="அதிர்ஷ்ட எண்" value={palan.lucky.number.toString()} />
              <LuckyCard label="Lucky Color" tamilLabel="அதிர்ஷ்ட நிறம்" value={palan.lucky.color} />
              <LuckyCard label="Lucky Day" tamilLabel="அதிர்ஷ்ட நாள்" value={palan.lucky.day} />
              <LuckyCard label="Lucky Stone" tamilLabel="ரத்தினக்கல்" value={palan.lucky.stone} />
            </div>

            {/* Planetary positions */}
            <div className="bg-white rounded-2xl border border-cream-dark shadow-sm overflow-hidden">
              <div className="px-5 py-3 bg-cream border-b border-cream-dark">
                <h2 className="text-teal-900 font-bold">Current Planetary Positions</h2>
                <p className="tamil text-teal-500 text-xs">கோள்களின் நிலைமை</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-cream-dark">
                {PLANETARY_POSITIONS_2026.map((p) => (
                  <div key={p.planet} className="px-4 py-3 flex items-center gap-3">
                    <span className="text-xl">{p.symbol}</span>
                    <div>
                      <p className="text-teal-900 font-semibold text-sm">{p.planet}</p>
                      <p className="tamil text-teal-500 text-xs">{p.tamilName}</p>
                      <p className="text-teal-600 text-xs">{p.position}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LuckyCard({ label, tamilLabel, value }: { label: string; tamilLabel: string; value: string }) {
  return (
    <div className="bg-cream rounded-xl border border-cream-dark p-3.5 text-center">
      <p className="text-teal-500 text-xs">{label}</p>
      <p className="tamil text-teal-400 text-xs">{tamilLabel}</p>
      <p className="text-teal-900 font-bold text-base mt-1">{value}</p>
    </div>
  );
}
