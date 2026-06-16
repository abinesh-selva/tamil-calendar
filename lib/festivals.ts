export interface Festival {
  month: number;
  day: number;
  name: string;
  tamil: string;
  type: "major" | "festival" | "holiday" | "auspicious" | "fasting";
  description?: string;
}

export interface YearFestivals {
  [year: number]: Festival[];
}

const FESTIVALS_2025: Festival[] = [
  { month: 1, day: 13, name: "Bhogi Pandigai", tamil: "போகி பண்டிகை", type: "festival", description: "First day of Pongal celebrations" },
  { month: 1, day: 14, name: "Thai Pongal", tamil: "தைப் பொங்கல்", type: "major", description: "Harvest festival dedicated to Sun God" },
  { month: 1, day: 14, name: "Makar Sankranti", tamil: "மகர சங்கராந்தி", type: "festival" },
  { month: 1, day: 15, name: "Mattu Pongal", tamil: "மாட்டுப் பொங்கல்", type: "festival", description: "Day to honour cattle" },
  { month: 1, day: 16, name: "Kaanum Pongal", tamil: "காணும் பொங்கல்", type: "festival" },
  { month: 1, day: 26, name: "Republic Day", tamil: "குடியரசு தினம்", type: "holiday" },
  { month: 2, day: 2, name: "Vaikunta Ekadasi", tamil: "வைகுண்ட ஏகாதசி", type: "auspicious" },
  { month: 2, day: 26, name: "Maha Shivaratri", tamil: "மகா சிவராத்திரி", type: "major", description: "Night vigil for Lord Shiva" },
  { month: 3, day: 14, name: "Holi", tamil: "ஹோலி", type: "festival" },
  { month: 3, day: 30, name: "Ugadi", tamil: "உகாதி", type: "festival" },
  { month: 4, day: 6, name: "Panguni Uthiram", tamil: "பங்குனி உத்திரம்", type: "major", description: "Star festival — Meenakshi Thirukalyanam" },
  { month: 4, day: 14, name: "Tamil New Year", tamil: "தமிழ் புத்தாண்டு (விஸ்வாவசு)", type: "major", description: "Tamil New Year — Viswavasu begins" },
  { month: 4, day: 14, name: "Dr. Ambedkar Jayanti", tamil: "அம்பேத்கர் ஜெயந்தி", type: "holiday" },
  { month: 4, day: 18, name: "Good Friday", tamil: "குட் ஃப்ரைடே", type: "holiday" },
  { month: 5, day: 1, name: "Labour Day", tamil: "தொழிலாளர் தினம்", type: "holiday" },
  { month: 5, day: 12, name: "Vaikasi Visakam", tamil: "வைகாசி விசாகம்", type: "major", description: "Birth star of Lord Muruga" },
  { month: 6, day: 2, name: "Vat Purnima", tamil: "வட பூர்ணிமா", type: "festival" },
  { month: 6, day: 27, name: "Aani Thirumanjanam", tamil: "ஆனி திருமஞ்சனம்", type: "auspicious" },
  { month: 7, day: 3, name: "Aadi Pirappu", tamil: "ஆடி பிறப்பு", type: "festival", description: "Tamil month Aadi begins" },
  { month: 7, day: 18, name: "Aadi Perukku", tamil: "ஆடி பெருக்கு", type: "major", description: "River worship festival" },
  { month: 7, day: 25, name: "Aadi Velli", tamil: "ஆடி வெள்ளி", type: "auspicious" },
  { month: 8, day: 15, name: "Independence Day", tamil: "சுதந்திர தினம்", type: "holiday" },
  { month: 8, day: 16, name: "Vinayagar Chaturthi", tamil: "விநாயகர் சதுர்த்தி", type: "major", description: "Birthday of Lord Ganesha" },
  { month: 8, day: 25, name: "Onam", tamil: "ஓணம்", type: "festival" },
  { month: 9, day: 22, name: "Navaratri Begins", tamil: "நவராத்திரி தொடங்குகிறது", type: "major" },
  { month: 10, day: 1, name: "Vijaya Dasami", tamil: "விஜயதசமி", type: "major", description: "Saraswathi Puja — Victory Day" },
  { month: 10, day: 2, name: "Gandhi Jayanti", tamil: "காந்தி ஜெயந்தி", type: "holiday" },
  { month: 10, day: 20, name: "Deepavali", tamil: "தீபாவளி", type: "major", description: "Festival of Lights" },
  { month: 11, day: 5, name: "Karthigai Deepam", tamil: "கார்த்திகை தீபம்", type: "major", description: "Festival of lamps in Karthigai month" },
  { month: 11, day: 15, name: "Skanda Shashti", tamil: "ஸ்கந்த சஷ்டி", type: "auspicious" },
  { month: 12, day: 15, name: "Margazhi Begins", tamil: "மார்கழி தொடங்குகிறது", type: "festival" },
  { month: 12, day: 25, name: "Christmas", tamil: "கிறிஸ்துமஸ்", type: "holiday" },
  { month: 12, day: 31, name: "New Year Eve", tamil: "புத்தாண்டு ஈவ்", type: "festival" },
];

