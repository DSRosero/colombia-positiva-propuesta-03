import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  articles,
  getArticleBySlug,
  getCategoryBySlug,
  getArticlesByCategory,
  formatDate,
} from "@/lib/data";
import NewsCard from "@/components/NewsCard";

export async function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata(props: PageProps<"/articulo/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const article = getArticleBySlug(slug);
  if (!article) return {};
  return { title: article.title, description: article.excerpt };
}

export default async function ArticlePage(props: PageProps<"/articulo/[slug]">) {
  const { slug } = await props.params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const category = getCategoryBySlug(article.category);
  const related = getArticlesByCategory(article.category)
    .filter((a) => a.slug !== slug)
    .slice(0, 3);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Article — 2/3 */}
        <article className="lg:col-span-2">
          {/* Breadcrumb */}
          <nav className="text-xs font-sans font-300 text-niebla tracking-wide mb-6 flex items-center gap-2">
            <Link href="/" className="hover:text-dorado transition-colors">Portada</Link>
            <span className="text-borde">—</span>
            {category && (
              <Link href={`/categoria/${category.slug}`} className="hover:text-dorado transition-colors" style={{ color: category.color }}>
                {category.name}
              </Link>
            )}
          </nav>

          {/* Category */}
          {category && (
            <span
              className="font-sans font-700 text-xs tracking-[0.25em] uppercase block mb-4"
              style={{ color: category.color }}
            >
              {category.name}
            </span>
          )}

          {/* Title */}
          <h1 className="font-heading font-600 text-3xl md:text-5xl text-carbon leading-tight mb-5">
            {article.title}
          </h1>

          {/* Excerpt — lead */}
          <p className="font-heading font-300 italic text-humo text-xl leading-relaxed mb-6 border-l-2 border-dorado pl-5">
            {article.excerpt}
          </p>

          {/* Byline */}
          <div className="flex items-center gap-4 text-xs font-sans font-300 text-niebla tracking-wide mb-8 pb-6 border-b border-borde">
            <div className="w-8 h-8 bg-dorado-claro border border-dorado flex items-center justify-center font-heading font-600 text-dorado-oscuro text-sm flex-shrink-0">
              {article.author.charAt(0)}
            </div>
            <div>
              <span className="font-700 text-carbon text-sm block">{article.author}</span>
              <span>{formatDate(article.publishedAt)} · {article.readTime} min de lectura</span>
            </div>
          </div>

          {/* Hero image — full bleed */}
          <div className="relative overflow-hidden mb-8" style={{ height: 420 }}>
            <Image
              src={`https://picsum.photos/seed/${article.imageId}/1100/700`}
              alt={article.title}
              fill
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-cover"
              priority
            />
          </div>

          {/* Body */}
          <div className="space-y-5">
            {article.content.split("\n\n").map((para, idx) => (
              <p
                key={idx}
                className={`font-sans font-300 text-carbon-suave leading-8 text-base ${idx === 0 ? "drop-cap" : ""}`}
              >
                {para}
              </p>
            ))}
          </div>

          {/* Share */}
          <div className="mt-10 pt-6 border-t border-borde flex flex-wrap items-center gap-3">
            <span className="font-sans font-700 text-xs tracking-widest uppercase text-niebla">Compartir</span>
            {["Facebook", "X / Twitter", "WhatsApp"].map((label) => (
              <button key={label}
                className="font-sans font-300 text-xs text-humo border border-borde px-4 py-1.5 hover:border-dorado hover:text-dorado transition-colors tracking-wide">
                {label}
              </button>
            ))}
          </div>
        </article>

        {/* Sidebar — 1/3 */}
        <aside className="lg:col-span-1">
          <div className="sticky top-6">
            {/* Related */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-4 h-px bg-dorado" />
                <span className="font-sans font-700 text-xs tracking-[0.25em] uppercase text-niebla">
                  También en {category?.name}
                </span>
              </div>
              {related.map((rel) => (
                <NewsCard key={rel.id} article={rel} variant="compact" />
              ))}
            </div>

            {/* Newsletter */}
            <div className="border border-borde p-5">
              <span className="font-sans font-700 text-xs tracking-[0.25em] uppercase text-dorado block mb-1">
                Boletín
              </span>
              <h3 className="font-heading font-500 text-xl text-carbon mb-3 leading-snug">
                Las buenas noticias de Colombia, cada mañana
              </h3>
              <input
                type="email"
                placeholder="tu@correo.com"
                className="w-full border border-borde bg-hielo px-3 py-2 text-sm font-sans font-300 text-carbon placeholder-niebla focus:outline-none focus:border-dorado transition-colors mb-2"
              />
              <button className="w-full bg-carbon hover:bg-dorado-oscuro text-nieve font-sans font-700 text-xs py-2.5 tracking-widest uppercase transition-colors">
                Suscribirse
              </button>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
