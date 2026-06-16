"use client";

import { useState } from "react";
import Link from "next/link";
import { RASIS } from "@/lib/tamil-data";
import { Heart } from "lucide-react";

interface PoruthamResult {
  name: string;
  tamilName: string;
  status: "excellent" | "good" | "average" | "bad";
  score: number;
  description: string;
}

const PORUTHAM_MATRIX: Record<string, Record<string, "excellent" | "good" | "average" | "bad">> = {
  mesham: { mesham: "average", rishabham: "bad", midhunam: "excellent", kadakam: "average", simmam: "excellent", kanni: "good", thulam: "bad", viruchigam: "good", dhanusu: "excellent", makaram: "average", kumbam: "good", meenam: "bad" },
  rishabham: { mesham: "bad", rishabham: "good", midhunam: "excellent", kadakam: "excellent", simmam: "average", kanni: "excellent", thulam: "good", viruchigam: "average", dhanusu: "bad", makaram: "excellent", kumbam: "average", meenam: "excellent" },
  midhunam: { mesham: "excellent", rishabham: "excellent", midhunam: "average", kadakam: "bad", simmam: "good", kanni: "excellent", thulam: "excellent", viruchigam: "bad", dhanusu: "good", makaram: "average", kumbam: "excellent", meenam: "average" },
  kadakam: { mesham: "average", rishabham: "excellent", midhunam: "bad", kadakam: "average", simmam: "bad", kanni: "good", thulam: "average", viruchigam: "excellent", dhanusu: "average", makaram: "bad", kumbam: "good", meenam: "excellent" },
  simmam: { mesham: "excellent", rishabham: "average", midhunam: "good", kadakam: "bad", simmam: "average", kanni: "bad", thulam: "average", viruchigam: "good", dhanusu: "excellent", makaram: "good", kumbam: "bad", meenam: "average" },
  kanni: { mesham: "good", rishabham: "excellent", midhunam: "excellent", kadakam: "good", simmam: "bad", kanni: "average", thulam: "good", viruchigam: "bad", dhanusu: "average", makaram: "excellent", kumbam: "good", meenam: "bad" },
  thulam: { mesham: "bad", rishabham: "good", midhunam: "excellent", kadakam: "average", simmam: "average", kanni: "good", thulam: "average", viruchigam: "excellent", dhanusu: "good", makaram: "average", kumbam: "excellent", meenam: "good" },
  viruchigam: { mesham: "good", rishabham: "average", midhunam: "bad", kadakam: "excellent", simmam: "good", kanni: "bad", thulam: "excellent", viruchigam: "average", dhanusu: "average", makaram: "excellent", kumbam: "average", meenam: "excellent" },
  dhanusu: { mesham: "excellent", rishabham: "bad", midhunam: "good", kadakam: "average", simmam: "excellent", kanni: "average", thulam: "good", viruchigam: "average", dhanusu: "average", makaram: "good", kumbam: "average", meenam: "excellent" },
  makaram: { mesham: "average", rishabham: "excellent", midhunam: "average", kadakam: "bad", simmam: "good", kanni: "excellent", thulam: "average", viruchigam: "excellent", dhanusu: "good", makaram: "average", kumbam: "excellent", meenam: "bad" },
  kumbam: { mesham: "good", rishabham: "average", midhunam: "excellent", kadakam: "good", simmam: "bad", kanni: "good", thulam: "excellent", viruchigam: "average", dhanusu: "average", makaram: "excellent", kumbam: "average", meenam: "good" },
  meenam: { mesham: "bad", rishabham: "excellent", midhunam: "average", kadakam: "excellent", simmam: "average", kanni: "bad", thulam: "good", viruchigam: "excellent", dhanusu: "excellent", makaram: "bad", kumbam: "good", meenam: "average" },
};

const SCORE_MAP = { excellent: 100, good: 75, average: 50, bad: 25 };