const FESTIVALS_2026: Festival[] = [
  { month: 1, day: 1, name: "New Year", tamil: "புத்தாண்டு", type: "holiday" },
  { month: 1, day: 14, name: "Thai Pongal", tamil: "தைப் பொங்கல்", type: "major", description: "Harvest festival dedicated to Sun God" },
  { month: 1, day: 14, name: "Makar Sankranti", tamil: "மகர சங்கராந்தி", type: "festival" },
  { month: 1, day: 15, name: "Mattu Pongal", tamil: "மாட்டுப் பொங்கல்", type: "festival" },
  { month: 1, day: 16, name: "Kaanum Pongal", tamil: "காணும் பொங்கல்", type: "festival" },
  { month: 1, day: 26, name: "Republic Day", tamil: "குடியரசு தினம்", type: "holiday" },
  { month: 2, day: 15, name: "Maha Shivaratri", tamil: "மகா சிவராத்திரி", type: "major" },
  { month: 3, day: 3, name: "Holi", tamil: "ஹோலி", type: "festival" },
  { month: 3, day: 25, name: "Panguni Uthiram", tamil: "பங்குனி உத்திரம்", type: "major" },
  { month: 4, day: 14, name: "Tamil New Year", tamil: "தமிழ் புத்தாண்டு (பராபவ)", type: "major", description: "Tamil New Year — Parabhava begins" },
  { month: 4, day: 14, name: "Dr. Ambedkar Jayanti", tamil: "அம்பேத்கர் ஜெயந்தி", type: "holiday" },
  { month: 5, day: 1, name: "Labour Day", tamil: "தொழிலாளர் தினம்", type: "holiday" },
  { month: 5, day: 31, name: "Vaikasi Visakam", tamil: "வைகாசி விசாகம்", type: "major" },
  { month: 7, day: 4, name: "Aadi Pirappu", tamil: "ஆடி பிறப்பு", type: "festival" },
  { month: 7, day: 20, name: "Aadi Perukku", tamil: "ஆடி பெருக்கு", type: "major" },
  { month: 8, day: 5, name: "Vinayagar Chaturthi", tamil: "விநாயகர் சதுர்த்தி", type: "major" },
  { month: 8, day: 15, name: "Independence Day", tamil: "சுதந்திர தினம்", type: "holiday" },
  { month: 10, day: 2, name: "Gandhi Jayanti", tamil: "காந்தி ஜெயந்தி", type: "holiday" },
  { month: 10, day: 9, name: "Deepavali", tamil: "தீபாவளி", type: "major", description: "Festival of Lights" },
  { month: 10, day: 11, name: "Navaratri Begins", tamil: "நவராத்திரி தொடங்குகிறது", type: "major" },
  { month: 10, day: 20, name: "Vijaya Dasami", tamil: "விஜயதசமி", type: "major" },
  { month: 11, day: 24, name: "Karthigai Deepam", tamil: "கார்த்திகை தீபம்", type: "major" },
  { month: 12, day: 16, name: "Margazhi Begins", tamil: "மார்கழி தொடங்குகிறது", type: "festival" },
  { month: 12, day: 25, name: "Christmas", tamil: "கிறிஸ்துமஸ்", type: "holiday" },
];

