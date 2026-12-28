import { useEffect, useState } from "react";

const STANDARD_FJELL = [
  {
    id: "valdresflye",
    navn: "Valdresflye",
    vei: "Fv. 51",
    emoji: "🏔️",
    bilde: "/valdresflye.jpg",
    url: "https://www.vegvesen.no/trafikk/#/?lat=61.36&lng=8.85&zoom=10",
    status: "unknown",
    statusTekst: "Sjekk live status",
  },
  {
    id: "filefjell",
    navn: "Filefjell",
    vei: "E16",
    emoji: "⛰️",
    bilde: "/Valdres.jpg",
    url: "https://www.vegvesen.no/trafikk/#/?lat=61.06&lng=8.25&zoom=10",
    status: "unknown",
    statusTekst: "Sjekk live status",
  },
  {
    id: "hemsedalsfjellet",
    navn: "Hemsedalsfjellet",
    vei: "Rv. 52",
    emoji: "❄️",
    bilde: "/valdresflye.jpg",
    url: "https://www.vegvesen.no/trafikk/#/?lat=60.95&lng=8.45&zoom=10",
    status: "unknown",
    statusTekst: "Sjekk live status",
  },
  {
    id: "sognefjellet",
    navn: "Sognefjellet",
    vei: "Fv. 55",
    emoji: "🏔️",
    bilde: "/Valdres.jpg",
    url: "https://www.vegvesen.no/trafikk/#/?lat=61.56&lng=7.98&zoom=10",
    status: "unknown",
    statusTekst: "Sjekk live status",
  },
];

function mapApiStatus(farge, statusTekst) {
  if (farge === "gronn") return "open";
  if (farge === "rod") return "closed";
  if (farge === "gul") return "restricted";
  if (statusTekst?.toLowerCase().includes("stengt")) return "closed";
  if (statusTekst?.toLowerCase().includes("kolonne")) return "restricted";
  return "unknown";
}

export function useFjelloverganger() {
  const [fjell, setFjell] = useState(STANDARD_FJELL);
  const [laster, setLaster] = useState(true);

  useEffect(() => {
    let aktiv = true;

    async function hentStatus() {
      setLaster(true);
      try {
        const res = await fetch("/api/fjelloverganger");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();

        if (aktiv && Array.isArray(data?.overganger)) {
          const oppdatert = STANDARD_FJELL.map((standard) => {
            const match = data.overganger.find(
              (o) =>
                o.id === standard.id ||
                o.navn?.toLowerCase() === standard.navn.toLowerCase()
            );
            if (!match) return standard;

            return {
              ...standard,
              status: mapApiStatus(match.farge, match.status),
              statusTekst: match.status || standard.statusTekst,
            };
          });
          setFjell(oppdatert);
        }
      } catch (err) {
        console.error("Kunne ikke hente fjelloverganger:", err);
        if (aktiv) {
          setFjell(STANDARD_FJELL);
        }
      } finally {
        if (aktiv) {
          setLaster(false);
        }
      }
    }

    hentStatus();
    const interval = setInterval(hentStatus, 5 * 60 * 1000);

    return () => {
      aktiv = false;
      clearInterval(interval);
    };
  }, []);

  return { fjell, laster };
}

export default useFjelloverganger;
