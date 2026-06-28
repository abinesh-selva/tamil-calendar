import { NextResponse } from "next/server";

// Proxy Google Fonts CSS so it's served same-origin.
// This lets html-to-image read cssRules without the cross-origin SecurityError.
export async function GET() {
  const res = await fetch(
    "https://fonts.googleapis.com/css2?family=Anton&family=Tiro+Tamil:ital@0;1&family=Noto+Sans+Tamil:wght@300;400;500;600;700;800;900&display=swap",
    {
      headers: {
        // Mimic a modern browser so Google returns woff2 format
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/120.0 Safari/537.36",
      },
      next: { revalidate: 86400 }, // cache 24h
    }
  );

  const css = await res.text();

  return new NextResponse(css, {
    headers: {
      "Content-Type": "text/css; charset=utf-8",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    },
  });
}
