import type { Metadata } from "next";
import ContactForm from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contatti",
  description: "Contattaci per domande, suggerimenti o assistenza su Prenoty.",
};

export default function ContattiPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-primary mb-4">
          Contattaci
        </h1>
        <p className="text-text-secondary text-lg">
          Hai domande o suggerimenti? Siamo qui per aiutarti.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white rounded-xl border border-border p-5 text-center">
          <div className="w-10 h-10 rounded-full bg-accent/10 text-accent flex items-center justify-center mx-auto mb-3">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
            </svg>
          </div>
          <h3 className="font-semibold text-primary text-sm mb-1">Email</h3>
          <p className="text-text-secondary text-sm">support@prenoty.it</p>
        </div>

        <div className="bg-white rounded-xl border border-border p-5 text-center">
          <div className="w-10 h-10 rounded-full bg-blue/10 text-blue flex items-center justify-center mx-auto mb-3">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="font-semibold text-primary text-sm mb-1">Risposta</h3>
          <p className="text-text-secondary text-sm">Entro 24-48 ore</p>
        </div>

        <div className="bg-white rounded-xl border border-border p-5 text-center">
          <div className="w-10 h-10 rounded-full bg-accent/10 text-accent flex items-center justify-center mx-auto mb-3">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z" />
            </svg>
          </div>
          <h3 className="font-semibold text-primary text-sm mb-1">FAQ</h3>
          <p className="text-text-secondary text-sm">
            <a href="/faq" className="text-accent hover:underline">Consulta le FAQ</a>
          </p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-border p-6 md:p-8">
        <h2 className="text-xl font-bold text-primary mb-6">
          Invia un messaggio
        </h2>
        <ContactForm />
      </div>
    </div>
  );
}
