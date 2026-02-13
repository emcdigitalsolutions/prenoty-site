export default function DownloadCTA() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-hero-bg rounded-3xl p-10 md:p-16 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Pronto a provare Prenoty?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-xl mx-auto">
            Scarica l&apos;app gratuitamente e inizia a prenotare o gestire il tuo negozio in pochi minuti.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#"
              className="inline-flex items-center justify-center gap-3 bg-white text-primary rounded-xl px-6 py-3 font-semibold hover:bg-white/90 transition-colors"
            >
              <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
              </svg>
              <div className="text-left">
                <div className="text-xs opacity-70">Scarica su</div>
                <div className="text-sm font-semibold">App Store</div>
              </div>
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center gap-3 bg-white text-primary rounded-xl px-6 py-3 font-semibold hover:bg-white/90 transition-colors"
            >
              <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
                <path d="M3.18 23.96c-.55-.28-.95-.77-1.08-1.36L2 21.5 2.1 2.56C2.1 1.7 2.8 1 3.66 1h.01L13.6 10.97 3.18 23.96zm1.4.04L16.13 12.6l3.14 3.15-14.7 8.25h.01zm16.42-9.73c.65.37.98.82.98 1.73 0 .56-.28 1.08-.75 1.34l-3.14 1.76-3.44-3.45 3.45-3.44 2.9 2.06zM4.6 1.05L16.13 12.6 13.6 10.97 4.6 1.05z" />
              </svg>
              <div className="text-left">
                <div className="text-xs opacity-70">Disponibile su</div>
                <div className="text-sm font-semibold">Google Play</div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
