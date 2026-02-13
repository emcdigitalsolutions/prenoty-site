import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <h3 className="text-xl font-bold mb-3">Prenoty</h3>
            <p className="text-white/70 text-sm leading-relaxed">
              L&apos;app che semplifica le prenotazioni per clienti e negozianti.
            </p>
          </div>

          {/* Guide */}
          <div>
            <h4 className="font-semibold mb-3">Guide</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <Link href="/guide/clienti/registrazione" className="hover:text-white transition-colors">
                  Per i Clienti
                </Link>
              </li>
              <li>
                <Link href="/guide/negozianti/registrazione" className="hover:text-white transition-colors">
                  Per i Negozianti
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-white transition-colors">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Link utili */}
          <div>
            <h4 className="font-semibold mb-3">Link Utili</h4>
            <ul className="space-y-2 text-sm text-white/70">
              <li>
                <Link href="/news" className="hover:text-white transition-colors">
                  Novita
                </Link>
              </li>
              <li>
                <Link href="/contatti" className="hover:text-white transition-colors">
                  Contattaci
                </Link>
              </li>
            </ul>
          </div>

          {/* Scarica */}
          <div>
            <h4 className="font-semibold mb-3">Scarica l&apos;App</h4>
            <p className="text-sm text-white/70 mb-3">Disponibile su iOS e Android</p>
            <div className="flex flex-col gap-2">
              <span className="inline-flex items-center gap-2 bg-white/10 rounded-lg px-4 py-2 text-sm">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/></svg>
                App Store
              </span>
              <span className="inline-flex items-center gap-2 bg-white/10 rounded-lg px-4 py-2 text-sm">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor"><path d="M3.18 23.96c-.55-.28-.95-.77-1.08-1.36L2 21.5 2.1 2.56C2.1 1.7 2.8 1 3.66 1h.01L13.6 10.97 3.18 23.96zm1.4.04L16.13 12.6l3.14 3.15-14.7 8.25h.01zm16.42-9.73c.65.37.98.82.98 1.73 0 .56-.28 1.08-.75 1.34l-3.14 1.76-3.44-3.45 3.45-3.44 2.9 2.06zM4.6 1.05L16.13 12.6 13.6 10.97 4.6 1.05z"/></svg>
                Google Play
              </span>
            </div>
          </div>
        </div>

        <div className="border-t border-white/20 mt-8 pt-6 text-center text-sm text-white/50">
          <p>&copy; {new Date().getFullYear()} Prenoty. Tutti i diritti riservati.</p>
        </div>
      </div>
    </footer>
  );
}
