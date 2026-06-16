"use client";

import { useState } from "react";
import { LayoutGrid, Newspaper, Download, Loader2 } from "lucide-react";
import type { ReactNode } from "react";

interface Props {
  modern: ReactNode;
  traditional: ReactNode;
}

export default function ViewToggle({ modern, traditional }: Props) {
  const [view, setView] = useState<"modern" | "traditional">("modern");
  const [downloading, setDownloading] = useState(false);

  async function handleDownload() {
    setDownloading(true);
    try {
      const { toPng } = await import("html-to-image");
      const el = document.getElementById("trad-calendar-card");
      if (!el) return;
      const dataUrl = await toPng(el, {
        pixelRatio: 2,
        backgroundColor: "#ffffff",
        skipFonts: false,
        // Ensure consistent rendering on all browsers
        style: { fontFamily: "inherit" },
      });
      const link = document.createElement("a");
      const today = new Date().toISOString().slice(0, 10);
      link.download = `gradiolex-tamil-calendar-${today}.png`;
      link.href = dataUrl;
      link.click();
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div>
      {/* Toggle bar */}
      <div className="flex flex-wrap items-center gap-2 mb-4">
        <div className="flex items-center gap-1 bg-white border border-cream-dark rounded-xl p-1 shadow-sm">
          <button
            onClick={() => setView("modern")}
            aria-label="Switch to modern panchangam view"
            aria-pressed={view === "modern"}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              view === "modern"
                ? "bg-teal-900 text-white shadow-sm"
                : "text-teal-600 hover:bg-cream"
            }`}
          >
            <LayoutGrid size={15} />
            Modern View
          </button>
          <button
            onClick={() => setView("traditional")}
            aria-label="Switch to traditional printed calendar view"
            aria-pressed={view === "traditional"}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              view === "traditional"
                ? "bg-coral-500 text-white shadow-sm"
                : "text-teal-600 hover:bg-cream"
            }`}
          >
            <Newspaper size={15} />
            <span>Traditional <span className="tamil font-normal">நாள்காட்டி</span></span>
          </button>
        </div>

        {/* Download button — only visible in traditional mode */}
        {view === "traditional" && (
          <button
            onClick={handleDownload}
            disabled={downloading}
            aria-label="Download traditional calendar as PNG image"
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-green-brand text-white hover:opacity-90 transition-opacity disabled:opacity-60 shadow-sm"
          >
            {downloading
              ? <Loader2 size={15} className="animate-spin" />
              : <Download size={15} />
            }
            {downloading ? "Saving…" : "Download Image"}
          </button>
        )}
      </div>

      {/* Content */}
      <div>{view === "modern" ? modern : traditional}</div>
    </div>
  );
}
