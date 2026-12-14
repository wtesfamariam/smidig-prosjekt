// =========================
// DAGENS DATO OG HILSEN
// =========================

function oppdaterDatoOgHilsen() {
  // Henter dagens dato fra enheten
  const dato = new Date();

  // Formaterer datoen basert på valgt språk
  const datoTekst = dato.toLocaleDateString(appLocale(), {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  // Gjør første bokstav stor
  const formatertDato = datoTekst.charAt(0).toUpperCase() + datoTekst.slice(1);

  // Viser dagens dato
  document.getElementById("dagens-dato").textContent = formatertDato;

  // Henter klokkeslettet
  const time = dato.getHours();

  let hilsen;

  // Velger riktig hilsen basert på klokkeslett og språk
  if (time >= 5 && time < 12) {
    hilsen = appTekst("ui28");
  } else if (time >= 12 && time < 18) {
    hilsen = appTekst("ui29");
  } else if (time >= 18 && time < 23) {
    hilsen = appTekst("ui30");
  } else {
    hilsen = appTekst("ui31");
  }

  // Viser hilsenen
  document.getElementById("hilsen").textContent = hilsen + ", Ola!";
}

// Oppdaterer dato og hilsen når siden åpnes
oppdaterDatoOgHilsen();

// Oppdaterer ved navigasjon tilbake til siden
window.addEventListener("pageshow", oppdaterDatoOgHilsen);

// Oppdaterer ved endring av språk
window.addEventListener("storage", oppdaterDatoOgHilsen);

// =========================
// FULLFØR OPPDRAG
// =========================

// Henter knappen for å fullføre oppdraget
const ferdigKnapp = document.getElementById("fullfor-oppdrag");

// Henter tallene fra statistikkortene
const antallFullfort = document.getElementById("antall-fullfort");
const antallGjenstar = document.getElementById("antall-gjenstar");

// Kjører når brukeren trykker på knappen
ferdigKnapp.addEventListener("click", function () {
  // Finner oppdragskortet
  const oppdrag = ferdigKnapp.closest(".oppdrag-kort");

  // Hindrer at oppdraget fullføres flere ganger
  if (oppdrag.hidden) {
    return;
  }

  // Skjuler det fullførte oppdraget
  oppdrag.hidden = true;

  // Øker antall fullførte oppgaver
  antallFullfort.textContent = Number(antallFullfort.textContent) + 1;

  // Reduserer antall gjenstående oppgaver
  antallGjenstar.textContent = Math.max(
    0,
    Number(antallGjenstar.textContent) - 1,
  );
});

// =========================
// VEIBESKRIVELSE
// =========================

// Henter knappen for veibeskrivelse
const veibeskrivelse = document.getElementById("veibeskrivelse");

// Åpner Google Maps
veibeskrivelse.addEventListener("click", function () {
  // Adressen til oppdraget
  const adresse = "Kirkegata 25, Oslo";

  // Åpner veibeskrivelse i en ny fane
  window.open(
    "https://www.google.com/maps/dir/?api=1&destination=" +
      encodeURIComponent(adresse),
    "_blank",
    "noopener,noreferrer",
  );
});

// =========================
// RING KUNDEN
// =========================

// Henter knappene og popup-vinduet
const ringKunden = document.getElementById("ring-kunden");
const ringPopup = document.getElementById("ring-popup");
const bekreftRing = document.getElementById("bekreft-ring");
const avbrytRing = document.getElementById("avbryt-ring");

const ringTittel = document.getElementById("ring-tittel");
const ringTekst = document.getElementById("ring-tekst");

// Hjelpefunksjon for å oversette dynamiske tekster
function settOversattTekst(element, nokkel) {
  element.dataset.tekst = nokkel;
  element.textContent = appTekst(nokkel);
}

// Åpner popup-vinduet
ringKunden.addEventListener("click", function () {
  // Tilbakestiller teksten på valgt språk
  settOversattTekst(ringTittel, "ui12");
  settOversattTekst(ringTekst, "ui22");

  bekreftRing.hidden = false;

  settOversattTekst(bekreftRing, "ui23");
  settOversattTekst(avbrytRing, "ui24");

  ringPopup.showModal();
});

// Simulerer en oppringing
bekreftRing.addEventListener("click", function () {
  settOversattTekst(ringTittel, "ui25");
  settOversattTekst(ringTekst, "ui26");

  bekreftRing.hidden = true;

  settOversattTekst(avbrytRing, "ui27");
});

// Lukker popup-vinduet
avbrytRing.addEventListener("click", function () {
  ringPopup.close();
});

// =========================
// VARSLER
// =========================

// Henter knappene, popupen og den røde prikken
const varsler = document.getElementById("varsler");
const varselPopup = document.getElementById("varsel-popup");
const lukkVarsler = document.getElementById("lukk-varsler");
const varselPrikk = document.querySelector(".varsel-prikk");

// Åpner popupen når brukeren trykker på bjella
varsler.addEventListener("click", function () {
  varselPopup.showModal();
});

// Lukker popupen
lukkVarsler.addEventListener("click", function () {
  varselPopup.close();
});

// Fjerner den røde prikken når popupen lukkes
varselPopup.addEventListener("close", function () {
  varselPrikk.hidden = true;
});
