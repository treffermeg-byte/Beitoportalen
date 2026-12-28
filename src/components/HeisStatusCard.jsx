import useHeisStatus from "../Hooks/useHeisStatus";
import useWeather from "../Hooks/useWeather";

function getWeatherEmoji(symbolCode) {
  if (!symbolCode) return "❔";
  if (symbolCode.includes("clearsky")) return "☀️";
  if (symbolCode.includes("fair")) return "🌤️";
  if (symbolCode.includes("partlycloudy")) return "⛅";
  if (symbolCode.includes("cloudy")) return "☁️";
  if (symbolCode.includes("rain")) return "🌧️";
  if (symbolCode.includes("snow")) return "❄️";
  if (symbolCode.includes("fog")) return "🌫️";
  return "🌤️";
}

export default function HeisStatusCard() {
  const { status, lastUpdated } = useHeisStatus();

  // Værdata for Raudalen
  const raudalenWeather = useWeather(61.237, 8.843);

  const resortStatus =
    status?.resortOpen == null
      ? "⚪ Ukjent"
      : status.resortOpen
      ? "🟢 Åpent"
      : "🔴 Stengt";

  return (
    <div className="bg-white dark:bg-slate-800 text-slate-900 dark:text-white rounded-2xl shadow-lg p-4">

      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">
          🚠 Heisstatus og alpinanlegg
        </h2>

        {lastUpdated && (
          <div className="text-xs text-slate-500 dark:text-slate-300">
            🔄 {lastUpdated}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* BEITOSTØLEN */}
        <div
          className="relative overflow-hidden rounded-2xl min-h-[260px]"
          style={{
            backgroundImage: "url('/Beitoheis.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/65 to-black/30" />

          <div className="relative z-10 p-5 text-white h-full flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h3 className="text-lg font-bold">
                  🎿 Beitostølen
                </h3>

                <span className="font-semibold">
                  {resortStatus}
                </span>
              </div>

              <div className="space-y-2 text-sm">
                <div>
                  🚠 Heiser:
                  <strong>
                    {" "}
                    {status?.liftsOpen ?? "--"}/
                    {status?.liftsTotal ?? "--"}
                  </strong>
                </div>

                <div>
                  ⛷️ Nedfarter:
                  <strong>
                    {" "}
                    {status?.slopesOpen ?? "--"}/
                    {status?.slopesTotal ?? "--"}
                  </strong>
                </div>

                <p className="text-xs text-slate-200 mt-3">
                  Tallene gjelder Beitostølen og Raudalen samlet.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mt-4">
              <a
                href="https://beito.skiperformance.com/no/Vinter/shopp#/no/Vinter/buy?skugroup_id=3966"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-sky-600 px-3 py-2 text-sm font-medium text-white hover:bg-sky-700"
              >
                🎟️ Billett
              </a>

              <a
                href="https://beito.com/apningstider-for-heisen/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-700"
              >
                🕒 Åpningstider
              </a>
            </div>
          </div>
        </div>

        {/* RAUDALEN */}
        <div
          className="relative overflow-hidden rounded-2xl min-h-[260px]"
          style={{
            backgroundImage: "url('/Raudalen.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/65 to-black/30" />

          <div className="relative z-10 p-5 text-white h-full flex flex-col justify-between">

            <div>
              <h3 className="text-lg font-bold mb-3">
                ⛷️ Raudalen Alpinsenter
              </h3>

              <p className="text-sm text-slate-100 mb-4">
                Utfordrende alpinbakker i fjellområdet ved Beitostølen.
              </p>

              <div className="grid grid-cols-2 gap-3">

                <div className="rounded-xl bg-black/35 p-3">
                  <div className="text-xs text-slate-200">
                    🌡️ Temperatur
                  </div>

                  <div className="text-2xl font-bold mt-1">
                    {raudalenWeather?.temp ?? "--"}°
                  </div>
                </div>

                <div className="rounded-xl bg-black/35 p-3">
                  <div className="text-xs text-slate-200">
                    💨 Vind
                  </div>

                  <div className="text-2xl font-bold mt-1">
                    {raudalenWeather?.wind ?? "--"} m/s
                  </div>
                </div>

                <div className="rounded-xl bg-black/35 p-3 col-span-2">
                  <div className="text-xs text-slate-200">
                    🌤️ Vær
                  </div>

                  <div className="text-2xl mt-1">
                    {getWeatherEmoji(raudalenWeather?.symbolCode)}
                  </div>
                </div>

              </div>

              <p className="text-xs text-slate-200 mt-3">
                Værdata er en prognose for området.
                Sjekk anleggets nettside for driftsstatus.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 mt-4">
              <a
                href="https://beito.com/raudalen/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-emerald-600 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-700"
              >
                ℹ️ Raudalen info
              </a>

              <a
                href="https://fnugg.no/beitostolen/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg bg-sky-600 px-3 py-2 text-sm font-medium text-white hover:bg-sky-700"
              >
                🚠 Se heisstatus
              </a>
            </div>

          </div>
        </div>

      </div>

      <div className="mt-4 text-xs text-slate-500 dark:text-slate-300">
        🔄 Heisdata oppdateres via eksisterende Fnugg-integrasjon.
        Værdata oppdateres hvert 15. minutt.
        {lastUpdated && ` • Heisdata sist hentet ${lastUpdated}`}
      </div>

    </div>
  );
}
