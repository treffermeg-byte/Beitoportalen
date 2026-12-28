export default function HytteklarCard({ beitoWeather }) {
  const weather = beitoWeather?.data ?? beitoWeather;

  const temp =
    weather?.temperature ??
    weather?.air_temperature ??
    weather?.temp ??
    null;

  const wind =
    weather?.wind_speed ??
    weather?.windSpeed ??
    weather?.wind ??
    null;

  const summary =
    weather?.summary ??
    weather?.description ??
    weather?.condition ??
    "Oppdatert værvarsel for Beitostølen";

  return (
    <div className="bg-white rounded-3xl p-6 shadow">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            ☀️ Vær akkurat nå – Beitostølen
          </h2>
          <p className="text-slate-600 mt-1">{summary}</p>
        </div>

        <div className="flex items-center gap-6">
          {temp !== null && (
            <div className="text-right">
              <div className="text-xs uppercase tracking-wide text-slate-500">
                Temperatur
              </div>
              <div className="text-3xl font-bold text-slate-900">
                {typeof temp === "number" ? `${Math.round(temp)}°C` : temp}
              </div>
            </div>
          )}

          {wind !== null && (
            <div className="text-right">
              <div className="text-xs uppercase tracking-wide text-slate-500">
                Vind
              </div>
              <div className="text-xl font-semibold text-slate-800">
                {typeof wind === "number" ? `${wind} m/s` : wind}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
