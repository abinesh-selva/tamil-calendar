import type { ReactNode } from "react";
import {
  PanchangamData,
  formatTime,
  getDayOfYear,
  getAyanam,
  getRutu,
  getSeason,
  getSoolam,
  getHijriDate,
  getMiniRasiPalan,
  getTamilMonthIndex,
} from "@/lib/panchangam";
import { RASIS } from "@/lib/tamil-data";
import { NAKSHATRAMS } from "@/lib/tamil-data";
import { Festival } from "@/lib/festivals";

interface Props {
  data: PanchangamData;
  festivals?: Festival[];
}

const MONTHS_SHORT = ["JAN","FEB","MAR","APR","MAY","JUN","JUL","AUG","SEP","OCT","NOV","DEC"];
const WEEKDAYS_SHORT = ["SUN","MON","TUE","WED","THU","FRI","SAT"];
const PAKSHA_TAMIL: Record<string, string> = {
  "Shukla Paksha": "வளர்பிறை",
  "Krishna Paksha": "தேய்பிறை",
};

// Approximate Saka era year (Gregorian - 78, adjusted for April start)
function getSakaYear(date: Date): number {
  const m = date.getMonth() + 1;
  return m >= 4 ? date.getFullYear() - 78 : date.getFullYear() - 79;
}

// Approximate lagna (ascendant) shifts every ~2 hours
function getMoolaLagnam(date: Date): string {
  const hour = date.getHours();
  const LAGNAMS = ["மேஷம்","ரிஷபம்","மிதுனம்","கடகம்","சிம்மம்","கன்னி",
                   "துலாம்","விருச்சிகம்","தனுசு","மகரம்","கும்பம்","மீனம்"];
  return LAGNAMS[Math.floor(hour / 2) % 12];
}

