import type { Metadata } from "next";
import Link from "next/link";
import Badge from "@/components/ui/Badge";
import { getArticleBySlug, formatDate } from "@/lib/news";

const article = getArticleBySlug("guida-rapida-clienti")!;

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
            Hai appena scaricato Prenoty? Ecco tutto quello che devi sapere per iniziare a prenotare.
          </p>

          <h2 className="text-xl font-bold text-primary mt-8 mb-3">1. Crea il tuo account</h2>
          <p>
            Puoi registrarti con email e password oppure accedere rapidamente con Google o Apple. Dopo la registrazione, verifica la tua email.
          </p>

          <h2 className="text-xl font-bold text-primary mt-8 mb-3">2. Trova un negozio</h2>
          <p>
            Usa la ricerca per trovare negozi per nome o categoria. Se abiliti la geolocalizzazione, vedrai i negozi piu vicini a te.
          </p>

          <h2 className="text-xl font-bold text-primary mt-8 mb-3">3. Prenota in 4 tap</h2>
          <p>
            Scegli il servizio, la data, l&apos;orario e l&apos;operatore. Conferma e il gioco e fatto! Riceverai un promemoria prima dell&apos;appuntamento.
          </p>

          <h2 className="text-xl font-bold text-primary mt-8 mb-3">4. Esplora le funzionalita</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>Preferiti</strong> - salva i negozi che ami</li>
            <li><strong>Chat</strong> - comunica con i negozi</li>
            <li><strong>Recensioni</strong> - condividi la tua esperienza</li>
            <li><strong>Storico</strong> - rivedi le prenotazioni passate</li>
          </ul>

          <p>
            Per guide piu dettagliate, visita la sezione <Link href="/guide/clienti/registrazione" className="text-accent hover:underline">Guide per i Clienti</Link>.
          </p>
        </div>
      </article>
    </div>
  );
}
