import Link from "next/link";
import Image from "next/image";
import { getFeaturedArticles, categories, formatDate } from "@/lib/data";

export default function HeroSection() {
  const featured = getFeaturedArticles();
  const [main, second, third, fourth] = featured;
  if (!main) return null;

  const mainCat = categories.find((c) => c.slug === main.category);

  return (
    <section className="max-w-6xl mx-auto px-6 py-10">
      {/* MAIN HERO — full width, image top */}
      <article className="group mb-12">
        <Link href={`/articulo/${main.slug}`} className="block relative overflow-hidden mb-6" style={{ height: 500 }}>
          <Image
            src={`https://picsum.photos/seed/${main.imageId}/1400/800`}
            alt={main.title}
            fill
            sizes="100vw"
            className="object-cover group-hover:scale-[1.02] transition-transform duration-700"
            priority
          />
        </Link>
        <div className="max-w-3xl mx-auto text-center">
          {mainCat && (
            <Link href={`/categoria/${mainCat.slug}`}>
              <span className="font-sans font-700 text-xs tracking-[0.25em] uppercase text-dorado mb-3 block">
                {mainCat.name}
              </span>
            </Link>
          )}
          <Link href={`/articulo/${main.slug}`} className="group/title">
            <h1 className="font-heading font-600 text-3xl md:text-5xl text-carbon leading-tight mb-4 group-hover/title:text-dorado-oscuro transition-colors duration-300">
              {main.title}
            </h1>
          </Link>
          <p className="font-sans font-300 text-humo text-base md:text-lg leading-relaxed mb-4 max-w-2xl mx-auto">
            {main.excerpt}
          </p>
          <div className="flex items-center justify-center gap-3 text-xs font-sans font-300 text-niebla tracking-wide">
            <span>{main.author}</span>
            <span className="text-dorado">—</span>
            <span>{formatDate(main.publishedAt)}</span>
            <span className="text-dorado">—</span>
            <span>{main.readTime} min de lectura</span>
          </div>
        </div>
      </article>

      {/* Gold divider */}
      <div className="flex items-center gap-4 mb-12">
        <div className="flex-1 border-t border-borde" />
        <div className="flex gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-dorado" />
          <span className="w-1.5 h-1.5 rounded-full bg-dorado opacity-40" />
          <span className="w-1.5 h-1.5 rounded-full bg-dorado opacity-20" />
        </div>
        <div className="flex-1 border-t border-borde" />
      </div>

      {/* SECONDARY — 3 articles in a row */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[second, third, fourth].filter(Boolean).map((article) => {
          if (!article) return null;
          const cat = categories.find((c) => c.slug === article.category);
          return (
            <article key={article.id} className="group flex flex-col">
              <Link href={`/articulo/${article.slug}`} className="relative overflow-hidden block mb-4" style={{ height: 220 }}>
                <Image
                  src={`https://picsum.photos/seed/${article.imageId}/700/440`}
                  alt={article.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                />
              </Link>
              {cat && (
                <span className="font-sans font-700 text-xs tracking-[0.2em] uppercase text-dorado mb-2">
                  {cat.name}
                </span>
              )}
              <Link href={`/articulo/${article.slug}`}>
                <h2 className="font-heading font-600 text-xl text-carbon leading-snug mb-2 group-hover:text-dorado-oscuro transition-colors line-clamp-3">
                  {article.title}
                </h2>
              </Link>
              <p className="font-sans font-300 text-humo text-sm leading-relaxed line-clamp-2 mb-3 flex-1">
                {article.excerpt}
              </p>
              <div className="text-xs font-sans font-300 text-niebla tracking-wide mt-auto">
                {article.author} — {formatDate(article.publishedAt)}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
