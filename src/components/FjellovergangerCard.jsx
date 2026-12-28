import { useFjelloverganger } from "../Hooks/useFjelloverganger";

function renderStatusBadge(item, laster) {
  if (laster) {
    return (
      <span className="text-sm font-semibold text-white/80">
        ⏳ Sjekker status...
      </span>
    );
  }
  if (item?.status === "open") {
    return (
      <span className="text-sm font-bold text-green-300">
        🟢 Åpen
      </span>
    );
  }
  if (item?.status === "closed") {
    return (
      <span className="text-sm font-bold text-red-300">
        🔴 Stengt
      </span>
    );
  }
  if (item?.status === "restricted") {
    return (
      <span className="text-sm font-bold text-amber-300">
        🟡 Begrensninger / kolonne
      </span>
    );
  }

  const label =
    item?.statusTekst ||
    (typeof item?.status === "string" && item.status !== "unknown"
      ? item.status
      : "Sjekk Vegvesen trafikk");

  return (
    <span className="text-sm font-semibold text-white/90">
      ⚪ {label}
    </span>
  );
}

export default function FjellovergangerCard() {
  const { fjell, sistOppdatert, laster } = useFjelloverganger("");
  const safeFjell = Array.isArray(fjell) ? fjell : [];

  return (
    <div className="bg-white rounded-3xl p-6 shadow">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-6">
        <h2 className="text-2xl font-bold">🚧 Fjelloverganger</h2>

        {sistOppdatert && (
          <span className="text-sm text-slate-500 font-medium">
            🕒 Sist oppdatert: {sistOppdatert}
          </span>
        )}
      </div>

      {safeFjell.length === 0 ? (
        <div className="text-slate-600 font-medium">
          Ingen fjelloverganger tilgjengelig akkurat nå.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-6">
          {safeFjell.map((item, index) => {
            const veiTekst = item?.vei ?? item?.veg ?? "";
            const bildeUrl = item?.bilde || "/valdresflye.jpg";
            const lenkeUrl = item?.url || "https://www.vegvesen.no/trafikk/";

            return (
              <a
                key={item?.id || veiTekst || index}
                href={lenkeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative h-56 rounded-3xl overflow-hidden block shadow-sm transition hover:shadow-lg"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
                  style={{ backgroundImage: `url('${bildeUrl}')` }}
                />
                <div className="absolute inset-0 bg-black/45 transition group-hover:bg-black/50" />

                <div className="relative h-full p-6 flex flex-col justify-end text-white">
                  <div className="font-bold text-3xl">
                    {item?.emoji ?? "🏔️"} {item?.navn ?? "Fjellovergang"}
                  </div>

                  {veiTekst && (
                    <div className="text-white/90 font-medium mt-1">
                      {veiTekst}
                    </div>
                  )}

                  <div className="mt-3 flex items-center justify-between gap-3 flex-wrap">
                    {renderStatusBadge(item, laster)}

                    <span className="inline-flex items-center rounded-full bg-white/20 backdrop-blur-sm px-4 py-1.5 text-sm font-semibold text-white border border-white/30 transition group-hover:bg-white group-hover:text-gray-900">
                      Se trafikkmeldinger →
                    </span>
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      )}
    </div>
  );
}
