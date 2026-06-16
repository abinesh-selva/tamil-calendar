"use client";

import { useState } from "react";
import Link from "next/link";

const NUMEROLOGY_MEANINGS: Record<number, { title: string; meaning: string; tamilMeaning: string }> = {
  1: { title: "The Leader", meaning: "Independence, ambition, originality and strong will. Natural born leader with great initiative.", tamilMeaning: "தலைமை, சுதந்திரம், துணிச்சல். இயற்கையான தலைவர் குணம்." },
  2: { title: "The Diplomat", meaning: "Cooperation, sensitivity, balance and harmony. Excellent mediator and partner.", tamilMeaning: "ஒத்துழைப்பு, சமநிலை, உணர்திறன். சிறந்த அமைதியாளர்." },
  3: { title: "The Creative", meaning: "Creativity, expression, joy and social nature. Artistic talent and enthusiasm.", tamilMeaning: "படைப்பாற்றல், வெளிப்பாடு, மகிழ்ச்சி. கலை திறமை." },
  4: { title: "The Builder", meaning: "Hard work, stability, discipline and dependability. Solid foundation builder.", tamilMeaning: "கடின உழைப்பு, ஸ்திரம், ஒழுக்கம். வலுவான அடித்தளம்." },
  5: { title: "The Adventurer", meaning: "Freedom, change, adventure and versatility. Quick thinking and adaptable.", tamilMeaning: "சுதந்திரம், மாற்றம், சாகசம். வேகமான சிந்தனை." },
  6: { title: "The Nurturer", meaning: "Responsibility, love, family and service. Caring and compassionate nature.", tamilMeaning: "பொறுப்பு, அன்பு, குடும்பம். அக்கறை மிக்க குணம்." },
  7: { title: "The Seeker", meaning: "Analysis, introspection, spirituality and wisdom. Deep thinker and researcher.", tamilMeaning: "ஆராய்ச்சி, ஆன்மீகம், ஞானம். ஆழ்ந்த சிந்தனையாளர்." },
  8: { title: "The Executive", meaning: "Power, authority, success and material achievement. Business minded and ambitious.", tamilMeaning: "அதிகாரம், வெற்றி, சாதனை. வணிக மனப்பான்மை." },
  9: { title: "The Humanitarian", meaning: "Compassion, idealism, universality and completion. Selfless service to humanity.", tamilMeaning: "கருணை, இலட்சியம், மனித நேயம். தன்னலமற்ற சேவை." },
  11: { title: "The Visionary (Master 11)", meaning: "Intuition, illumination and spiritual insight. Highly sensitive and inspirational.", tamilMeaning: "உள்ளுணர்வு, வெளிச்சம், ஆன்மீக பார்வை." },
  22: { title: "The Master Builder (Master 22)", meaning: "Master builder of dreams into reality. Practical idealism on a large scale.", tamilMeaning: "கனவுகளை நனவாக்கும் மாஸ்டர் பில்டர்." },
  33: { title: "The Master Teacher (Master 33)", meaning: "Universal compassion and healing. Master teacher uplifting humanity.", tamilMeaning: "உலகளாவிய கருணை. மனிதகுலத்தை மேம்படுத்தும் குரு." },
};

function reduceToSingleDigit(n: number): number {
  if (n === 11 || n === 22 || n === 33) return n;
  if (n < 10) return n;
  return reduceToSingleDigit(String(n).split("").reduce((a, b) => a + parseInt(b), 0));
}

function getLifePathNumber(dateStr: string): number | null {
  if (!dateStr) return null;
  const parts = dateStr.split("-");
  if (parts.length !== 3) return null;
  const digits = parts.join("").split("").map(Number);
  const sum = digits.reduce((a, b) => a + b, 0);
  return reduceToSingleDigit(sum);
}

function getNameNumber(name: string): number {
  const PYTHAGOREAN: Record<string, number> = {
    a: 1, b: 2, c: 3, d: 4, e: 5, f: 6, g: 7, h: 8, i: 9,
    j: 1, k: 2, l: 3, m: 4, n: 5, o: 6, p: 7, q: 8, r: 9,
    s: 1, t: 2, u: 3, v: 4, w: 5, x: 6, y: 7, z: 8,
  };
  const sum = name.toLowerCase().replace(/\s/g, "").split("").reduce((a, c) => a + (PYTHAGOREAN[c] || 0), 0);
  return reduceToSingleDigit(sum);
}