const FESTIVALS_2027: Festival[] = [
  { month: 1, day: 14, name: "Thai Pongal", tamil: "தைப் பொங்கல்", type: "major" },
  { month: 1, day: 26, name: "Republic Day", tamil: "குடியரசு தினம்", type: "holiday" },
  { month: 2, day: 4, name: "Maha Shivaratri", tamil: "மகா சிவராத்திரி", type: "major" },
  { month: 4, day: 14, name: "Tamil New Year", tamil: "தமிழ் புத்தாண்டு (பிளவங்க)", type: "major" },
  { month: 5, day: 1, name: "Labour Day", tamil: "தொழிலாளர் தினம்", type: "holiday" },
  { month: 8, day: 15, name: "Independence Day", tamil: "சுதந்திர தினம்", type: "holiday" },
  { month: 8, day: 24, name: "Vinayagar Chaturthi", tamil: "விநாயகர் சதுர்த்தி", type: "major" },
  { month: 10, day: 2, name: "Gandhi Jayanti", tamil: "காந்தி ஜெயந்தி", type: "holiday" },
  { month: 10, day: 29, name: "Deepavali", tamil: "தீபாவளி", type: "major" },
  { month: 12, day: 25, name: "Christmas", tamil: "கிறிஸ்துமஸ்", type: "holiday" },
];

export const ALL_FESTIVALS: YearFestivals = {
  2025: FESTIVALS_2025,
  2026: FESTIVALS_2026,
  2027: FESTIVALS_2027,
};

export function getFestivalsForDate(year: number, month: number, day: number): Festival[] {
  const yearData = ALL_FESTIVALS[year] || [];
  return yearData.filter((f) => f.month === month && f.day === day);
}

export function getFestivalsForMonth(year: number, month: number): Festival[] {
  const yearData = ALL_FESTIVALS[year] || [];
  return yearData.filter((f) => f.month === month);
}

export function getMuhurthamDates(year: number): { date: Date; name: string; tamil: string }[] {
  // Auspicious dates that avoid Raahu Kaalam and have good nakshatram
  const auspicious = [
    { month: 1, day: 17, name: "Auspicious Day", tamil: "நல்ல நாள்" },
    { month: 1, day: 24, name: "Auspicious Day", tamil: "நல்ல நாள்" },
    { month: 2, day: 7, name: "Auspicious Day", tamil: "நல்ல நாள்" },
    { month: 2, day: 14, name: "Auspicious Day", tamil: "நல்ல நாள்" },
    { month: 4, day: 25, name: "Auspicious Day", tamil: "நல்ல நாள்" },
    { month: 5, day: 9, name: "Auspicious Day", tamil: "நல்ல நாள்" },
    { month: 5, day: 16, name: "Auspicious Day", tamil: "நல்ல நாள்" },
    { month: 6, day: 6, name: "Auspicious Day", tamil: "நல்ல நாள்" },
    { month: 6, day: 13, name: "Auspicious Day", tamil: "நல்ல நாள்" },
    { month: 9, day: 11, name: "Auspicious Day", tamil: "நல்ல நாள்" },
    { month: 9, day: 18, name: "Auspicious Day", tamil: "நல்ல நாள்" },
    { month: 11, day: 14, name: "Auspicious Day", tamil: "நல்ல நாள்" },
    { month: 11, day: 21, name: "Auspicious Day", tamil: "நல்ல நாள்" },
    { month: 12, day: 5, name: "Auspicious Day", tamil: "நல்ல நாள்" },
  ];
  return auspicious.map((a) => ({ date: new Date(year, a.month - 1, a.day), name: a.name, tamil: a.tamil }));
}

