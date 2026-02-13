export type FAQItem = {
  question: string;
  answer: string;
};

export type FAQCategory = {
  title: string;
  icon: string;
  items: FAQItem[];
};

export const faqData: FAQCategory[] = [
  {
    title: "Account e Accesso",
    icon: "user",
    items: [
      {
        question: "Come creo un account su Prenoty?",
        answer:
          "Scarica l'app, tocca 'Crea un account', inserisci i tuoi dati e verifica l'email. Puoi anche registrarti con Google o Apple per un accesso ancora piu rapido.",
      },
      {
        question: "Posso usare Prenoty sia come cliente che come negoziante?",
        answer:
          "Si, ma con account separati. L'account cliente e quello negoziante sono due profili distinti con funzionalita diverse.",
      },
      {
        question: "Ho dimenticato la password, come la recupero?",
        answer:
          "Nella schermata di login, tocca 'Password dimenticata'. Inserisci la tua email e riceverai un link per reimpostare la password.",
      },
      {
        question: "Posso cambiare la mia email?",
        answer:
          "No, l'indirizzo email non puo essere modificato dopo la registrazione. Se hai bisogno di cambiarlo, contattaci.",
      },
      {
        question: "Come elimino il mio account?",
        answer:
          "Vai su Profilo > Elimina account. Dovrai confermare con la tua password. L'eliminazione e irreversibile.",
      },
      {
        question: "Prenoty e gratuito?",
        answer:
          "Si! Prenoty e completamente gratuito sia per i clienti che per i negozianti. Non ci sono costi nascosti o abbonamenti.",
      },
    ],
  },
  {
    title: "Prenotazioni Clienti",
    icon: "calendar",
    items: [
      {
        question: "Come prenoto un appuntamento?",
        answer:
          "Cerca il negozio, scegli il servizio, seleziona data e orario tra quelli disponibili, scegli l'operatore e conferma. Riceverai una notifica di conferma.",
      },
      {
        question: "Posso cancellare una prenotazione?",
        answer:
          "Si, puoi cancellare una prenotazione dalla sezione 'Le mie prenotazioni'. Il negozio verra notificato e lo slot tornera disponibile.",
      },
      {
        question: "Cosa sono gli slot consigliati?",
        answer:
          "Gli slot con l'icona verde sono quelli che ottimizzano l'agenda del negozio. Prenotando in questi orari aiuti il negozio a gestire meglio la giornata.",
      },
      {
        question: "Posso prenotare per un'altra persona?",
        answer:
          "Al momento la prenotazione e personale e legata al tuo account. Il negoziante puo pero creare prenotazioni manuali per i suoi clienti.",
      },
      {
        question: "Ricevero un promemoria prima dell'appuntamento?",
        answer:
          "Si, riceverai notifiche di promemoria automatiche prima dell'appuntamento, cosi non lo dimenticherai.",
      },
      {
        question: "Cosa succede se non mi presento?",
        answer:
          "Il negoziante puo segnalare la tua assenza come 'pacco'. Dopo un certo numero di assenze (di solito 3), potresti essere bloccato da quel negozio.",
      },
    ],
  },
  {
    title: "Negozio e Gestione",
    icon: "shop",
    items: [
      {
        question: "Come registro il mio negozio?",
        answer:
          "Scarica l'app, seleziona 'Sono un negoziante' durante la registrazione, inserisci i dati del negozio e verifica l'email. Poi configura servizi, operatori e orari.",
      },
      {
        question: "Quanti operatori posso aggiungere?",
        answer:
          "Non c'e limite al numero di operatori. Puoi aggiungerne quanti ne servono al tuo negozio.",
      },
      {
        question: "Come gestisco i giorni di chiusura?",
        answer:
          "Vai su Gestione Negozio > Festivi. Puoi aggiungere chiusure singole o ricorrenti (come Natale). Le prenotazioni esistenti nella data di chiusura verranno automaticamente cancellate.",
      },
      {
        question: "Posso creare prenotazioni per i clienti?",
        answer:
          "Si! Tocca 'Nuova prenotazione' nel calendario. Puoi scegliere un cliente registrato o inserire i dati manualmente (nome, cognome, telefono).",
      },
      {
        question: "Come blocco un cliente che non si presenta?",
        answer:
          "Puoi segnalare un 'pacco' dalla prenotazione oppure bloccare manualmente dalla sezione Utenti Registrati. Il blocco impedisce al cliente di prenotare.",
      },
      {
        question: "Come configuro la soglia pacchi?",
        answer:
          "Vai su Gestione Negozio > Impostazioni e modifica la soglia pacchi. Il valore predefinito e 3.",
      },
      {
        question: "Posso modificare gli orari di un singolo operatore?",
        answer:
          "Si, ogni operatore ha i propri orari lavorativi configurabili giorno per giorno. Gli orari dell'operatore devono rientrare negli orari di apertura del negozio.",
      },
      {
        question: "Come vedo le statistiche del mio negozio?",
        answer:
          "Nella sezione Statistiche puoi vedere prenotazioni completate, fatturato, servizi piu richiesti, orari popolari e distribuzione giornaliera, filtrando per settimana, mese o anno.",
      },
    ],
  },
  {
    title: "Chat e Comunicazione",
    icon: "chat",
    items: [
      {
        question: "La chat funziona in tempo reale?",
        answer:
          "Si, i messaggi vengono recapitati istantaneamente. Se l'altro utente non e online, ricevera una notifica push.",
      },
      {
        question: "Posso eliminare una conversazione?",
        answer:
          "Si, puoi eliminare una conversazione dalla sezione Messaggi. I messaggi restano pero visibili dalla pagina della prenotazione collegata.",
      },
      {
        question: "Ricevo notifiche per i nuovi messaggi?",
        answer:
          "Si, riceverai una notifica push ogni volta che ricevi un nuovo messaggio, a patto di avere le notifiche abilitate sul tuo dispositivo.",
      },
    ],
  },
  {
    title: "Problemi Tecnici",
    icon: "help",
    items: [
      {
        question: "L'app non si apre, cosa faccio?",
        answer:
          "Prova a chiudere completamente l'app e riaprirla. Se il problema persiste, verifica di avere l'ultima versione installata dallo store.",
      },
      {
        question: "Non ricevo le notifiche push.",
        answer:
          "Verifica che le notifiche siano abilitate nelle impostazioni del tuo dispositivo per l'app Prenoty. Controlla anche che la modalita 'Non disturbare' non sia attiva.",
      },
      {
        question: "La prenotazione non va a buon fine.",
        answer:
          "Lo slot potrebbe essere stato prenotato da un altro utente nel frattempo. Prova a selezionare un orario diverso. Se il problema persiste, contattaci.",
      },
      {
        question: "Come contatto l'assistenza?",
        answer:
          "Puoi contattarci tramite la pagina Contatti del sito, oppure scrivendo a support@prenoty.it.",
      },
    ],
  },
];
