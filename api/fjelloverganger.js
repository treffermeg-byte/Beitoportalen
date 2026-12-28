export default async function handler(req, res) {
  try {
    // Åpen DATEX II-strøm fra Statens vegvesen
    const response = await fetch(
      "https://www.vegvesen.no/ws/no/vegvesen/veg/trafikk/v1/situasjon",
      {
        headers: {
          Accept: "application/xml",
        },
      }
    );

    if (!response.ok) {
      throw new Error(`Vegvesen API svarte med ${response.status}`);
    }

    const xmlText = await response.text();

    // Fjellovergangene du vil sjekke
    const overganger = [
      { id: "valdresflye", navn: "Valdresflye", veg: "Fv. 51", sok: ["Valdresflye", "Valdresflya"] },
      { id: "filefjell", navn: "Filefjell", veg: "E16", sok: ["Filefjell"] },
      { id: "hemsedalsfjellet", navn: "Hemsedalsfjellet", veg: "Rv. 52", sok: ["Hemsedalsfjellet"] },
      { id: "sognefjellet", navn: "Sognefjellet", veg: "Fv. 55", sok: ["Sognefjellet"] },
    ];

    const lowerXml = xmlText.toLowerCase();

    const result = overganger.map((ov) => {
      const harMelding = ov.sok.some((ord) =>
        lowerXml.includes(ord.toLowerCase())
      );

      let status = "Åpen (ingen aktive meldinger)";
      let farge = "gronn";

      if (harMelding) {
        if (lowerXml.includes("stengt")) {
          status = "Kan være stengt – sjekk detaljer";
          farge = "rod";
        } else if (lowerXml.includes("kolonne")) {
          status = "Kolonnekjøring / redusert fremkommelighet";
          farge = "gul";
        } else {
          status = "Aktiv trafikkmelding – sjekk detaljer";
          farge = "gul";
        }
      }

      return {
        id: ov.id,
        navn: ov.navn,
        veg: ov.veg,
        status,
        farge,
      };
    });

    res.setHeader("Cache-Control", "s-maxage=300, stale-while-revalidate=600");
    return res.status(200).json({
      oppdatert: new Date().toLocaleTimeString("nb-NO", {
        hour: "2-digit",
        minute: "2-digit",
      }),
      overganger: result,
    });
  } catch (error) {
    console.error("Feil mot Vegvesen:", error);
    return res.status(500).json({
      error: "Kunne ikke hente live-data fra Statens vegvesen akkurat nå.",
    });
  }
}