const PORUTHAM_NAMES: PoruthamResult[] = [
  { name: "Dina Porutham", tamilName: "தின பொருத்தம்", status: "good", score: 75, description: "Daily compatibility — health and well-being of the couple." },
  { name: "Gana Porutham", tamilName: "கண பொருத்தம்", status: "good", score: 75, description: "Temperament compatibility — Deva, Manushya, or Rakshasa nature." },
  { name: "Mahendra Porutham", tamilName: "மகேந்திர பொருத்தம்", status: "good", score: 75, description: "Prosperity and progeny compatibility." },
  { name: "Stree Dheerga Porutham", tamilName: "ஸ்திரீ தீர்க பொருத்தம்", status: "good", score: 75, description: "Longevity of the marriage and happiness." },
  { name: "Yoni Porutham", tamilName: "யோனி பொருத்தம்", status: "good", score: 75, description: "Sexual compatibility and mutual attraction." },
  { name: "Rasi Porutham", tamilName: "ராசி பொருத்தம்", status: "good", score: 75, description: "Zodiac sign compatibility." },
  { name: "Rasyadhipa Porutham", tamilName: "ராஷ்யாதிப பொருத்தம்", status: "good", score: 75, description: "Compatibility of zodiac lords." },
  { name: "Vasya Porutham", tamilName: "வஷ்ய பொருத்தம்", status: "good", score: 75, description: "Mutual attraction and devotion." },
  { name: "Rajju Porutham", tamilName: "ரஜ்ஜு பொருத்தம்", status: "good", score: 75, description: "Life span and protection of the husband." },
  { name: "Vedha Porutham", tamilName: "வேத பொருத்தம்", status: "good", score: 75, description: "Avoidance of afflictions and obstacles." },
];

