export type NewsArticle = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  category: string;
};

export const newsArticles: NewsArticle[] = [
  {
    slug: "benvenuto-su-prenoty",
    title: "Benvenuto su Prenoty!",
    excerpt:
      "Prenoty e finalmente disponibile. Scopri come funziona e come puo semplificare le tue prenotazioni.",
    date: "2026-02-13",
    category: "Lancio",
  },
  {
    slug: "guida-rapida-clienti",
    title: "Guida rapida per i clienti",
    excerpt:
      "Tutto quello che devi sapere per iniziare a usare Prenoty come cliente: dalla registrazione alla prima prenotazione.",
    date: "2026-02-13",
    category: "Guide",
  },
  {
    slug: "guida-rapida-negozianti",
    title: "Guida rapida per i negozianti",
    excerpt:
      "Configura il tuo negozio su Prenoty in pochi minuti: servizi, operatori, orari e molto altro.",
    date: "2026-02-13",
    category: "Guide",
  },
];

export function getArticleBySlug(slug: string): NewsArticle | undefined {
  return newsArticles.find((a) => a.slug === slug);
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString("it-IT", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
