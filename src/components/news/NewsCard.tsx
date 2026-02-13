import Link from "next/link";
import Badge from "@/components/ui/Badge";
import { formatDate } from "@/lib/news";
import type { NewsArticle } from "@/lib/news";

export default function NewsCard({ article }: { article: NewsArticle }) {
  return (
    <Link href={`/news/${article.slug}`}>
      <article className="bg-white rounded-xl border border-border p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
        <div className="flex items-center gap-3 mb-3">
          <Badge variant="green">{article.category}</Badge>
          <span className="text-xs text-text-secondary">
            {formatDate(article.date)}
          </span>
        </div>
        <h3 className="font-semibold text-primary mb-2">{article.title}</h3>
        <p className="text-text-secondary text-sm leading-relaxed">
          {article.excerpt}
        </p>
      </article>
    </Link>
  );
}
