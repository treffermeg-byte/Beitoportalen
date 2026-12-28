const OVERGANGER_CONFIG = [
  {
    id: "valdresflye",
    navn: "Valdresflye",
    veg: "Fv. 51",
    sok: ["valdresflye", "valdresflya"],
  },
  {
    id: "filefjell",
    navn: "Filefjell",
    veg: "E16",
    sok: ["filefjell"],
  },
  {
    id: "hemsedalsfjellet",
    navn: "Hemsedalsfjellet",
    veg: "Rv. 52",
    sok: ["hemsedalsfjellet"],
  },
  {
    id: "sognefjellet",
    navn: "Sognefjellet",
    veg: "Fv. 55",
    sok: ["sognefjellet"],
  },
];

function buildFallbackOverganger(statusTekst = "Status midlertidig utilgjengelig – sjekk Vegvesen") {
  return OVERGANGER_CONFIG.map((ov) => ({
    id: ov.id,
    navn: ov.navn,
    veg: ov.veg,
    status: statusTekst,
    farge: "ukjent",
  }));
}

function extractRelevantText(xmlText, sokOrd) {
  const lowerFull = xmlText.toLowerCase();
  const hasAnyMatch = sokOrd.some((ord) => lowerFull.includes(ord));
  if (!hasAnyMatch) return "";

  // Prøv å hente ut enkeltmeldinger/blokker som nevner fjellovergangen
  const blocks = xmlText.split(/<\/(?:situation|record|item|entry)>/i);
  const matchingBlocks = blocks
    .filter((block) => {
      const lowerBlock = block.toLowerCase();
      return sokOrd.some((ord) => lowerBlock.includes(ord));
    })
    .join(" ")
    .toLowerCase();

  return matchingBlocks || lowerFull;
}

export default async function handler(req, res) {
  const oppdatert = new Date().toLocaleTimeString("nb-NO", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(
      "https://www.vegvesen.no/ws/no/vegvesen/veg/trafikk/v1/situasjon",
      {
        headers: {
          Accept: "application/xml",
          "User-Agent": "Beitoportalen/1.0",
        },
        signal: controller.signal,
      }
    );

    if (!response.ok) {
      throw new Error(`Vegvesen API svarte med ${response.status}`);
    }

    const xmlText = await response.text();

    const overganger = OVERGANGER_CONFIG.map((ov) => {
      const relevantText = extractRelevantText(xmlText, ov.sok);

      if (!relevantText) {
        return {
          id: ov.id,
          navn: ov.navn,
          veg: ov.veg,
          status: "Ingen aktive meldinger registrert",
          farge: "gronn",
        };
      }

      if (relevantText.includes("stengt") || relevantText.includes("closed")) {
        return {
          id: ov.id,
          navn: ov.navn,
          veg: ov.veg,
          status: "Kan være stengt – sjekk detaljer",
          farge: "rod",
        };
      }

      if (relevantText.includes("kolonne") || relevantText.includes("convoy")) {
        return {
          id: ov.id,
          navn: ov.navn,
          veg: ov.veg,
          status: "Kolonnekjøring / redusert fremkommelighet",
          farge: "gul",
        };
      }

      return {
        id: ov.id,
        navn: ov.navn,
        veg: ov.veg,
        status: "Aktiv trafikkmelding – sjekk detaljer",
        farge: "gul",
      };
    });

    res.setHeader(
      "Cache-Control",
      "s-maxage=300, stale-while-revalidate=600"
    );

    return res.status(200).json({
      oppdatert,
      fallback: false,
      overganger,
    });
  } catch (error) {
    console.error("Feil mot Vegvesen:", error);

    res.setHeader(
      "Cache-Control",
      "s-maxage=60, stale-while-revalidate=120"
    );

    return res.status(200).json({
      oppdatert,
      fallback: true,
      error: "Kunne ikke hente live-data fra Statens vegvesen akkurat nå.",
      overganger: buildFallbackOverganger(),
    });
  } finally {
    clearTimeout(timeoutId);
  }
}
