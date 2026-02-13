import Button from "@/components/ui/Button";

export default function HeroSection() {
  return (
    <section className="bg-hero-bg text-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
        <div className="max-w-2xl">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
            Prenota in un{" "}
            <span className="text-accent">tap</span>
          </h1>
          <p className="text-lg md:text-xl text-white/80 mb-8 leading-relaxed">
            Trova il tuo negozio preferito, scegli il servizio e prenota in pochi secondi.
            Semplice per i clienti, potente per i negozianti.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button href="/guide" variant="primary" size="lg">
              Scopri come funziona
            </Button>
            <Button href="/contatti" variant="outline" size="lg" className="border-white text-white hover:bg-white hover:text-primary">
              Contattaci
            </Button>
          </div>
        </div>
      </div>
      {/* Decorative shape */}
      <div className="absolute -bottom-1 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 60L1440 60L1440 0C1440 0 1080 60 720 60C360 60 0 0 0 0L0 60Z" fill="#F5F6F4" />
        </svg>
      </div>
    </section>
  );
}
