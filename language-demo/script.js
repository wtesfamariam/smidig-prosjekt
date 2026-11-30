// Translations for supported languages
const translations = {
  no: {
    settings: "Innstillinger",
    selectLanguage: "Velg språk",
    home: "Hjem",
    tasks: "Dagens oppgaver",
    report: "Registrer avvik",
    profile: "Min profil",
    logout: "Logg ut",
  },

  en: {
    settings: "Settings",
    selectLanguage: "Select language",
    home: "Home",
    tasks: "Today's tasks",
    report: "Report incident",
    profile: "My profile",
    logout: "Log out",
  },

  pl: {
    settings: "Ustawienia",
    selectLanguage: "Wybierz język",
    home: "Strona główna",
    tasks: "Dzisiejsze zadania",
    report: "Zgłoś incydent",
    profile: "Mój profil",
    logout: "Wyloguj się",
  },

  es: {
    settings: "Configuración",
    selectLanguage: "Seleccionar idioma",
    home: "Inicio",
    tasks: "Tareas de hoy",
    report: "Registrar incidencia",
    profile: "Mi perfil",
    logout: "Cerrar sesión",
  },
};

// Get the language selector
const languageSelector = document.getElementById("language");

// Change the application language
function changeLanguage(language) {
  if (!Object.hasOwn(translations, language)) {
    language = "no";
  }

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.dataset.i18n;
    element.textContent = translations[language][key];
  });

  document.documentElement.lang = language;
  languageSelector.value = language;

  // Save the selected language
  localStorage.setItem("language", language);
}

// Listen for language changes
languageSelector.addEventListener("change", function () {
  changeLanguage(this.value);
});

// Load saved language or use Norwegian as default
const savedLanguage = localStorage.getItem("language") || "no";

changeLanguage(savedLanguage);
