import { useEffect, useState } from "react";

const INITIAL_FJELL = [
  {
    id: "valdresflye",
    navn: "Valdresflye",
    emoji: "🏔️",
    vei: "FV51",
    bilde: "/valdresflye.jpg",
    url: "https://www.vegvesen.no/trafikk/fjelloverganger/91146625?lat=61.41113&lng=8.81777&zoom=11.23",
    status: "unknown",
    statusTekst: "Sjekk live veistatus",
  },
  {
    id: "tyin-eidsbugarden",
    navn: "Tyin–Eidsbugarden",
    emoji: "❄️",
    vei: "FV252",
    bilde: "/tyin-eidsbugarden.jpg",
    url: "https://www.vegvesen.no/trafikk/fjelloverganger/91127006?lat=61.30333&lng=8.26492&zoom=11.32",
    status: "unknown",
    statusTekst: "Sjekk live veistatus",
  },
];

export function useFjelloverganger(endpointUrl = "") {
  const [fjell, setFjell] = useState(INITIAL_FJELL);
  const [laster, setLaster] = useState(Boolean(endpointUrl));

  useEffect(() => {
    if (!endpointUrl) {
      setLaster(false);
      return;
    }

    let aktiv = true;

    async function hentStatus() {
      setLaster(true);
      try {
        const res = await fetch(endpointUrl);
        if (!res.ok) throw new Error("Kunne ikke hente veistatus");

        const data = await res.json();
        if (!aktiv || !Array.isArray(data.items)) return;

        setFjell((prev) =>
          prev.map((item) => {
            const treff = data.items.find(
              (d) => d.id === item.id || d.vei === item.vei
            );
            return treff ? { ...item, ...treff } : item;
          })
        );
      } catch {
        // Beholder trygg fallback ved feil eller CORS
      } finally {
        if (aktiv) setLaster(false);
      }
    }

    hentStatus();

    return () => {
      aktiv = false;
    };
  }, [endpointUrl]);

  return { fjell, laster };
}
