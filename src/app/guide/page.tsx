import type { Metadata } from "next";
import Link from "next/link";
import Card from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Guide",
  description: "Guide complete per clienti e negozianti su come usare Prenoty.",
};

const clientGuides = [
  { title: "Registrazione e Login", href: "/guide/clienti/registrazione", desc: "Crea il tuo account e accedi all'app" },
  { title: "Cerca Negozi", href: "/guide/clienti/cerca-negozi", desc: "Trova i negozi nella tua zona" },
  { title: "Come Prenotare", href: "/guide/clienti/come-prenotare", desc: "Prenota un servizio passo dopo passo" },
  { title: "Gestione Prenotazioni", href: "/guide/clienti/gestione-prenotazioni", desc: "Visualizza e gestisci le tue prenotazioni" },
  { title: "Negozi Preferiti", href: "/guide/clienti/preferiti", desc: "Salva i tuoi negozi del cuore" },
  { title: "Recensioni", href: "/guide/clienti/recensioni", desc: "Lascia e leggi le recensioni" },
  { title: "Chat con i Negozi", href: "/guide/clienti/chat", desc: "Comunica direttamente con i negozi" },
  { title: "Profilo e Impostazioni", href: "/guide/clienti/profilo", desc: "Gestisci il tuo profilo" },
  { title: "Invita Amici", href: "/guide/clienti/invita-amici", desc: "Condividi Prenoty con i tuoi amici" },
];

const merchantGuides = [
  { title: "Registrazione Negozio", href: "/guide/negozianti/registrazione", desc: "Registra il tuo negozio su Prenoty" },
  { title: "La tua Dashboard", href: "/guide/negozianti/dashboard", desc: "Panoramica della tua attivita" },
  { title: "Calendario Prenotazioni", href: "/guide/negozianti/calendario", desc: "Gestisci il calendario appuntamenti" },
  { title: "Gestione Servizi", href: "/guide/negozianti/servizi", desc: "Configura i servizi offerti" },
  { title: "Gestione Operatori", href: "/guide/negozianti/operatori", desc: "Aggiungi e gestisci gli operatori" },
  { title: "Orari e Festivi", href: "/guide/negozianti/orari", desc: "Imposta orari e chiusure" },
  { title: "Impostazioni Negozio", href: "/guide/negozianti/impostazioni", desc: "Configura il tuo negozio" },
  { title: "Utenti Registrati", href: "/guide/negozianti/utenti", desc: "Gestisci i tuoi clienti" },
  { title: "Statistiche", href: "/guide/negozianti/statistiche", desc: "Analizza l'andamento del negozio" },
  { title: "Chat con i Clienti", href: "/guide/negozianti/chat", desc: "Comunica con i tuoi clienti" },
  { title: "Recensioni e Risposte", href: "/guide/negozianti/recensioni", desc: "Gestisci le recensioni ricevute" },
  { title: "Sistema Pacchi (No-Show)", href: "/guide/negozianti/no-show", desc: "Gestisci i clienti che non si presentano" },
];

function GuideGrid({ guides }: { guides: typeof clientGuides }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {guides.map((guide) => (
        <Link key={guide.href} href={guide.href}>
          <Card hover className="h-full">
            <h3 className="font-semibold text-primary mb-1 text-sm">{guide.title}</h3>
            <p className="text-text-secondary text-xs leading-relaxed">{guide.desc}</p>
          </Card>
        </Link>
      ))}
    </div>
  );
}

export default function GuidePage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-primary mb-2">Guide Prenoty</h1>
      <p className="text-text-secondary mb-10">
        Tutto quello che ti serve per usare Prenoty al meglio.
      </p>

      <section className="mb-12">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-accent/10 text-accent flex items-center justify-center">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-primary">Per i Clienti</h2>
        </div>
        <GuideGrid guides={clientGuides} />
      </section>

      <section>
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-blue/10 text-blue flex items-center justify-center">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 21v-7.5a.75.75 0 01.75-.75h3a.75.75 0 01.75.75V21m-4.5 0H2.36m11.14 0H18m0 0h3.64m-1.39 0V9.349m-16.5 11.65V9.35m0 0a3.001 3.001 0 003.75-.615A2.993 2.993 0 009.75 9.75c.896 0 1.7-.393 2.25-1.016a2.993 2.993 0 002.25 1.016c.896 0 1.7-.393 2.25-1.016a3.001 3.001 0 003.75.614m-16.5 0a3.004 3.004 0 01-.621-4.72L4.318 3.44A1.5 1.5 0 015.378 3h13.243a1.5 1.5 0 011.06.44l1.19 1.189a3 3 0 01-.621 4.72m-13.5 8.65h3.75a.75.75 0 00.75-.75V13.5a.75.75 0 00-.75-.75H6.75a.75.75 0 00-.75.75v3.15c0 .415.336.75.75.75z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-primary">Per i Negozianti</h2>
        </div>
        <GuideGrid guides={merchantGuides} />
      </section>
    </div>
  );
}
