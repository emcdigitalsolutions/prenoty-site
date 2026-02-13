const steps = [
  {
    number: "1",
    title: "Cerca il negozio",
    description:
      "Apri l'app e cerca per nome, categoria o posizione. Scopri i negozi vicino a te con recensioni e servizi.",
  },
  {
    number: "2",
    title: "Scegli il servizio",
    description:
      "Seleziona il servizio che desideri, vedi il prezzo e la durata. Scegli il tuo operatore preferito.",
  },
  {
    number: "3",
    title: "Prenota data e ora",
    description:
      "Visualizza gli slot disponibili in tempo reale. Scegli il giorno e l'orario che preferisci.",
  },
  {
    number: "4",
    title: "Conferma e vai!",
    description:
      "Ricevi la conferma istantanea e un promemoria automatico prima dell'appuntamento.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Come funziona
          </h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Prenotare non e mai stato cosi semplice
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 rounded-full bg-accent text-white text-2xl font-bold flex items-center justify-center mx-auto mb-4">
                {step.number}
              </div>
              <h3 className="text-lg font-semibold text-primary mb-2">
                {step.title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                {step.description}
              </p>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 right-0 w-8">
                  <svg className="w-full text-border" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
