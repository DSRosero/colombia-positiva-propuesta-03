"use client";

import { breakingNews } from "@/lib/data";

export default function BreakingTicker() {
  const items = [...breakingNews, ...breakingNews];

  return (
    <div className="border-b border-borde bg-dorado-claro overflow-hidden">
      <div className="flex items-stretch">
        <div className="flex-shrink-0 flex items-center px-5 py-2 border-r border-borde">
          <span className="text-dorado-oscuro font-sans font-700 text-xs tracking-widest uppercase whitespace-nowrap">
            Hoy
          </span>
        </div>
        <div className="overflow-hidden flex-1">
          <div className="ticker-track py-2">
            {items.map((item, idx) => (
              <span key={idx} className="text-carbon-suave font-sans font-300 text-xs px-8 whitespace-nowrap">
                {item}
                <span className="ml-8 text-dorado opacity-60">—</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
