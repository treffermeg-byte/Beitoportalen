import { useEffect, useState } from "react";

const STANDARD_FJELL = [
  {
    id: "valdresflye",
    navn: "Valdresflye",
    vei: "Fv. 51",
    veg: "Fv. 51",
    emoji: "🏔️",
    bilde: "/valdresflye.jpg",
    url: "https://www.vegvesen.no/trafikk/",
    status: "unknown",
    statusTekst: "Laster...",
    farge: "gra",
  },
  {
    id: "filefjell",
    navn: "Filefjell",
    vei: "E16",
    veg: "E16",
    emoji: "⛰️",
    bilde: "/Bitihorn.jpg",
    url: "https://www.vegvesen.no/trafikk/",
    status: "unknown",
    statusTekst: "Laster...",
    farge: "gra",
  },
  {
    id: "hemsedalsfjellet",
    navn: "Hemsedalsfjellet",
    vei: "Rv. 52",
    veg: "Rv. 52",
    emoji: "❄️",
    bilde: "/Synshorn.jpg",
    url: "https://www.vegvesen.no/trafikk/",
    status: "unknown",
    statusTekst: "Laster...",
    farge: "gra",
  },
  {
    id: "sognefjellet",
    navn: "Sognefjellet",
    vei: "Fv. 55",
    veg: "Fv. 55",
    emoji: "🌨️",
    bilde: "/Knutshøe.jpg",
    url: "https://www.vegvesen.no/trafikk/",
    status: "unknown",
    statusTekst: "Laster...",
    farge: "gra",
  },
];

function mapStatusCode(item) {
  if (item?.status === "open" || item?.status === "closed" || item?.status === "restricted") {
    return item.status;
  }
  if (item?.farge === "rod") return "closed";
  if (item?.farge === "gul") return "restricted";
  if (item?.farge === "gronn") return "open";

  const tekst = String(item?.status ?? item?.statusTekst ?? "").toLowerCase();
  if (tekst.includes("stengt") || tekst.includes("closed")) return "closed";
  if (tekst.includes("kolonne") || tekst.includes("begrens") || tekst.includes("melding")) {
    return "restricted";
  }
  if (tekst.includes("åpen") || tekst.includes("ingen aktive meldinger")) return "open";
  return "unknown";
}

function normaliserListe(liste) {
  if (!Array.isArray(liste) || liste.length === 0) {
    return STANDARD_FJELL;
  }

  return liste.map((item, index) => {
    const base = STANDARD_FJELL[index] || STANDARD_FJELL[0];
    const veiNavn = item?.vei ?? item?.veg ?? base.vei;
    const tekst = item?.statusTekst ?? (typeof item?.status === "string" ? item.status : base.statusTekst);

    return {
      ...base,
      ...item,
      id: item?.id ?? base.id,
      navn: item?.navn ?? base.navn,
      vei: veiNavn,
      veg: veiNavn,
      emoji: item?.emoji ?? base.emoji,
      bilde: item?.bilde ?? base.bilde,
      url: item?.url ?? base.url,
      status: mapStatusCode(item),
      statusTekst: tekst,
    };
  });
}

export function useFjelloverganger() {
  const [overganger, setOverganger] = useState(STANDARD_FJELL);
  const [sistOppdatert, setSistOppdatert] = useState(null);
  const [laster, setLaster] = useState(false);

  async function hentStatus() {
    setLaster(true);
    try {
      const response = await fetch("/api/fjelloverganger");
      if (!response.ok) {
        throw new Error(`API-feil (${response.status})`);
      }

      const data = await response.json();
      const kildeListe = Array.isArray(data) ? data : data?.overganger;
      setOverganger(normaliserListe(kildeListe));

      if (data?.oppdatert) {
        setSistOppdatert(data.oppdatert);
      }
    } catch (error) {
      console.error("Feil ved henting av fjelloverganger:", error);
      setOverganger((prev) => {
        const sikkerPrev = Array.isArray(prev) && prev.length > 0 ? prev : STANDARD_FJELL;
        return sikkerPrev.map((o) => ({
          ...o,
          status: "unknown",
          statusTekst: "Sjekk Vegvesen trafikk",
          farge: "gra",
        }));
      });
    } finally {
      setLaster(false);
    }
  }

  useEffect(() => {
    hentStatus();
    const interval = setInterval(hentStatus, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  return {
    fjell: overganger,
    overganger,
    sistOppdatert,
    laster,
    oppdater: hentStatus,
  };
}

export default useFjelloverganger;
