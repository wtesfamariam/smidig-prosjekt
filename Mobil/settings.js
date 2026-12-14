// Felles innstillinger for Byggflyt

// Rekkefølge: Norsk, Engelsk, Polsk, Spansk
const appSprak = ["no", "en", "pl", "es"];

// Oversettelser for hele appen
const appOversettelser = {
  idag: ["I dag", "Today", "Dzisiaj", "Hoy"],
  kart: ["Kart", "Map", "Mapa", "Mapa"],
  avvik: ["Avvik", "Incidents", "Zgłoszenia", "Incidencias"],
  profil: ["Profil", "Profile", "Profil", "Perfil"],

  // Innlogging
  velkommen: [
    "Velkommen tilbake",
    "Welcome back",
    "Witaj ponownie",
    "Bienvenido de nuevo",
  ],

  loggInnInfo: [
    "Logg inn for å fortsette til prosjektene dine.",
    "Log in to continue to your projects.",
    "Zaloguj się, aby przejść do swoich projektów.",
    "Inicia sesión para continuar con tus proyectos.",
  ],

  brukernavn: [
    "Brukernavn",
    "Username",
    "Nazwa użytkownika",
    "Nombre de usuario",
  ],
  passord: ["Passord", "Password", "Hasło", "Contraseña"],

  skrivBrukernavn: [
    "Skriv inn brukernavn",
    "Enter username",
    "Wpisz nazwę użytkownika",
    "Introduce tu nombre de usuario",
  ],

  skrivPassord: [
    "Skriv inn passord",
    "Enter password",
    "Wpisz hasło",
    "Introduce tu contraseña",
  ],

  visPassord: [
    "Vis passord",
    "Show password",
    "Pokaż hasło",
    "Mostrar contraseña",
  ],

  glemtPassord: [
    "Glemt passord?",
    "Forgot password?",
    "Nie pamiętasz hasła?",
    "¿Olvidaste tu contraseña?",
  ],

  glemtMelding: [
    "Kontakt administratoren din for å få nytt passord.",
    "Contact your administrator to get a new password.",
    "Skontaktuj się z administratorem, aby uzyskać nowe hasło.",
    "Contacta con tu administrador para obtener una nueva contraseña.",
  ],

  feil: [
    "Skriv inn både brukernavn og passord.",
    "Enter both username and password.",
    "Wpisz nazwę użytkownika i hasło.",
    "Introduce el nombre de usuario y la contraseña.",
  ],

  loggInn: ["Logg inn", "Log in", "Zaloguj się", "Iniciar sesión"],
  eller: ["eller", "or", "lub", "o"],

  faceId: [
    "Logg inn med Face ID",
    "Log in with Face ID",
    "Zaloguj się przez Face ID",
    "Iniciar sesión con Face ID",
  ],

  tilgang: [
    "Trenger du tilgang? Kontakt administrator.",
    "Need access? Contact your administrator.",
    "Potrzebujesz dostępu? Skontaktuj się z administratorem.",
    "¿Necesitas acceso? Contacta con tu administrador.",
  ],

  // I dag
  ui0: ["I dag", "Today", "Dzisiaj", "Hoy"],
  ui1: ["Kart", "Map", "Mapa", "Mapa"],
  ui2: ["Avvik", "Incidents", "Zgłoszenia", "Incidencias"],
  ui3: ["Profil", "Profile", "Profil", "Perfil"],
  ui4: ["Oppgaver", "Tasks", "Zadania", "Tareas"],
  ui5: ["Fullført", "Completed", "Ukończone", "Completadas"],
  ui6: ["Gjenstår", "Remaining", "Pozostałe", "Pendientes"],
  ui7: [
    "Oppdrag for dagen",
    "Today's jobs",
    "Dzisiejsze zlecenia",
    "Trabajos de hoy",
  ],
  ui8: ["Vis kart", "View map", "Pokaż mapę", "Ver mapa"],
  ui9: ["Pågående", "In progress", "W toku", "En curso"],

  ui10: [
    "Maleoppdrag - Ole Pedersen",
    "Painting job - Ole Pedersen",
    "Malowanie - Ole Pedersen",
    "Trabajo de pintura - Ole Pedersen",
  ],

  ui11: ["Veibeskrivelse", "Directions", "Wskazówki dojazdu", "Cómo llegar"],
  ui12: [
    "Ring kunden",
    "Call customer",
    "Zadzwoń do klienta",
    "Llamar al cliente",
  ],

  ui13: [
    "Markér oppdrag som ferdig",
    "Mark job as completed",
    "Oznacz jako ukończone",
    "Marcar como completado",
  ],

  ui14: ["Planlagt", "Scheduled", "Zaplanowane", "Programado"],

  ui15: [
    "Befaring - Ole Brumm",
    "Site inspection - Ole Brumm",
    "Oględziny - Ole Brumm",
    "Inspección - Ole Brumm",
  ],

  ui16: ["Varsler", "Notifications", "Powiadomienia", "Notificaciones"],
  ui17: ["Nytt oppdrag", "New job", "Nowe zlecenie", "Nuevo trabajo"],

  ui18: [
    "Du har fått et nytt oppdrag.",
    "You have a new job.",
    "Masz nowe zlecenie.",
    "Tienes un nuevo trabajo.",
  ],

  ui19: ["Påminnelse", "Reminder", "Przypomnienie", "Recordatorio"],

  ui20: [
    "Husk befaring kl. 12:00.",
    "Remember the inspection at 12:00.",
    "Pamiętaj o oględzinach o 12:00.",
    "Recuerda la inspección a las 12:00.",
  ],

  ui21: ["Lukk", "Close", "Zamknij", "Cerrar"],

  ui22: [
    "Vil du ringe Ole Pedersen?",
    "Do you want to call Ole Pedersen?",
    "Czy chcesz zadzwonić do Ole Pedersen?",
    "¿Quieres llamar a Ole Pedersen?",
  ],

  ui23: ["Ring", "Call", "Zadzwoń", "Llamar"],
  ui24: ["Avbryt", "Cancel", "Anuluj", "Cancelar"],

  ui25: [
    "Ringer Ole Pedersen...",
    "Calling Ole Pedersen...",
    "Dzwonienie do Ole Pedersen...",
    "Llamando a Ole Pedersen...",
  ],

  ui26: [
    "Simulert oppringing",
    "Simulated call",
    "Symulowane połączenie",
    "Llamada simulada",
  ],
  ui27: ["Avslutt", "End call", "Zakończ", "Finalizar"],
  ui28: ["God morgen", "Good morning", "Dzień dobry", "Buenos días"],
  ui29: ["God dag", "Good afternoon", "Dzień dobry", "Buenas tardes"],
  ui30: ["God kveld", "Good evening", "Dobry wieczór", "Buenas tardes"],
  ui31: ["God natt", "Good night", "Dobranoc", "Buenas noches"],

  // Avvik
  ui32: [
    "Meld avvik",
    "Report incident",
    "Zgłoś problem",
    "Notificar incidencia",
  ],
  ui33: ["Hva er galt?", "What is wrong?", "Co jest nie tak?", "¿Qué ocurre?"],
  ui34: ["Skade", "Damage", "Uszkodzenie", "Daño"],
  ui35: ["Mangler", "Missing items", "Braki", "Faltan elementos"],
  ui36: ["Ikke stemmer", "Incorrect", "Niezgodność", "Incorrecto"],
  ui37: ["Hvor viktig?", "Priority?", "Priorytet?", "¿Prioridad?"],
  ui38: ["Lav", "Low", "Niski", "Baja"],
  ui39: ["Normal", "Normal", "Normalny", "Normal"],
  ui40: ["Haster", "Urgent", "Pilne", "Urgente"],
  ui41: ["Legg til bilder", "Add photos", "Dodaj zdjęcia", "Añadir fotos"],
  ui42: ["+ Mer", "+ More", "+ Więcej", "+ Más"],
  ui43: ["Tilbake", "Back", "Wstecz", "Atrás"],
  ui44: [
    "Send inn avvik",
    "Submit incident",
    "Wyślij zgłoszenie",
    "Enviar incidencia",
  ],

  ui45: [
    "Skriv eller trykk på mikrofonen …",
    "Type or tap the microphone …",
    "Wpisz tekst lub naciśnij mikrofon …",
    "Escribe o pulsa el micrófono …",
  ],

  ui46: [
    "Snakk inn beskjed",
    "Dictate message",
    "Podyktuj wiadomość",
    "Dictar mensaje",
  ],

  ui47: ["Sendt: ", "Sent: ", "Wysłano: ", "Enviado: "],

  ui48: [
    "Tale støttes ikke i denne nettleseren.",
    "Speech is not supported in this browser.",
    "Ta przeglądarka nie obsługuje mowy.",
    "Este navegador no admite voz.",
  ],

  ui49: [
    "Fikk ikke tak i mikrofonen.",
    "Could not access microphone.",
    "Brak dostępu do mikrofonu.",
    "No se pudo acceder al micrófono.",
  ],

  ui50: [
    "Lytter … trykk igjen for å stoppe.",
    "Listening … tap again to stop.",
    "Słucham … naciśnij ponownie, aby zatrzymać.",
    "Escuchando … pulsa de nuevo para detener.",
  ],

  // Kart
  ui51: [
    "Dagens arbeidssteder",
    "Today's work sites",
    "Dzisiejsze miejsca pracy",
    "Lugares de trabajo de hoy",
  ],

  ui52: ["Vises på kartet", "Shown on map", "Na mapie", "En el mapa"],
  ui53: [
    "Dagens adresser",
    "Today's addresses",
    "Dzisiejsze adresy",
    "Direcciones de hoy",
  ],

  ui54: [
    "Ingen arbeidssteder i dag.",
    "No work sites today.",
    "Brak miejsc pracy na dziś.",
    "No hay lugares de trabajo hoy.",
  ],

  // Booking
  ui55: [
    "Book ny jobb",
    "Book new job",
    "Zaplanuj nowe zlecenie",
    "Programar trabajo",
  ],
  ui56: ["Kunde", "Customer", "Klient", "Cliente"],
  ui57: [
    "Hva skal gjøres?",
    "What needs to be done?",
    "Co należy zrobić?",
    "¿Qué hay que hacer?",
  ],
  ui58: ["Oppfølging", "Follow-up", "Kontrola", "Seguimiento"],
  ui59: ["Befaring", "Inspection", "Oględziny", "Inspección"],
  ui60: ["Reparasjon", "Repair", "Naprawa", "Reparación"],
  ui61: ["Annet", "Other", "Inne", "Otro"],
  ui62: ["Dato", "Date", "Data", "Fecha"],
  ui63: ["Klokkeslett", "Time", "Godzina", "Hora"],
  ui64: ["Hvor lenge?", "Duration?", "Czas trwania?", "¿Duración?"],
  ui65: ["Velg", "Select", "Wybierz", "Seleccionar"],
  ui66: ["30 min", "30 min", "30 min", "30 min"],
  ui67: ["1 time", "1 hour", "1 godzina", "1 hora"],
  ui68: ["2 timer", "2 hours", "2 godziny", "2 horas"],
  ui69: ["3 timer", "3 hours", "3 godziny", "3 horas"],
  ui70: ["Hel dag", "Full day", "Cały dzień", "Día completo"],
  ui71: ["+ Legg til notat", "+ Add note", "+ Dodaj notatkę", "+ Añadir nota"],

  ui72: [
    "Velg hva, dato og klokkeslett.",
    "Select job, date and time.",
    "Wybierz zadanie, datę i godzinę.",
    "Selecciona trabajo, fecha y hora.",
  ],

  ui73: [
    "✓ Jobben er booket!",
    "✓ Job booked!",
    "✓ Zlecenie zaplanowane!",
    "✓ ¡Trabajo programado!",
  ],
  ui74: [
    "✓ Book jobb",
    "✓ Book job",
    "✓ Zaplanuj zlecenie",
    "✓ Programar trabajo",
  ],
  ui75: [
    "Velg kunde",
    "Select customer",
    "Wybierz klienta",
    "Seleccionar cliente",
  ],

  ui76: [
    "Skriv inn navn på kunden.",
    "Enter customer name.",
    "Wpisz nazwę klienta.",
    "Introduce el nombre del cliente.",
  ],

  ui77: ["Lagre kunde", "Save customer", "Zapisz klienta", "Guardar cliente"],
  ui78: ["+ Ny kunde", "+ New customer", "+ Nowy klient", "+ Nuevo cliente"],

  ui79: [
    "Skriv en kort beskjed …",
    "Write a short message …",
    "Napisz krótką wiadomość …",
    "Escribe un mensaje breve …",
  ],

  ui80: [
    "Søk etter kunde eller adresse",
    "Search customer or address",
    "Szukaj klienta lub adresu",
    "Buscar cliente o dirección",
  ],

  ui81: [
    "Navn på kunde",
    "Customer name",
    "Nazwa klienta",
    "Nombre del cliente",
  ],
  ui82: ["Adresse", "Address", "Adres", "Dirección"],

  ui83: [
    "Ingen kunder funnet. Legg til en ny kunde under.",
    "No customers found. Add one below.",
    "Nie znaleziono klientów. Dodaj klienta poniżej.",
    "No se encontraron clientes. Añade uno abajo.",
  ],

  ui84: [
    "Du må velge hva, dato og klokkeslett.",
    "You must select job, date and time.",
    "Wybierz zadanie, datę i godzinę.",
    "Debes seleccionar trabajo, fecha y hora.",
  ],

  // Innboks
  ui85: ["Innboks", "Inbox", "Skrzynka odbiorcza", "Bandeja de entrada"],
  ui86: ["Nye", "New", "Nowe", "Nuevos"],
  ui87: [
    "Ingen flere meldinger.",
    "No more messages.",
    "Brak kolejnych wiadomości.",
    "No hay más mensajes.",
  ],
  ui88: ["Ferdig", "Done", "Gotowe", "Hecho"],
  ui89: ["Ingen nye", "No new messages", "Brak nowych", "No hay nuevos"],
  ui90: [" nye", " new", " nowe", " nuevos"],
  ui91: ["Meldinger", "Messages", "Wiadomości", "Mensajes"],

  // Sidetitler og tilgjengelighet
  ui92: [
    "Kart over dagens arbeidssteder",
    "Map of today's work sites",
    "Mapa dzisiejszych miejsc pracy",
    "Mapa de lugares de trabajo de hoy",
  ],

  ui93: [
    "Arbeidsadresser",
    "Work addresses",
    "Adresy pracy",
    "Direcciones de trabajo",
  ],
  ui94: ["Appmeny", "App menu", "Menu aplikacji", "Menú de la aplicación"],
  ui95: [
    "Kart, gjeldende fane",
    "Map, current tab",
    "Mapa, bieżąca karta",
    "Mapa, pestaña actual",
  ],
  ui96: [
    "Kart · Dagen i felt",
    "Map · Day in the field",
    "Mapa · Dzień w terenie",
    "Mapa · Día en terreno",
  ],
  ui97: [
    "I dag | Byggflyt",
    "Today | Byggflyt",
    "Dzisiaj | Byggflyt",
    "Hoy | Byggflyt",
  ],
};

