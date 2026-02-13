"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

type GuideLink = {
  label: string;
  href: string;
};

type GuideSection = {
  title: string;
  links: GuideLink[];
};

const guideSections: GuideSection[] = [
  {
    title: "Per i Clienti",
    links: [
      { label: "Registrazione e Login", href: "/guide/clienti/registrazione" },
      { label: "Cerca Negozi", href: "/guide/clienti/cerca-negozi" },
      { label: "Come Prenotare", href: "/guide/clienti/come-prenotare" },
      { label: "Gestione Prenotazioni", href: "/guide/clienti/gestione-prenotazioni" },
      { label: "Negozi Preferiti", href: "/guide/clienti/preferiti" },
      { label: "Recensioni", href: "/guide/clienti/recensioni" },
      { label: "Chat con i Negozi", href: "/guide/clienti/chat" },
      { label: "Profilo e Impostazioni", href: "/guide/clienti/profilo" },
      { label: "Invita Amici", href: "/guide/clienti/invita-amici" },
    ],
  },
  {
    title: "Per i Negozianti",
    links: [
      { label: "Registrazione Negozio", href: "/guide/negozianti/registrazione" },
      { label: "La tua Dashboard", href: "/guide/negozianti/dashboard" },
      { label: "Calendario Prenotazioni", href: "/guide/negozianti/calendario" },
      { label: "Gestione Servizi", href: "/guide/negozianti/servizi" },
      { label: "Gestione Operatori", href: "/guide/negozianti/operatori" },
      { label: "Orari e Festivi", href: "/guide/negozianti/orari" },
      { label: "Impostazioni Negozio", href: "/guide/negozianti/impostazioni" },
      { label: "Utenti Registrati", href: "/guide/negozianti/utenti" },
      { label: "Statistiche", href: "/guide/negozianti/statistiche" },
      { label: "Chat con i Clienti", href: "/guide/negozianti/chat" },
      { label: "Recensioni e Risposte", href: "/guide/negozianti/recensioni" },
      { label: "Sistema Pacchi (No-Show)", href: "/guide/negozianti/no-show" },
    ],
  },
];

export default function GuideSidebar() {
  const pathname = usePathname();
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    "Per i Clienti": pathname.includes("/clienti"),
    "Per i Negozianti": pathname.includes("/negozianti"),
  });

  const toggleSection = (title: string) => {
    setOpenSections((prev) => ({ ...prev, [title]: !prev[title] }));
  };

  return (
    <aside className="w-full lg:w-64 shrink-0">
      <nav className="sticky top-20 space-y-4">
        {guideSections.map((section) => (
          <div key={section.title}>
            <button
              onClick={() => toggleSection(section.title)}
              className="flex items-center justify-between w-full text-left font-semibold text-primary py-2"
            >
              {section.title}
              <svg
                className={`w-4 h-4 transition-transform ${openSections[section.title] ? "rotate-180" : ""}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {openSections[section.title] && (
              <ul className="ml-2 space-y-1 border-l-2 border-border pl-3">
                {section.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`block py-1.5 text-sm transition-colors ${
                        pathname === link.href
                          ? "text-accent font-medium border-l-2 border-accent -ml-[calc(0.75rem+2px)] pl-[calc(0.75rem)] "
                          : "text-text-secondary hover:text-primary"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </nav>
    </aside>
  );
}
