import { Metadata } from "next";
import BreakingTicker from "@/components/BreakingTicker";
import HeroSection from "@/components/HeroSection";
import CategorySection from "@/components/CategorySection";
import { categories, getArticlesByCategory } from "@/lib/data";

export const metadata: Metadata = {
  title: "Colombia Positiva — Amanecer",
};

export default function HomePage() {
  return (
    <>
      <BreakingTicker />
      <HeroSection />
      {categories.map((category) => {
        const articles = getArticlesByCategory(category.slug);
        return (
          <CategorySection key={category.slug} category={category} articles={articles} />
        );
      })}
      {/* Bottom spacer */}
      <div className="pb-10" />
    </>
  );
}