export default function NumerologyPage() {
  const [dob, setDob] = useState("");
  const [name, setName] = useState("");

  const lifePathNum = getLifePathNumber(dob);
  const nameNum = name.trim() ? getNameNumber(name) : null;
  const lifePathMeaning = lifePathNum ? NUMEROLOGY_MEANINGS[lifePathNum] : null;
  const nameMeaning = nameNum ? NUMEROLOGY_MEANINGS[nameNum] : null;

  return (
    <div className="leaf-bg min-h-screen">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-2 text-sm text-teal-600 mb-4">
            <Link href="/" className="hover:text-coral-500">Home</Link>
            <span>›</span>
            <span className="text-teal-900 font-medium">Numerology Calculator</span>
          </div>
          <h1 className="text-3xl font-black text-teal-900">Numerology</h1>
          <p className="tamil text-teal-600 mt-1">எண் கணிதம்</p>
        </div>

        {/* Input form */}
        <div className="bg-white rounded-2xl border border-cream-dark shadow-sm p-6 mb-6">
          <div className="space-y-4">
            <div>
              <label className="block text-teal-800 font-semibold text-sm mb-1.5">
                Date of Birth
                <span className="tamil text-teal-500 font-normal ml-2 text-xs">பிறந்த தேதி</span>
              </label>
              <input
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-cream-dark bg-cream focus:outline-none focus:ring-2 focus:ring-coral-400 focus:border-transparent text-teal-900"
              />
            </div>
            <div>
              <label className="block text-teal-800 font-semibold text-sm mb-1.5">
                Full Name (optional)
                <span className="tamil text-teal-500 font-normal ml-2 text-xs">முழு பெயர்</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full px-4 py-3 rounded-xl border border-cream-dark bg-cream focus:outline-none focus:ring-2 focus:ring-coral-400 focus:border-transparent text-teal-900 placeholder:text-teal-400"
              />
            </div>
          </div>
        </div>

        {/* Results */}
        {lifePathNum && lifePathMeaning && (
          <div className="bg-white rounded-2xl border border-cream-dark shadow-sm overflow-hidden mb-4">
            <div className="bg-teal-900 px-5 py-3">
              <h2 className="text-white font-bold">Life Path Number</h2>
              <p className="tamil text-teal-300 text-xs">ஆயுள் பாதை எண்</p>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-2xl bg-coral-500 flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-black text-3xl">{lifePathNum}</span>
                </div>
                <div>
                  <h3 className="text-teal-900 font-bold text-lg">{lifePathMeaning.title}</h3>
                  <p className="text-teal-600 text-sm">{lifePathMeaning.meaning}</p>
                </div>
              </div>
              <div className="bg-coral-50 border border-coral-100 rounded-xl p-4">
                <p className="tamil text-teal-700 text-sm">{lifePathMeaning.tamilMeaning}</p>
              </div>
            </div>
          </div>
        )}

        {nameNum && nameMeaning && (
          <div className="bg-white rounded-2xl border border-cream-dark shadow-sm overflow-hidden mb-4">
            <div className="bg-green-brand px-5 py-3">
              <h2 className="text-white font-bold">Name Number</h2>
              <p className="tamil text-white/70 text-xs">பெயர் எண்</p>
            </div>
            <div className="p-5">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 rounded-2xl bg-green-brand flex items-center justify-center flex-shrink-0">
                  <span className="text-white font-black text-3xl">{nameNum}</span>
                </div>
                <div>
                  <h3 className="text-teal-900 font-bold text-lg">{nameMeaning.title}</h3>
                  <p className="text-teal-600 text-sm">{nameMeaning.meaning}</p>
                </div>
              </div>
              <div className="bg-green-brand/10 border border-green-brand/30 rounded-xl p-4">
                <p className="tamil text-teal-700 text-sm">{nameMeaning.tamilMeaning}</p>
              </div>
            </div>
          </div>
        )}

        {/* Number meanings table */}
        <div className="bg-white rounded-2xl border border-cream-dark shadow-sm overflow-hidden">
          <div className="bg-cream px-5 py-3 border-b border-cream-dark">
            <h2 className="text-teal-900 font-bold">All Numerology Numbers</h2>
            <p className="tamil text-teal-500 text-xs">அனைத்து எண்களும்</p>
          </div>
          <div className="divide-y divide-cream-dark">
            {Object.entries(NUMEROLOGY_MEANINGS).slice(0, 9).map(([num, data]) => (
              <div key={num} className="flex items-start gap-4 px-5 py-3.5">
                <div className="w-9 h-9 rounded-xl bg-cream-dark flex items-center justify-center flex-shrink-0">
                  <span className="text-teal-900 font-black text-sm">{num}</span>
                </div>
                <div>
                  <p className="text-teal-900 font-semibold text-sm">{data.title}</p>
                  <p className="tamil text-teal-500 text-xs mt-0.5">{data.tamilMeaning.split(".")[0]}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
