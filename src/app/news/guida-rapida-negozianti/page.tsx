import type { Metadata } from "next";
import Link from "next/link";
import Badge from "@/components/ui/Badge";
import { getArticleBySlug, formatDate } from "@/lib/news";

const article = getArticleBySlug("guida-rapida-negozianti")!;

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
            Sei un negoziante e vuoi iniziare a ricevere prenotazioni con Prenoty? Ecco come configurare il tuo negozio in pochi minuti.
          </p>

          <h2 className="text-xl font-bold text-primary mt-8 mb-3">1. Registra il negozio</h2>
          <p>
            Durante la registrazione, seleziona &quot;Sono un negoziante&quot;. Inserisci il nome del negozio e la categoria. Verifica l&apos;email per completare la registrazione.
          </p>

          <h2 className="text-xl font-bold text-primary mt-8 mb-3">2. Configura i servizi</h2>
          <p>
            Vai su Gestione Negozio e aggiungi i servizi offerti. Per ogni servizio, specifica nome, durata, prezzo e quali operatori lo offrono.
          </p>

          <h2 className="text-xl font-bold text-primary mt-8 mb-3">3. Aggiungi gli operatori</h2>
          <p>
            Crea i profili degli operatori con i loro orari di lavoro. Ogni operatore puo avere orari diversi per ogni giorno della settimana.
          </p>

          <h2 className="text-xl font-bold text-primary mt-8 mb-3">4. Imposta gli orari</h2>
          <p>
            Configura gli orari di apertura del negozio e aggiungi eventuali chiusure straordinarie o festivi.
          </p>

          <h2 className="text-xl font-bold text-primary mt-8 mb-3">5. Sei pronto!</h2>
          <p>
            Il tuo negozio e ora visibile ai clienti. Inizierai a ricevere prenotazioni direttamente nell&apos;app, con notifiche in tempo reale.
          </p>

          <p>
            Per guide piu dettagliate, visita la sezione <Link href="/guide/negozianti/registrazione" className="text-accent hover:underline">Guide per i Negozianti</Link>.
          </p>
        </div>
      </article>
    </div>
  );
}