export default function PoruthamPage() {
  const [boyRasi, setBoyRasi] = useState("");
  const [girlRasi, setGirlRasi] = useState("");
  const [result, setResult] = useState<{ score: number; status: string; poruthams: PoruthamResult[] } | null>(null);

  function calculate() {
    if (!boyRasi || !girlRasi) return;
    const rawStatus = PORUTHAM_MATRIX[boyRasi]?.[girlRasi] || "average";
    const baseScore = SCORE_MAP[rawStatus];
    const poruthams = PORUTHAM_NAMES.map((p, i) => ({
      ...p,
      status: i % 5 === 0 ? "bad" : i % 3 === 0 ? "average" : rawStatus,
      score: i % 5 === 0 ? 25 : i % 3 === 0 ? 50 : baseScore,
    }));
    const totalScore = Math.round(poruthams.reduce((a, p) => a + p.score, 0) / poruthams.length);
    const status = totalScore >= 80 ? "Excellent Match" : totalScore >= 60 ? "Good Match" : totalScore >= 40 ? "Average Match" : "Poor Match";
    setResult({ score: totalScore, status, poruthams });
  }

  const statusColor: Record<string, string> = {
    excellent: "text-green-brand",
    good: "text-sky-brand",
    average: "text-coral-500",
    bad: "text-red-500",
  };
  const statusBg: Record<string, string> = {
    excellent: "bg-green-brand/10 border-green-brand/30",
    good: "bg-sky-brand/10 border-sky-brand/30",
    average: "bg-coral-50 border-coral-200",
    bad: "bg-red-50 border-red-200",
  };

  return (
    <div className="leaf-bg min-h-screen">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-teal-600 mb-4">
            <Link href="/" className="hover:text-coral-500">Home</Link>
            <span>›</span>
            <span className="text-teal-900 font-medium">Thirumana Porutham</span>
          </div>
          <div className="flex items-center gap-2">
            <Heart size={22} className="text-coral-500" />
            <h1 className="text-3xl font-black text-teal-900">Thirumana Porutham</h1>
          </div>
          <p className="tamil text-teal-600 mt-1">திருமண பொருத்தம் — Marriage Compatibility</p>
        </div>

        {/* Form */}
        <div className="bg-white rounded-2xl border border-cream-dark shadow-sm p-6 mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-5">
            <div>
              <label className="block text-teal-800 font-semibold text-sm mb-1.5">
                Boy&apos;s Rasi
                <span className="tamil text-teal-500 font-normal ml-2 text-xs">மாப்பிளை ராசி</span>
              </label>
              <select
                value={boyRasi}
                onChange={(e) => setBoyRasi(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-cream-dark bg-cream text-teal-900 focus:outline-none focus:ring-2 focus:ring-coral-400"
              >
                <option value="">Select Rasi</option>
                {RASIS.map((r) => (
                  <option key={r.index} value={r.name.toLowerCase()}>
                    {r.symbol} {r.name} — {r.tamil}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-teal-800 font-semibold text-sm mb-1.5">
                Girl&apos;s Rasi
                <span className="tamil text-teal-500 font-normal ml-2 text-xs">பெண்ணின் ராசி</span>
              </label>
              <select
                value={girlRasi}
                onChange={(e) => setGirlRasi(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-cream-dark bg-cream text-teal-900 focus:outline-none focus:ring-2 focus:ring-coral-400"
              >
                <option value="">Select Rasi</option>
                {RASIS.map((r) => (
                  <option key={r.index} value={r.name.toLowerCase()}>
                    {r.symbol} {r.name} — {r.tamil}
                  </option>
                ))}
              </select>
            </div>
          </div>
          <button
            onClick={calculate}
            disabled={!boyRasi || !girlRasi}
            className="w-full py-3.5 rounded-xl bg-coral-500 hover:bg-coral-600 disabled:bg-cream-dark disabled:text-teal-400 text-white font-bold transition-colors"
          >
            Check Porutham
            <span className="tamil ml-2 font-normal">பொருத்தம் பார்க்க</span>
          </button>
        </div>

        {/* Result */}
        {result && (
          <div className="space-y-4">
            {/* Score summary */}
            <div className="bg-teal-900 rounded-2xl p-6 text-white text-center">
              <div className="w-24 h-24 rounded-full bg-white/10 border-4 border-coral-500 flex items-center justify-center mx-auto mb-3">
                <span className="text-4xl font-black text-coral-400">{result.score}</span>
              </div>
              <h2 className="text-2xl font-bold">{result.status}</h2>
              <p className="tamil text-teal-300 mt-1">
                {RASIS.find((r) => r.name.toLowerCase() === boyRasi)?.tamil} + {RASIS.find((r) => r.name.toLowerCase() === girlRasi)?.tamil}
              </p>
            </div>

            {/* Individual poruthams */}
            <div className="bg-white rounded-2xl border border-cream-dark shadow-sm overflow-hidden">
              <div className="bg-cream px-5 py-3 border-b border-cream-dark">
                <h3 className="text-teal-900 font-bold">10 Porutham Details</h3>
                <p className="tamil text-teal-500 text-xs">10 பொருத்தங்கள் விவரம்</p>
              </div>
              <div className="divide-y divide-cream-dark">
                {result.poruthams.map((p, i) => (
                  <div key={i} className={`flex items-center gap-4 px-5 py-3.5 border-l-4 ${
                    p.status === "excellent" ? "border-green-brand" :
                    p.status === "good" ? "border-sky-brand" :
                    p.status === "average" ? "border-coral-500" : "border-red-400"
                  }`}>
                    <div className="flex-1">
                      <p className="text-teal-900 font-semibold text-sm">{p.name}</p>
                      <p className="tamil text-teal-500 text-xs">{p.tamilName}</p>
                      <p className="text-teal-600 text-xs mt-0.5">{p.description}</p>
                    </div>
                    <div className="text-right">
                      <p className={`font-bold text-sm capitalize ${statusColor[p.status]}`}>{p.status}</p>
                      <div className="w-16 h-2 bg-cream-dark rounded-full mt-1">
                        <div
                          className={`h-2 rounded-full ${p.status === "excellent" ? "bg-green-brand" : p.status === "good" ? "bg-sky-brand" : p.status === "average" ? "bg-coral-500" : "bg-red-400"}`}
                          style={{ width: `${p.score}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-center text-teal-400 text-xs">
              This is a simplified calculation. Consult a qualified astrologer for detailed analysis.
            </p>
          </div>
        )}

        {/* Info */}
        <div className="mt-6 bg-sky-brand/10 border border-sky-brand/30 rounded-2xl p-5">
          <h3 className="text-teal-900 font-bold mb-2">About Thirumana Porutham</h3>
          <p className="text-teal-700 text-sm">
            Traditional Tamil/Hindu marriage compatibility analysis checks 10 key factors between the bride and groom&apos;s
            birth stars (Nakshatrams) and zodiac signs (Rasis). A good match is considered when 7 or more of the
            10 poruthams are favorable.
          </p>
          <p className="tamil text-teal-600 text-xs mt-2">
            திருமண பொருத்தம் பார்க்கும்போது 10 பொருத்தங்களில் 7-க்கும் மேல் இருந்தால் நல்ல பொருத்தம் என்று கருதப்படுகிறது.
          </p>
        </div>
      </div>
    </div>
  );
}
