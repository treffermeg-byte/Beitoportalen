const OVERGANGER_CONFIG = [
  {
    id: "valdresflye",
    navn: "Valdresflye",
    vei: "Fv. 51",
    veg: "Fv. 51",
    emoji: "🏔️",
    bilde: "/valdresflye.jpg",
    url: "https://www.vegvesen.no/trafikk/fjelloverganger/91146625?lat=61.41113&lng=8.81777&zoom=11.23",
    sok: ["valdresflye", "valdresflya"],
  },
  {
    id: "gardli-bygdin",
    navn: "Gardli - Bygdin",
    vei: "Fv. 51",
    veg: "Fv. 51",
    emoji: "⛰️",
    bilde: "/Bygdin.jpg",
    url: "https://www.vegvesen.no/trafikk/fjelloverganger/1017193000?lat=61.30068&lng=8.83064&zoom=12.4",
    sok: ["gardli", "bygdin"],
  },
  {
    id: "vaerskei-lenningen",
    navn: "Værskei - Lenningen",
    vei: "Fv. 251",
    veg: "Fv. 251",
    emoji: "❄️",
    bilde: "/lenningen.jpg",
    url: "https://www.vegvesen.no/trafikk/fjelloverganger/90931446?lat=61.14598&lng=9.85151&zoom=11.21",
    sok: ["værskei", "vaerskei", "lenningen"],
  },
  {
    id: "tyin-eidsbugarden",
    navn: "Tyin - Eidsbugarden",
    vei: "Fv. 252",
    veg: "Fv. 252",
    emoji: "🌨️",
    bilde: "/tyin-eidsbugarden.jpg",
    url: "https://www.vegvesen.no/trafikk/fjelloverganger/91127006?",
    sok: ["tyin", "eidsbugarden"],
  },
];

function buildFallbackOverganger(
  statusTekst = "Status midlertidig utilgjengelig – sjekk Vegvesen"
) {
  return OVERGANGER_CONFIG.map((ov) => ({
    id: ov.id,
    navn: ov.navn,
    vei: ov.vei,
    veg: ov.veg,
    emoji: ov.emoji,
    bilde: ov.bilde,
    url: ov.url,
    status: "unknown",
    statusTekst,
    farge: "ukjent",
  }));
}

function extractRelevantText(xmlText, sokOrd) {
  const lowerFull = xmlText.toLowerCase();
  const hasAnyMatch = sokOrd.some((ord) => lowerFull.includes(ord));
  if (!hasAnyMatch) return "";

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
          vei: ov.vei,
          veg: ov.veg,
          emoji: ov.emoji,
          bilde: ov.bilde,
          url: ov.url,
          status: "open",
          statusTekst: "Ingen aktive meldinger registrert",
          farge: "gronn",
        };
      }

      if (relevantText.includes("stengt") || relevantText.includes("closed")) {
        return {
          id: ov.id,
          navn: ov.navn,
          vei: ov.vei,
          veg: ov.veg,
          emoji: ov.emoji,
          bilde: ov.bilde,
          url: ov.url,
          status: "closed",
          statusTekst: "Kan være stengt – sjekk detaljer",
          farge: "rod",
        };
      }

      if (relevantText.includes("kolonne") || relevantText.includes("convoy")) {
        return {
          id: ov.id,
          navn: ov.navn,
          vei: ov.vei,
          veg: ov.veg,
          emoji: ov.emoji,
          bilde: ov.bilde,
          url: ov.url,
          status: "restricted",
          statusTekst: "Kolonnekjøring / redusert fremkommelighet",
          farge: "gul",
        };
      }

      return {
        id: ov.id,
        navn: ov.navn,
        vei: ov.vei,
        veg: ov.veg,
        emoji: ov.emoji,
        bilde: ov.bilde,
        url: ov.url,
        status: "restricted",
        statusTekst: "Aktiv trafikkmelding – sjekk detaljer",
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