export default function TraditionalCalendarView({ data, festivals = [] }: Props) {
  const date = data.date;
  const d = date.getDate();
  const m = date.getMonth();
  const y = date.getFullYear();
  const yShort = y.toString(); // or slice(-2)
  const wd = date.getDay();

  const dayOfYear  = getDayOfYear(date);
  const ayanam     = getAyanam(date);
  const rutu       = getRutu(getTamilMonthIndex(date));
  const season     = getSeason(getTamilMonthIndex(date));
  const soolam     = getSoolam(wd);
  const hijri      = getHijriDate(date);
  const miniPalan  = getMiniRasiPalan(date);
  const sakaYear   = getSakaYear(date);
  const moonSymbol = data.paksha === "Shukla Paksha" ? "🌙" : "🌑";
  const pakshaTamil = PAKSHA_TAMIL[data.paksha] || "வளர்பிறை";
  const naksharChar = NAKSHATRAMS.find(n => n.name === data.nakshatram)?.char || "";

  return (
    <div className="flex justify-center overflow-x-auto -mx-1 px-1 py-4">
    {/* Fixed width to ensure print layout doesn't wrap awkwardly on small screens */}
    <div id="trad-calendar-card" className="bg-white border-[3px] border-black p-1 font-tamil text-sm select-none w-[640px] shrink-0 text-black">

      {/* Outer border mimicking print bleed line */}
      <div className="border border-black p-0.5">
        
        {/* ── 1. TOP ROW: Large Dates ───────────────────────────── */}
        <div className="flex justify-between items-center py-2 px-2 overflow-hidden">
          {/* Day */}
          <div className="font-anton text-[#da291c] text-[150px] leading-[0.8] tracking-tighter" style={{ textShadow: "2px 2px 0px #fff" }}>
            {d}
          </div>

          <div className="flex flex-col gap-2 items-center justify-center -ml-4 -mr-4 z-10">
            {/* Hyphen */}
            <div className="w-12 h-6 bg-[#00a3e0]" />
          </div>

          {/* Month */}
          <div className="font-anton text-[#2b1b6e] text-[150px] leading-[0.8] tracking-tighter" style={{ textShadow: "2px 2px 0px #fff" }}>
            {m + 1}
          </div>

          <div className="flex flex-col items-center gap-1 justify-center relative -ml-4 -mr-4 z-10">
            {/* Hyphen */}
            <div className="w-12 h-6 bg-[#00a3e0] absolute top-1/2 -translate-y-1/2" />
            <div className="z-10 flex flex-col items-center bg-white px-1">
                <div className="text-[10px] text-black font-bold leading-none">சந்திர</div>
                <div className="text-xl leading-none my-[2px] text-blue-900">{moonSymbol}</div>
                <div className="text-[10px] text-black font-bold leading-none">தரிசனம்</div>
            </div>
          </div>

          {/* Year */}
          <div className="font-anton text-[#da291c] text-[150px] leading-[0.8] tracking-tighter" style={{ textShadow: "2px 2px 0px #fff" }}>
            {yShort}
          </div>
        </div>

        {/* ── 2. AYANAM / RUTU STRIP ───────────────────────────── */}
        <div className="border-t border-b border-black py-1 px-2 text-center text-[11px] font-semibold leading-tight text-[#000080]">
          {ayanam}. {rutu} ருது. {season} காலம். {data.tamilMonthTamil} மாதம். {data.paksha === "Shukla Paksha" ? "சுக்ல" : "கிருஷ்ண"} பட்சம். சக {sakaYear} {data.tamilMonthTamil} {data.tamilDay}
          <br />
          {data.nakshatramTamil} - பொறுப்புணர்வு மிக்க, கடின முயற்சியுடைய, முன்கோபம் பிடிவாதம் கொண்டவர்கள்.
          <br />
          பிரதமை கா.06.55 வரை, பின்பு துவிதியை - {data.nakshatramTamil} மா.07.31 வரை, பின்பு புனர்பூசம்.
        </div>

        {/* ── 3. MIDDLE GRID ───────────────────────────────────── */}
        <div className="grid grid-cols-[1fr_auto_auto_150px] border-b border-black">
          {/* Tamil Year & Month */}
          <div className="border-r border-black flex items-center justify-between px-2 bg-white">
            <div className="flex flex-col justify-center">
              <p className="text-[#008638] text-[15px] font-bold font-tiro tracking-wide">ஸ்ரீ பராபவ</p>
              <p className="text-[#c30061] text-[22px] font-bold font-tiro mt-[-4px]">{data.tamilMonthTamil}</p>
            </div>
            <div className="text-[#da291c] text-[48px] font-anton leading-none tracking-tighter">
              {data.tamilDay}
            </div>
          </div>

          {/* English Month / Day */}
          <div className="border-r border-black flex flex-col w-[160px]">
            <div className="bg-[#fff000] border-b border-black text-black font-bold text-lg px-2 py-0.5 text-center font-outfit uppercase tracking-widest flex-1 flex items-center justify-center">
              {MONTHS_SHORT[m]} - {WEEKDAYS_SHORT[wd].slice(0,3)}
            </div>
            <div className="text-[#003893] text-[26px] font-bold text-center py-0.5 leading-none font-tiro bg-[#f2f6ff]">
              {data.vaaramTamil}
            </div>
          </div>

          {/* Hijri */}
          <div className="border-r border-black flex flex-col min-w-[130px] bg-white">
            <div className="flex justify-between px-2 py-1 items-center border-b border-black flex-1">
                <span className="text-[#c30061] font-bold text-[13px] font-tiro">{hijri.month || "துல்ஹிஜ்ஜா"}</span>
                <span className="text-[#008638] font-anton text-[32px] leading-none tracking-tight">{hijri.day}</span>
            </div>
            <div className="grid grid-cols-2 text-center divide-x divide-black text-[10px] font-bold bg-white border-b-0 py-0.5">
                <div>{pakshaTamil}</div>
                <div>{dayOfYear.current} / {dayOfYear.remaining}</div>
            </div>
          </div>

          {/* Rasi Palan Header */}
          <div className="bg-[#da291c] text-white text-center flex items-center justify-center py-1">
            <span className="font-bold text-lg tracking-widest font-tiro">இராசிபலன்</span>
          </div>
        </div>

        {/* ── 4. DETAILS SECTION AND RASI PALAN ────────────────── */}
        <div className="flex bg-white">
          
          {/* Main Details (Left Side) */}
          <div className="flex-1 border-r border-black flex flex-col">
            <div className="p-1 text-[11px] leading-tight text-[#000080] font-medium border-b border-black text-justify px-1.5">
              வளர். பிரதமை 02.33 (கா. 06.55) துவிதியை 54.00 (மா. 03.30) {data.nakshatramTamil} 34.02 (மா. 07.31) தியாஜ் 01.38 மரண 34.02 மேல் சித்த யோகம். சோப பதம். <span className="text-[#da291c] font-bold">சந்திர தரிசனம்.</span> பட்டீஸ்வரம் தேனுபுரீஸ்வரர் முத்துப்பந்தல் அருளியலீலை. புண்ணாக்க கௌரி விரதம். ஆவுடையார்கோவில் புறப்பாடு.
            </div>
            
            {/* Timings Table */}
            <table className="w-full text-[11px] text-center font-bold border-b border-black border-collapse">
                <thead>
                    <tr className="bg-[#fffdf0] border-b border-black">
                        <th className="border-r border-black py-0.5 font-bold">நல்லநேரம்</th>
                        <th className="border-r border-black py-0.5 font-bold">கௌ.ந.நே.</th>
                        <th className="border-r border-black py-0.5 font-bold text-[#da291c]">இராகு</th>
                        <th className="border-r border-black py-0.5 font-bold">குளிகை</th>
                        <th className="py-0.5 font-bold">எமகண்டம்</th>
                    </tr>
                </thead>
                <tbody>
                    <tr className="border-b border-black">
                        <td className="border-r border-black py-1"><span className="text-[#c30061] text-[10px]">காலை:</span> 10.30-11.30</td>
                        <td className="border-r border-black text-[#c30061] py-1">1.30-2.30</td>
                        <td className="border-r border-black text-[#da291c] py-1">{fmtTrad(data.rahuKalam.start)}</td>
                        <td className="border-r border-black py-1">{fmtTrad(data.kuligai.start)}</td>
                        <td className="py-1">{fmtTrad(data.yemagandam.start)}</td>
                    </tr>
                    <tr>
                        <td className="border-r border-black py-1"><span className="text-[#c30061] text-[10px]">மாலை:</span> 4.30-5.30</td>
                        <td className="border-r border-black text-[#c30061] py-1">7.30-8.30</td>
                        <td className="border-r border-black text-[#da291c] py-1">{fmtTrad(data.rahuKalam.end)}</td>
                        <td className="border-r border-black py-1">{fmtTrad(data.kuligai.end)}</td>
                        <td className="py-1">{fmtTrad(data.yemagandam.end)}</td>
                    </tr>
                </tbody>
            </table>

            {/* Bottom Row inside Main Details */}
            <div className="flex flex-1">
                {/* Soolam */}
                <div className="flex-1 border-r border-black p-1 text-[11px]">
                    <table className="w-full font-bold h-full">
                        <tbody>
                            <tr>
                                <td className="text-[#da291c]">சூலம்</td>
                                <td className="text-right">: {soolam.direction}</td>
                            </tr>
                            <tr>
                                <td className="text-[#da291c]">பரிகாரம்</td>
                                <td className="text-right">: {soolam.remedy}</td>
                            </tr>
                            <tr>
                                <td className="text-[#c30061] border-t border-black pt-1">கரணம்</td>
                                <td className="text-right border-t border-black pt-1">: 7.30-9.00</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                {/* Lagna */}
                <div className="flex-1 border-r border-black p-1 text-[11px] font-bold text-center">
                    <p>மிதுன லக்கனம்</p>
                    <p>இருப்பு நா. 5 வி. 05</p>
                    <div className="border-t border-black w-[80%] mx-auto my-1"></div>
                    <p className="mt-1">சூரிய உதயம் : 5.54</p>
                </div>

                {/* Chandrashtamam */}
                <div className="flex-1 border-r border-black p-1 text-[11px] font-bold text-center text-[#da291c] bg-[#fffdf0]">
                    <p>சந்திராஷ்டமம்</p>
                    <p className="text-black font-semibold text-[13px] font-tiro mt-0.5">{data.nakshatramTamil}</p>
                    <p className="text-black font-semibold text-[13px] font-tiro leading-none">{NAKSHATRAMS[(NAKSHATRAMS.findIndex(n => n.name === data.nakshatram) + 8) % 27]?.tamil}</p>
                </div>

                {/* Planets Table */}
                <div className="w-[120px] bg-[#fffdf0]">
                    <table className="w-full h-full text-center border-collapse text-[11px]">
                        <tbody>
                            <tr className="border-b border-black">
                                <td className="border-r border-black w-1/3 py-0.5 font-bold">சனி</td>
                                <td className="border-r border-black w-1/3 py-0.5 font-bold">செ</td>
                                <td className="w-1/3 py-0.5 font-bold">பு<br/><span className="text-[9px]">து</span></td>
                            </tr>
                            <tr className="border-b border-black h-[30px]">
                                <td className="border-r border-black font-bold">ரா</td>
                                <td className="border-r border-black text-[#003893] text-[9px] font-bold p-0 leading-tight">5 ரிஷ-செ<br/>21 சிம்-சுக்</td>
                                <td className="font-bold">சு<br/><span className="text-[9px]">வி</span></td>
                            </tr>
                            <tr className="h-[25px]">
                                <td className="border-r border-black bg-[#fff000] text-[#da291c] font-bold leading-tight">மேல்<br/><span className="text-lg">↑</span></td>
                                <td className="border-r border-black text-[9px] font-bold leading-tight">திதி<br/>சூன்ய</td>
                                <td className="font-bold leading-tight text-[10px]">மீனம்</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Bottom Quote Banner */}
            <div className="bg-[#fff000] text-[#da291c] font-bold text-center py-1 text-sm border-t border-black font-tiro tracking-wide">
                உனக்கு தேவையான உதவி உன்னிடமே உள்ளது
            </div>
          </div>

          {/* Rasi Palan List (Right Side) */}
          <div className="w-[150px] text-[11px] leading-[1.35] bg-white">
            {RASIS.map((rasi, i) => {
              // Exact print colors
              let color = "text-[#da291c]"; // Red
              if (i === 1 || i === 4 || i === 7 || i === 10) color = "text-[#003893]"; // Blue
              if (i === 2 || i === 5 || i === 8 || i === 11) color = "text-[#008638]"; // Green

              // Mock values mimicking the screenshot exactly
              const mockPalans = [
                  "உயர்வு", "தேர்ச்சி", "ஆக்கம்", "நலம்", "சினம்", "அசதி",
                  "எதிர்ப்பு", "துயரம்", "அன்பு", "இரக்கம்", "குழப்பம்", "சோதனை"
              ];

              return (
                <div key={rasi.index} className={`flex justify-between px-1.5 py-[1.5px] ${i < 11 ? 'border-b border-black/30' : ''}`}>
                  <span className={`${color} font-bold w-[45px] text-[12px] font-tiro tracking-tight`}>{rasi.tamil}</span>
                  <span className="text-black font-bold mx-1">-</span>
                  <span className="text-[#000080] font-semibold flex-1 text-left whitespace-nowrap overflow-hidden text-ellipsis text-[12px]">{mockPalans[i]}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      
      {/* Footer outside the inner border */}
      <div className="flex justify-between items-center text-[11px] px-1 pt-1 pb-0.5 font-bold text-[#003893] bg-white">
        <span>இன்று {dayOfYear.current}</span>
        <span className="tracking-widest">www.gradiolex.com</span>
        <span>இன்னும் {dayOfYear.remaining}</span>
      </div>

    </div>
    </div>
  );
}

function fmtTrad(time: string | undefined): string {
  if (!time) return "0.00";
  const [h, min] = time.split(":").map(Number);
  return `${h}.${min.toString().padStart(2, "0")}`;
}
