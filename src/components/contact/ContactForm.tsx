"use client";

import { useState } from "react";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="text-center py-10">
        <div className="w-16 h-16 rounded-full bg-accent/10 text-accent flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-primary mb-2">Messaggio inviato!</h3>
        <p className="text-text-secondary">
          Grazie per averci contattato. Ti risponderemo il prima possibile.
        </p>
      </div>
    );
  }

  return (
    <form
      name="contact"
      method="POST"
      data-netlify="true"
      netlify-honeypot="bot-field"
      onSubmit={(e) => {
        e.preventDefault();
        const form = e.target as HTMLFormElement;
        const formData = new FormData(form);

        fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams(formData as unknown as Record<string, string>).toString(),
        })
          .then(() => setSubmitted(true))
          .catch(() => alert("Errore nell'invio. Riprova."));
      }}
    >
      <input type="hidden" name="form-name" value="contact" />
      <p className="hidden">
        <label>
          Non compilare: <input name="bot-field" />
        </label>
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-primary mb-1.5">
            Nome *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-primary text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
            placeholder="Il tuo nome"
          />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-primary mb-1.5">
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-primary text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
            placeholder="nome@email.com"
          />
        </div>
      </div>

      <div className="mb-4">
        <label htmlFor="subject" className="block text-sm font-medium text-primary mb-1.5">
          Oggetto *
        </label>
        <select
          id="subject"
          name="subject"
          required
          className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-primary text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent"
        >
          <option value="">Seleziona un argomento</option>
          <option value="assistenza">Assistenza tecnica</option>
          <option value="account">Problema con l&apos;account</option>
          <option value="negozio">Registrazione negozio</option>
          <option value="suggerimento">Suggerimento</option>
          <option value="altro">Altro</option>
        </select>
      </div>

      <div className="mb-6">
        <label htmlFor="message" className="block text-sm font-medium text-primary mb-1.5">
          Messaggio *
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          className="w-full px-4 py-2.5 rounded-xl border border-border bg-background text-primary text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 focus:border-accent resize-none"
          placeholder="Descrivi la tua richiesta..."
        />
      </div>

      <button
        type="submit"
        className="w-full sm:w-auto px-8 py-3 bg-accent text-white font-semibold rounded-full hover:bg-accent-dark transition-colors focus:outline-none focus:ring-2 focus:ring-accent/50 focus:ring-offset-2"
      >
        Invia messaggio
      </button>
    </form>
  );
}
