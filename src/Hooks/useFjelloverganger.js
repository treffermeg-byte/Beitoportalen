import { useEffect, useState } from "react";

export function useFjelloverganger() {
  const [overganger, setOverganger] = useState([
    { id: "valdresflye", navn: "Valdresflye", veg: "Fv. 51", status: "Laster...", farge: "gra" },
    { id: "filefjell", navn: "Filefjell", veg: "E16", status: "Laster...", farge: "gra" },
    { id: "hemsedalsfjellet", navn: "Hemsedalsfjellet", veg: "Rv. 52", status: "Laster...", farge: "gra" },
    { id: "sognefjellet", navn: "Sognefjellet", veg: "Fv. 55", status: "Laster...", farge: "gra" },
  ]);
  const [sistOppdatert, setSistOppdatert] = useState(null);
  const [laster, setLaster] = useState(false);

  async function hentStatus() {
    setLaster(true);
    try {
      const response = await fetch("/api/fjelloverganger");
      if (!response.ok) throw new Error("API-feil");
      const data = await response.json();

      
      if (data.overganger) {
        setOverganger(data.overganger);
        setSistOppdatert(data.oppdatert);
      }
    } catch (error) {
      console.error("Feil ved henting av fjelloverganger:", error);
      setOverganger((prev) =>
        prev.map((o) => ({
          ...o,
          status: "Sjekk Vegvesen trafikk",
          farge: "gra",
        }))
      );
    } finally {
      setLaster(false);
    }
  }

  useEffect(() => {
    hentStatus();
    const interval = setInterval(hentStatus, 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  return { overganger, sistOppdatert, laster, oppdater: hentStatus };
}

export default useFjelloverganger;
