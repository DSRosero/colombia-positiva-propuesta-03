import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { categories, getCategoryBySlug, getArticlesByCategory } from "@/lib/data";
import NewsCard from "@/components/NewsCard";

export async function generateStaticParams() {
  return categories.map((cat) => ({ slug: cat.slug }));
}

export async function generateMetadata(props: PageProps<"/categoria/[slug]">): Promise<Metadata> {
  const { slug } = await props.params;
  const cat = getCategoryBySlug(slug);
  if (!cat) return {};
  return { title: cat.name, description: `Noticias positivas de ${cat.name} en Colombia` };
}

export default async function CategoryPage(props: PageProps<"/categoria/[slug]">) {
  const { slug } = await props.params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const articles = getArticlesByCategory(slug);

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      {/* Header */}
      <div className="mb-10 text-center">
        <span
          className="font-sans font-700 text-xs tracking-[0.3em] uppercase block mb-3"
          style={{ color: category.color }}
        >
          Sección
        </span>
        <h1 className="font-heading font-300 text-4xl md:text-6xl text-carbon leading-none mb-4">
          {category.name}
        </h1>
        <div className="flex items-center justify-center gap-3">
          <div className="w-12 border-t border-borde" />
          <span className="w-1.5 h-1.5 rounded-full bg-dorado block" />
          <div className="w-12 border-t border-borde" />
        </div>
      </div>

      {articles.length === 0 ? (
        <p className="text-center text-niebla font-sans font-300 py-20">
          Próximamente más noticias en esta sección.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {articles.map((article) => (
            <NewsCard key={article.id} article={article} variant="standard" />
          ))}
        </div>
      )}
    </div>
  );
}
