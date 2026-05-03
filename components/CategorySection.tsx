import Link from "next/link";
import { Category, Article } from "@/lib/data";
import NewsCard from "./NewsCard";

type Props = {
  category: Category;
  articles: Article[];
};

export default function CategorySection({ category, articles }: Props) {
  if (articles.length === 0) return null;

  const [lead, second, ...rest] = articles;

  return (
    <section className="max-w-6xl mx-auto px-6 py-10 border-t border-borde">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <div className="w-5 h-px" style={{ backgroundColor: category.color }} />
          <h2
            className="font-sans font-700 text-xs tracking-[0.3em] uppercase"
            style={{ color: category.color }}
          >
            {category.name}
          </h2>
        </div>
        <Link
          href={`/categoria/${category.slug}`}
          className="font-sans font-300 text-xs tracking-widest uppercase text-niebla hover:text-dorado transition-colors"
        >
          Ver todo →
        </Link>
      </div>

      {/* Layout: 2 big + list of smaller */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Lead */}
        {lead && (
          <div className="md:col-span-1">
            <NewsCard article={lead} variant="standard" />
          </div>
        )}
        {/* Second big */}
        {second && (
          <div className="md:col-span-1">
            <NewsCard article={second} variant="standard" />
          </div>
        )}
        {/* Text list */}
        <div className="md:col-span-1 border-l border-borde pl-8">
          {rest.slice(0, 2).map((article) => (
            <NewsCard key={article.id} article={article} variant="text-only" />
          ))}
        </div>
      </div>
    </section>
  );
}
