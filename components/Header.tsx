import Link from "next/link";
import { categories } from "@/lib/data";
import MobileMenu from "./MobileMenu";

export default function Header() {
  return (
    <header className="bg-nieve border-b border-borde">
      {/* Thin gold accent bar */}
      <div className="h-0.5 bg-dorado w-full" />

      {/* Main header */}
      <div className="max-w-6xl mx-auto px-6 py-5">
        <div className="flex items-center justify-between">
          {/* Left: Date */}
          <div className="hidden md:block text-xs font-sans font-300 text-niebla tracking-widest uppercase w-48">
            {new Date().toLocaleDateString("es-CO", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </div>

          {/* Center: Logo */}
          <Link href="/" className="group flex flex-col items-center text-center flex-1">
            <span className="font-heading font-300 text-4xl md:text-5xl text-carbon tracking-tight group-hover:text-dorado-oscuro transition-colors duration-500 leading-none">
              Colombia Positiva
            </span>
            <span className="text-dorado font-sans font-300 text-xs tracking-[0.35em] uppercase mt-1">
              Solo noticias positivas
            </span>
          </Link>

          {/* Right: Search + Subscribe */}
          <div className="hidden md:flex items-center justify-end gap-4 w-48">
            <button aria-label="Buscar" className="text-niebla hover:text-dorado transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="m21 21-6-6m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0z" />
              </svg>
            </button>
            <a href="#newsletter" className="text-xs font-sans font-700 tracking-widest uppercase text-carbon border-b border-carbon pb-0.5 hover:text-dorado hover:border-dorado transition-colors">
              Suscribirse
            </a>
          </div>

          <MobileMenu />
        </div>
      </div>

      {/* Category nav */}
      <nav className="border-t border-borde">
        <div className="max-w-6xl mx-auto px-6">
          <ul className="hidden md:flex items-center justify-center gap-0">
            <li>
              <Link href="/" className="block px-5 py-3 text-xs font-sans font-700 tracking-widest uppercase text-humo hover:text-dorado transition-colors">
                Portada
              </Link>
            </li>
            {categories.map((cat) => (
              <li key={cat.slug} className="border-l border-borde">
                <Link
                  href={`/categoria/${cat.slug}`}
                  className="block px-5 py-3 text-xs font-sans font-700 tracking-widest uppercase text-humo hover:text-dorado transition-colors"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
    </header>
  );
}
