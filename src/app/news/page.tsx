import type { Metadata } from "next";
import { newsArticles } from "@/lib/news";
import NewsCard from "@/components/news/NewsCard";

export const metadata: Metadata = {
  title: "News",
  description: "Le ultime novita e aggiornamenti su Prenoty.",
};

export default function NewsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">
          Novita
        </h1>
        <p className="text-text-secondary text-lg">
          Le ultime notizie e aggiornamenti su Prenoty
        </p>
      </div>

      <div className="space-y-4">
        {newsArticles.map((article) => (
          <NewsCard key={article.slug} article={article} />
        ))}
      </div>
    </div>
  );
}
