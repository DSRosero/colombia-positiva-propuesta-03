"use client";

import { useState } from "react";
import Link from "next/link";
import { categories } from "@/lib/data";

export default function MobileMenu() {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? "Cerrar" : "Menú"}
        className="p-2 text-humo hover:text-carbon transition-colors"
      >
        {open ? (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18 18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        )}
      </button>

      {open && (
        <div className="fixed inset-0 z-50 bg-nieve flex flex-col" onClick={() => setOpen(false)}>
          <div className="h-0.5 bg-dorado" />
          <div className="flex items-center justify-between px-6 py-5 border-b border-borde" onClick={(e) => e.stopPropagation()}>
            <span className="font-heading font-400 text-2xl text-carbon">Colombia Positiva</span>
            <button onClick={() => setOpen(false)} className="text-humo hover:text-carbon p-1">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto px-6 py-4" onClick={(e) => e.stopPropagation()}>
            <ul className="space-y-1">
              <li>
                <Link href="/" onClick={() => setOpen(false)} className="block py-3 text-sm font-sans font-700 tracking-widest uppercase text-humo hover:text-dorado border-b border-borde">
                  Portada
                </Link>
              </li>
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/categoria/${cat.slug}`}
                    onClick={() => setOpen(false)}
                    className="block py-3 text-sm font-sans font-700 tracking-widest uppercase border-b border-borde hover:text-dorado transition-colors"
                    style={{ color: cat.color }}
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </div>
  );
}
