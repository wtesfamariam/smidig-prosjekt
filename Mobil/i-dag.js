// =========================
// SPRÅK OG INNSTILLINGER
// =========================

// Oversettelser for dynamiske tekster på I dag-siden
const idagOversettelser = {
  no: {
    book: "+ Book jobb",
    ringSporsmal: (navn) => "Vil du ringe " + navn + "?",
    ringer: (navn) => "Ringer " + navn + "...",
  },
  en: {
    book: "+ Book job",
    ringSporsmal: (navn) => "Do you want to call " + navn + "?",
    ringer: (navn) => "Calling " + navn + "...",
  },
  pl: {
    book: "+ Zaplanuj zlecenie",
    ringSporsmal: (navn) => "Czy chcesz zadzwonić do " + navn + "?",
    ringer: (navn) => "Dzwonienie do " + navn + "...",
  },
  es: {
    book: "+ Programar trabajo",
    ringSporsmal: (navn) => "¿Quieres llamar a " + navn + "?",
    ringer: (navn) => "Llamando a " + navn + "...",
  },
};

function idagTekst() {
  return idagOversettelser[hentAppSprak()] || idagOversettelser.no;
}

// =========================
// DAGENS DATO OG HILSEN
// =========================

let brukerNavn = "Ola";

function oppdaterDatoOgHilsen() {
  const dato = new Date();

  // Formaterer datoen etter valgt språk
  const datoTekst = dato.toLocaleDateString(appLocale(), {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  const formatertDato = datoTekst.charAt(0).toUpperCase() + datoTekst.slice(1);

  document.getElementById("dagens-dato").textContent = formatertDato;

  // Velger hilsen basert på klokkeslettet
  const time = dato.getHours();

  let hilsen;

  if (time >= 5 && time < 12) {
    hilsen = appTekst("ui28");
  } else if (time >= 12 && time < 18) {
    hilsen = appTekst("ui29");
  } else if (time >= 18 && time < 23) {
    hilsen = appTekst("ui30");
  } else {
    hilsen = appTekst("ui31");
  }

  document.getElementById("hilsen").textContent =
    hilsen + ", " + brukerNavn + "!";
}

// Henter brukerens navn fra eksisterende API
fetch("/api/meg")
  .then(function (svar) {
    if (!svar.ok) return null;
    return svar.json();
  })
  .then(function (data) {
    brukerNavn = data && data.bruker ? data.bruker.navn : "Ola";

    oppdaterDatoOgHilsen();
  })
  .catch(function (feil) {
    console.error("Kunne ikke hente bruker:", feil);
  });

// =========================
// DAGENS OPPDRAG
// =========================

const antallOppgaver = document.getElementById("antall-oppgaver");
const antallFullfort = document.getElementById("antall-fullfort");
const antallGjenstar = document.getElementById("antall-gjenstar");

const oppdragListe = document.getElementById("oppdrag-liste");

const ringPopup = document.getElementById("ring-popup");
const bekreftRing = document.getElementById("bekreft-ring");
const avbrytRing = document.getElementById("avbryt-ring");

let valgtKunde = "";
let lagredeOppdrag = null;

// Viser oppdrag fra eksisterende API
function tegnOppdrag(rader) {
  lagredeOppdrag = rader;

  const ferdige = rader.filter(function (rad) {
    return rad.status === "Ferdig";
  });

  antallOppgaver.textContent = String(rader.length);
  antallFullfort.textContent = String(ferdige.length);
  antallGjenstar.textContent = String(rader.length - ferdige.length);

  oppdragListe.innerHTML = "";

  rader
    .filter(function (rad) {
      return rad.status !== "Ferdig";
    })
    .forEach(function (rad) {
      const kort = document.createElement("article");

      kort.className =
        "oppdrag-kort " + (rad.status === "Pågående" ? "pagaende" : "planlagt");

      kort.innerHTML =
        '<div class="kort-topp">' +
        '<span class="tidspunkt"></span>' +
        '<span class="status"></span>' +
        "</div>" +
        "<h3></h3>" +
        '<p class="adresse"></p>' +
        '<div class="oppdrag-knapper">' +
        '<button type="button" class="handling-knapp kart-knapp" data-tekst="ui11">Veibeskrivelse</button>' +
        '<button type="button" class="handling-knapp ring-knapp" data-tekst="ui12">Ring kunden</button>' +
        "</div>" +
        '<button type="button" class="ferdig-knapp" data-tekst="ui13">Markér oppdrag som ferdig</button>';

      kort.querySelector(".tidspunkt").textContent = rad.tid;

      // Oversetter status uten å endre verdien i databasen
      kort.querySelector(".status").textContent = appUi(rad.status);

      // Oversetter kjente oppdragstitler
      kort.querySelector("h3").textContent = appUi(rad.tittel);

      // Beholder den originale adressen
      kort.querySelector(".adresse").textContent = rad.adresse;

      kort.dataset.id = String(rad.id);
      kort.dataset.adresse = rad.adresse;
      kort.dataset.kunde = rad.kunde;

      oppdragListe.appendChild(kort);
    });

  // Oversetter knappene i de dynamiske oppdragskortene
  oppdaterAppSprak();
}

// Henter oppdrag fra eksisterende API
function hentOppdrag() {
  return fetch("/api/oppdrag")
    .then(function (svar) {
      if (svar.status === 401) {
        location.href = "index.html";
        return [];
      }

      if (!svar.ok) {
        throw new Error("Kunne ikke hente oppdrag");
      }

      return svar.json();
    })
    .then(function (rader) {
      tegnOppdrag(rader);
    })
    .catch(function (feil) {
      console.error("Feil ved henting av oppdrag:", feil);
    });
}

// =========================
// HANDLINGER PÅ OPPDRAG
// =========================

oppdragListe.addEventListener("click", function (event) {
  const kort = event.target.closest(".oppdrag-kort");

  if (!kort) return;

  // Åpner veibeskrivelse
  if (event.target.closest(".kart-knapp")) {
    window.open(
      "https://www.google.com/maps/dir/?api=1&destination=" +
        encodeURIComponent(kort.dataset.adresse),
      "_blank",
    );

    return;
  }

  // Åpner popup for å ringe kunden
  if (event.target.closest(".ring-knapp")) {
    valgtKunde = kort.dataset.kunde;

    document.getElementById("ring-tittel").textContent = appTekst("ui12");

    document.getElementById("ring-tekst").textContent =
      idagTekst().ringSporsmal(valgtKunde);

    bekreftRing.hidden = false;

    avbrytRing.textContent = appTekst("ui24");

    ringPopup.showModal();

    return;
  }

  // Markerer oppdrag som ferdig
  if (event.target.closest(".ferdig-knapp")) {
    fetch("/api/oppdrag/" + kort.dataset.id + "/ferdig", { method: "POST" })
      .then(function (svar) {
        if (!svar.ok) {
          throw new Error("Kunne ikke fullføre oppdrag");
        }

        return hentOppdrag();
      })
      .catch(function (feil) {
        console.error("Feil ved fullføring av oppdrag:", feil);
      });
  }
});

// Simulert oppringing
bekreftRing.addEventListener("click", function () {
  document.getElementById("ring-tittel").textContent =
    idagTekst().ringer(valgtKunde);

  document.getElementById("ring-tekst").textContent = appTekst("ui26");

  bekreftRing.hidden = true;

  avbrytRing.textContent = appTekst("ui27");
});

// Lukker ringevinduet
avbrytRing.addEventListener("click", function () {
  ringPopup.close();
});

// =========================
// VARSLER
// =========================

const varsler = document.getElementById("varsler");
const varselPopup = document.getElementById("varsel-popup");
const lukkVarsler = document.getElementById("lukk-varsler");
const varselPrikk = document.querySelector(".varsel-prikk");

// Åpner popupen når brukeren trykker på bjella
varsler.addEventListener("click", function () {
  varselPopup.showModal();
});

// Lukker popupen når brukeren trykker på Lukk
lukkVarsler.addEventListener("click", function () {
  varselPopup.close();
});

// Fjerner den røde prikken når popupen lukkes
varselPopup.addEventListener("close", function () {
  varselPrikk.hidden = true;
});

// =========================
// SYNKRONISERING
// =========================

function oppdaterIdagInnstillinger() {
  // Bruker appens felles språk og mørkemodus
  lastAppInnstillinger();

  // Oppdaterer dato og hilsen
  oppdaterDatoOgHilsen();

  // Oppdaterer bookingknappen
  document.getElementById("book-ny-jobb").textContent = idagTekst().book;

  // Oppdaterer eksisterende oppdrag med valgt språk
  if (lagredeOppdrag !== null) {
    tegnOppdrag(lagredeOppdrag);
  }

  // Oppdaterer ringevinduet dersom det er åpent
  if (ringPopup.open) {
    document.getElementById("ring-tittel").textContent = bekreftRing.hidden
      ? idagTekst().ringer(valgtKunde)
      : appTekst("ui12");

    document.getElementById("ring-tekst").textContent = bekreftRing.hidden
      ? appTekst("ui26")
      : idagTekst().ringSporsmal(valgtKunde);

    avbrytRing.textContent = bekreftRing.hidden
      ? appTekst("ui27")
      : appTekst("ui24");
  }
}

// Oppdaterer innstillinger ved navigasjon
window.addEventListener("pageshow", oppdaterIdagInnstillinger);

// Oppdaterer innstillinger fra andre faner
window.addEventListener("storage", oppdaterIdagInnstillinger);

// Laster inn innstillinger og oppdrag
oppdaterIdagInnstillinger();
hentOppdrag();
