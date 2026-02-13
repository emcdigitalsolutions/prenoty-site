import type { Metadata } from "next";
import Link from "next/link";
import Badge from "@/components/ui/Badge";
import { getArticleBySlug, formatDate } from "@/lib/news";

const article = getArticleBySlug("benvenuto-su-prenoty")!;

export const metadata: Metadata = {
  title: article.title,
  description: article.excerpt,
};

export default function ArticlePage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/news" className="text-sm text-accent hover:underline mb-6 inline-block">
        &larr; Torna alle novita
      </Link>

      <article>
        <div className="flex items-center gap-3 mb-4">
          <Badge variant="green">{article.category}</Badge>
          <span className="text-sm text-text-secondary">{formatDate(article.date)}</span>
        </div>

        <h1 className="text-3xl font-bold text-primary mb-6">{article.title}</h1>

        <div className="prose max-w-none text-foreground leading-relaxed space-y-4">
          <p>
            Siamo entusiasti di annunciare il lancio ufficiale di <strong>Prenoty</strong>, l&apos;app che rivoluziona il modo di prenotare servizi presso parrucchieri, barbieri, centri estetici e molto altro.
          </p>

          <h2 className="text-xl font-bold text-primary mt-8 mb-3">Cosa puoi fare con Prenoty?</h2>

          <p><strong>Se sei un cliente:</strong></p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Cerca negozi nella tua zona per nome, categoria o posizione</li>
            <li>Prenota un servizio in pochi tap: scegli servizio, data, orario e operatore</li>
            <li>Ricevi promemoria automatici prima dell&apos;appuntamento</li>
            <li>Comunica con i negozi tramite la chat integrata</li>
            <li>Lascia recensioni e salva i tuoi negozi preferiti</li>
          </ul>

          <p><strong>Se sei un negoziante:</strong></p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Gestisci le prenotazioni con un calendario intuitivo</li>
            <li>Configura servizi, operatori e orari in pochi minuti</li>
            <li>Monitora le statistiche del tuo negozio</li>
            <li>Comunica direttamente con i clienti</li>
            <li>Gestisci i clienti problematici con il sistema no-show</li>
          </ul>

          <h2 className="text-xl font-bold text-primary mt-8 mb-3">Completamente gratuito</h2>

          <p>
            Prenoty e <strong>gratis al 100%</strong>, sia per i clienti che per i negozianti. Nessun abbonamento, nessun costo nascosto.
          </p>

          <p>
            Scarica l&apos;app e inizia subito! Consulta le nostre <Link href="/guide" className="text-accent hover:underline">guide</Link> per scoprire tutte le funzionalita.
          </p>
        </div>
      </article>
    </div>
  );
}