export const TN_HOLIDAYS: { [year: number]: Festival[] } = {
  2025: [
    { month: 1, day: 1, name: "New Year", tamil: "புத்தாண்டு", type: "holiday" },
    { month: 1, day: 14, name: "Pongal", tamil: "பொங்கல்", type: "holiday" },
    { month: 1, day: 15, name: "Mattu Pongal", tamil: "மாட்டுப் பொங்கல்", type: "holiday" },
    { month: 1, day: 26, name: "Republic Day", tamil: "குடியரசு தினம்", type: "holiday" },
    { month: 2, day: 26, name: "Maha Shivaratri", tamil: "மகா சிவராத்திரி", type: "holiday" },
    { month: 4, day: 14, name: "Tamil New Year", tamil: "தமிழ் புத்தாண்டு", type: "holiday" },
    { month: 4, day: 14, name: "Dr. Ambedkar Jayanti", tamil: "அம்பேத்கர் ஜெயந்தி", type: "holiday" },
    { month: 4, day: 18, name: "Good Friday", tamil: "குட் ஃப்ரைடே", type: "holiday" },
    { month: 5, day: 1, name: "Labour Day", tamil: "தொழிலாளர் தினம்", type: "holiday" },
    { month: 8, day: 15, name: "Independence Day", tamil: "சுதந்திர தினம்", type: "holiday" },
    { month: 8, day: 16, name: "Vinayagar Chaturthi", tamil: "விநாயகர் சதுர்த்தி", type: "holiday" },
    { month: 10, day: 2, name: "Gandhi Jayanti", tamil: "காந்தி ஜெயந்தி", type: "holiday" },
    { month: 10, day: 1, name: "Vijaya Dasami", tamil: "விஜயதசமி", type: "holiday" },
    { month: 10, day: 20, name: "Deepavali", tamil: "தீபாவளி", type: "holiday" },
    { month: 11, day: 5, name: "Karthigai Deepam", tamil: "கார்த்திகை தீபம்", type: "holiday" },
    { month: 12, day: 25, name: "Christmas", tamil: "கிறிஸ்துமஸ்", type: "holiday" },
  ],
  2026: [
    { month: 1, day: 1, name: "New Year", tamil: "புத்தாண்டு", type: "holiday" },
    { month: 1, day: 14, name: "Pongal", tamil: "பொங்கல்", type: "holiday" },
    { month: 1, day: 26, name: "Republic Day", tamil: "குடியரசு தினம்", type: "holiday" },
    { month: 2, day: 15, name: "Maha Shivaratri", tamil: "மகா சிவராத்திரி", type: "holiday" },
    { month: 4, day: 14, name: "Tamil New Year", tamil: "தமிழ் புத்தாண்டு", type: "holiday" },
    { month: 5, day: 1, name: "Labour Day", tamil: "தொழிலாளர் தினம்", type: "holiday" },
    { month: 8, day: 5, name: "Vinayagar Chaturthi", tamil: "விநாயகர் சதுர்த்தி", type: "holiday" },
    { month: 8, day: 15, name: "Independence Day", tamil: "சுதந்திர தினம்", type: "holiday" },
    { month: 10, day: 2, name: "Gandhi Jayanti", tamil: "காந்தி ஜெயந்தி", type: "holiday" },
    { month: 10, day: 9, name: "Deepavali", tamil: "தீபாவளி", type: "holiday" },
    { month: 11, day: 24, name: "Karthigai Deepam", tamil: "கார்த்திகை தீபம்", type: "holiday" },
    { month: 12, day: 25, name: "Christmas", tamil: "கிறிஸ்துமஸ்", type: "holiday" },
  ],
};

export const FESTIVAL_TYPE_COLORS: Record<Festival["type"], string> = {
  major: "bg-coral-500 text-white",
  festival: "bg-green-brand text-white",
  holiday: "bg-teal-900 text-white",
  auspicious: "bg-sky-brand text-teal-900",
  fasting: "bg-pink-brand text-teal-900",
};
