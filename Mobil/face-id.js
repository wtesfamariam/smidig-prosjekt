
// Importerer ferdig WebAuthn-bibliotek
// Kilde: https://github.com/passwordless-id/webauthn

import { client } from "https://cdn.jsdelivr.net/npm/@passwordless-id/webauthn";

// Henter knappen og meldingsfeltet fra HTML
const faceIdKnapp = document.getElementById("face-id");
const melding = document.getElementById("face-id-melding");

// Kjører når brukeren trykker på Face ID-knappen
faceIdKnapp.addEventListener("click", async function () {

    melding.hidden = true;
    faceIdKnapp.disabled = true;

    try {

        // Lager en tilfeldig sikkerhetsutfordring for prototypen
        const bytes = crypto.getRandomValues(new Uint8Array(32));
        const challenge = btoa(String.fromCharCode(...bytes))
            .replace(/\+/g, "-")
            .replace(/\//g, "_")
            .replace(/=+$/, "");

        // Sjekker om brukeren allerede har registrert en passnøkkel
        const passkeyId = localStorage.getItem("byggflyt-passkey-id");

        if (!passkeyId) {

            // Registrerer en ny passnøkkel
            const registrering = await client.register({
                user: "Ola",
                challenge: challenge,
                userVerification: "required",
                discoverable: "required",
                attestation: false
            });

            // Lagrer passnøkkelens ID lokalt for prototypen
            localStorage.setItem("byggflyt-passkey-id", registrering.id);

            melding.textContent = "Passnøkkel registrert! Trykk igjen for å logge inn.";

        } else {

            // Bruker den eksisterende passnøkkelen
            const autentisering = await client.authenticate({
                challenge: challenge,
                allowCredentials: [passkeyId],
                userVerification: "required"
            });

            // Kontrollerer at riktig passnøkkel ble brukt
            if (autentisering.id !== passkeyId) {
                throw new Error("Feil passnøkkel");
            }

            // Viser bekreftelse etter autentisering
melding.textContent = "Identitetsbekreftelse gjennomført!";

// Videresending for prototypen etter ett sekund
// Ved ekte innlogging må backend godkjenne autentiseringen først
setTimeout(function () {
    window.location.href = "i-dag.html";
}, 1000);

        }

    } catch (feil) {

        // Håndterer avbrutt eller mislykket autentisering
        melding.textContent = "Innloggingen ble avbrutt eller mislyktes.";
        console.error(feil);

    } finally {

        melding.hidden = false;
        faceIdKnapp.disabled = false;

    }
});
