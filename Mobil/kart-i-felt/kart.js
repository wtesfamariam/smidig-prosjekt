// =========================
// OPPRETTER KARTET
// =========================

// Lager kartet med midten i Trondheim
const kart = L.map("kart").setView([63.4305, 10.3951], 13);

// Ikke bruk tile.openstreetmap.org (403) eller Carto uten nøkkel.
L.tileLayer("https://tile.openstreetmap.de/{z}/{x}/{y}.png", {
  maxZoom: 18,
  attribution: "© OpenStreetMap",
}).addTo(kart);

// =========================
// GEONORGE API
// =========================

// Henter koordinater basert på adresse
async function finnKoordinater(adresse, postnummer) {
  const url =
    "https://ws.geonorge.no/adresser/v1/sok?sok=" +
    encodeURIComponent(adresse) +
    "&postnummer=" +
    postnummer +
    "&treffPerSide=1";

  const svar = await fetch(url);

  if (!svar.ok) {
    throw new Error("Kunne ikke hente adressen.");
  }

  const data = await svar.json();

  const punkt = data.adresser?.[0]?.representasjonspunkt;

  if (!punkt) {
    throw new Error("Fant ikke koordinater.");
  }

  return [punkt.lat, punkt.lon];
}

// =========================
// ARBEIDSSTEDER
// =========================

const arbeidssteder = [
  {
    navn: "Elgeseter",
    adresse: "Elgeseter gate 11",
    postnummer: "7030",
  },
  {
    navn: "Lade næringspark",
    adresse: "Ladeveien 8A",
    postnummer: "7066",
  },
];

// =========================
// ADRESSELISTE
// =========================

function startKart(rot, steder, startindeks = 0) {
  const panel = rot.querySelector(".adressepanel");
  const liste = panel.querySelector("#adresser");
  const visListe = panel.querySelector(".adresseliste-knapp");
  const kort = panel.querySelector(".adressekort");

  const knapper = [];

  // Åpner og lukker adresselisten
  function apneListe(apne) {
    liste.hidden = !apne;
    kort.hidden = apne;

    visListe.setAttribute("aria-expanded", String(apne));
  }

  // Viser valgt arbeidssted
  function fremhev(indeks) {
    const sted = steder[indeks];

    kort.querySelector("h2").textContent = sted.navn;

    kort.querySelector("p").textContent = sted.adresse + ", Trondheim";

    // Markerer valgt adresse
    knapper.forEach((knapp, i) => {
      knapp.setAttribute("aria-pressed", String(i === indeks));
    });

    // Flytter kartet til valgt arbeidssted
    if (sted.koordinater) {
      kart.setView(sted.koordinater, 16);
    }
  }

  // Lager en rad for hvert arbeidssted
  steder.forEach((sted, indeks) => {
    const knapp = document.createElement("button");

    knapp.type = "button";
    knapp.className = "adresserad";

    // Kartikon
    const ikon = document.createElement("i");

    ikon.className = "nal";
    ikon.setAttribute("aria-hidden", "true");

    // Navn på arbeidssted
    const tekst = document.createElement("span");

    tekst.textContent = sted.navn;

    // Adresse
    const adresse = document.createElement("small");

    adresse.textContent = sted.adresse;

    tekst.append(adresse);

    knapp.append(ikon, tekst);

    // Velger arbeidssted
    knapp.onclick = () => {
      fremhev(indeks);
      apneListe(false);
      visListe.focus();
    };

    liste.append(knapp);

    knapper.push(knapp);
  });

  // Hvis det ikke finnes arbeidssteder
  if (!steder.length) {
    kort.dataset.tekst = "ui54";

    kort.textContent = appTekst("ui54");

    visListe.hidden = true;

    return;
  }

  // Åpner og lukker listen
  visListe.onclick = () => {
    apneListe(liste.hidden);
  };

  // Lukker listen med Escape
  panel.onkeydown = (event) => {
    if (event.key === "Escape" && !liste.hidden) {
      apneListe(false);

      visListe.focus();
    }
  };

  // Viser første valgte arbeidssted
  fremhev(steder[startindeks] ? startindeks : 0);
}

// Starter adressepanelet
startKart(document.querySelector(".feltkart"), arbeidssteder, 1);

// =========================
// KARTMARKØRER
// =========================

// Legger til en markør for hvert arbeidssted
async function settNaler() {
  for (const sted of arbeidssteder) {
    try {
      const koordinater = await finnKoordinater(sted.adresse, sted.postnummer);

      sted.koordinater = koordinater;

      // Legger til markør på kartet
      L.marker(koordinater).addTo(kart).bindPopup(sted.navn);
    } catch (feil) {
      console.warn("Kunne ikke laste arbeidssted:", sted.navn, feil);
    }
  }

  // Henter alle gyldige koordinater
  const alleKoordinater = arbeidssteder
    .filter((sted) => sted.koordinater)
    .map((sted) => sted.koordinater);

  // Tilpasser kartet til arbeidsstedene
  if (alleKoordinater.length > 0) {
    kart.fitBounds(alleKoordinater, {
      padding: [40, 40],
      maxZoom: 16,
    });
  }
}

// Laster inn kartmarkørene
settNaler();

// =========================
// GLOBALE INNSTILLINGER
// =========================

// Oppdaterer språk og utseende
lastAppInnstillinger();

// Oppdaterer kartstørrelsen ved navigasjon
window.addEventListener("pageshow", function () {
  kart.invalidateSize();
});