// Henter lagret språk fra profilsiden
function hentAppSprak() {
  const sprak = localStorage.getItem("appLanguage") || "no";

  return appSprak.includes(sprak) ? sprak : "no";
}

// Henter riktig oversettelse
function appTekst(nokkel) {
  const sprak = hentAppSprak();
  const indeks = appSprak.indexOf(sprak);

  return appOversettelser[nokkel]?.[indeks];
}

// Oversetter dynamiske tekster fra JavaScript
function appUi(verdi) {
  const nokkel = Object.keys(appOversettelser).find(
    (key) => appOversettelser[key][0] === verdi,
  );

  return nokkel ? appTekst(nokkel) : verdi;
}

// Språkformat for dato og klokkeslett
function appLocale() {
  const formater = {
    no: "nb-NO",
    en: "en-GB",
    pl: "pl-PL",
    es: "es-ES",
  };

  return formater[hentAppSprak()];
}

// Oppdaterer språket på siden
function oppdaterAppSprak() {
  document.documentElement.lang = hentAppSprak();

  document.querySelectorAll("[data-tekst]").forEach((element) => {
    const verdi = appTekst(element.dataset.tekst);

    if (verdi !== undefined) {
      element.textContent = verdi;
    }
  });

  document.querySelectorAll("[data-placeholder]").forEach((element) => {
    const verdi = appTekst(element.dataset.placeholder);

    if (verdi !== undefined) {
      element.placeholder = verdi;
    }
  });

  document.querySelectorAll("[data-aria]").forEach((element) => {
    const verdi = appTekst(element.dataset.aria);

    if (verdi !== undefined) {
      element.setAttribute("aria-label", verdi);
    }
  });
}

// Oppdaterer lysmodus og mørkemodus
function oppdaterAppTema() {
  const tema = localStorage.getItem("appTheme") || "system";

  const systemMork = window.matchMedia("(prefers-color-scheme: dark)").matches;

  const mork = tema === "dark" || (tema === "system" && systemMork);

  document.documentElement.classList.toggle("dark", mork);
}

// Laster inn alle felles innstillinger
function lastAppInnstillinger() {
  oppdaterAppTema();
  oppdaterAppSprak();
}

// Setter tema med en gang
oppdaterAppTema();

// Laster inn innstillinger når siden er klar
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", lastAppInnstillinger);
} else {
  lastAppInnstillinger();
}

// Beholder innstillingene ved navigasjon
window.addEventListener("pageshow", lastAppInnstillinger);

// Følger systemets lys- og mørkemodus
window
  .matchMedia("(prefers-color-scheme: dark)")
  .addEventListener("change", oppdaterAppTema);

// Oppdaterer ved endringer fra andre faner
window.addEventListener("storage", lastAppInnstillinger);
