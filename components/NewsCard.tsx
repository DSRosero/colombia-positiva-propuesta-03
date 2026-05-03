import Link from "next/link";
import Image from "next/image";
import { Article, categories, formatDateShort } from "@/lib/data";

type Props = {
  article: Article;
  variant?: "standard" | "compact" | "text-only";
};

export default function NewsCard({ article, variant = "standard" }: Props) {
  const category = categories.find((c) => c.slug === article.category);

  if (variant === "text-only") {
    return (
      <article className="group py-4 border-b border-borde last:border-0">
        {category && (
          <span className="font-sans font-700 text-xs tracking-[0.2em] uppercase text-dorado block mb-1.5">
            {category.name}
          </span>
        )}
        <Link href={`/articulo/${article.slug}`}>
          <h3 className="font-heading font-500 text-carbon text-lg leading-snug group-hover:text-dorado-oscuro transition-colors line-clamp-2">
            {article.title}
          </h3>
        </Link>
        <p className="font-sans font-300 text-niebla text-xs mt-1.5 tracking-wide">
          {article.author} — {formatDateShort(article.publishedAt)}
        </p>
      </article>
    );
  }

  if (variant === "compact") {
    return (
      <article className="group flex gap-4 py-4 border-b border-borde last:border-0">
        <Link href={`/articulo/${article.slug}`} className="relative flex-shrink-0 overflow-hidden" style={{ width: 90, height: 70 }}>
          <Image
            src={`https://picsum.photos/seed/${article.imageId}/360/280`}
            alt={article.title}
            fill
            sizes="90px"
            className="object-cover group-hover:opacity-85 transition-opacity"
          />
        </Link>
        <div className="flex-1 min-w-0">
          {category && (
            <span className="font-sans font-700 text-xs tracking-[0.15em] uppercase text-dorado block mb-1">
              {category.name}
            </span>
          )}
          <Link href={`/articulo/${article.slug}`}>
            <h3 className="font-heading font-500 text-carbon text-sm leading-snug group-hover:text-dorado-oscuro transition-colors line-clamp-3">
              {article.title}
            </h3>
          </Link>
          <p className="font-sans font-300 text-niebla text-xs mt-1 tracking-wide">
            {formatDateShort(article.publishedAt)}
          </p>
        </div>
      </article>
    );
  }

  // standard
  return (
    <article className="group flex flex-col h-full">
      <Link href={`/articulo/${article.slug}`} className="relative overflow-hidden block mb-4" style={{ height: 210 }}>
        <Image
          src={`https://picsum.photos/seed/${article.imageId}/700/440`}
          alt={article.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
        />
      </Link>
      {category && (
        <span className="font-sans font-700 text-xs tracking-[0.2em] uppercase text-dorado mb-2">
          {category.name}
        </span>
      )}
      <Link href={`/articulo/${article.slug}`} className="flex-1">
        <h3 className="font-heading font-600 text-carbon text-xl leading-snug mb-2 group-hover:text-dorado-oscuro transition-colors line-clamp-3">
          {article.title}
        </h3>
        <p className="font-sans font-300 text-humo text-sm leading-relaxed line-clamp-2">
          {article.excerpt}
        </p>
      </Link>
      <div className="mt-3 pt-3 border-t border-borde-suave flex items-center justify-between text-xs font-sans font-300 text-niebla tracking-wide">
        <span>{article.author}</span>
        <span>{formatDateShort(article.publishedAt)} · {article.readTime} min</span>
      </div>
    </article>
  );
}
