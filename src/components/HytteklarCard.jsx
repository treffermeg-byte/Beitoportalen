function getWeatherEmoji(symbolCode) {
  if (!symbolCode) return "⛅";

  const code = symbolCode.toLowerCase();
  if (code.includes("thunder")) return "⛈️";
  if (code.includes("sleet")) return "🌨️";
  if (code.includes("snow")) return "❄️";
  if (code.includes("rain")) return "🌧️";
  if (code.includes("fog")) return "🌫️";
  if (code.includes("partlycloudy")) return "⛅";
  if (code.includes("fair")) return "🌤️";
  if (code.includes("cloudy")) return "☁️";
  if (code.includes("clearsky")) return "☀️";

  return "⛅";
}

export default function HytteklarCard({
  beitoWeather,
  liftsOpen = true,
  liftsCount = "5/7",
  slopesCount = "15/23",
  sunrise = "09:40",
  sunset = "15:11",
}) {
  const temp =
    beitoWeather?.temp !== undefined && beitoWeather?.temp !== null
      ? `${beitoWeather.temp}°`
      : "--";

  const wind =
    beitoWeather?.wind !== undefined && beitoWeather?.wind !== null
      ? `${beitoWeather.wind} m/s`
      : "--";

  const weatherIcon = getWeatherEmoji(beitoWeather?.symbolCode);

  return (
    <div className="relative rounded-3xl overflow-hidden p-6 md:p-7 text-white shadow-lg border border-slate-400">
      {/* BAKGRUNNSBILDE + OVERLAY */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/valdresflye.jpg')" }}
      />
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950/75 via-indigo-950/65 to-slate-950/75" />

      {/* INNHOLD */}
      <div className="relative z-10">
        {/* TOPP */}
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <div className="flex items-center gap-3">
              <span className="text-3xl leading-none">⛸️</span>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                Beitostølen
              </h2>
            </div>

            <div className="mt-2 flex items-center gap-2 text-sm md:text-base font-medium text-white/95">
              <span>🚡</span>
              <span>Heiser</span>
              <span
                className={`inline-block w-3 h-3 rounded-full ${
                  liftsOpen ? "bg-emerald-400" : "bg-rose-400"
                }`}
              />
              <span>{liftsOpen ? "Åpen" : "Stengt"}</span>
            </div>
          </div>

          <div className="text-right">
            <div className="text-xs md:text-sm font-medium text-white/85">
              Temperatur
            </div>
            <div className="text-5xl md:text-6xl font-extrabold leading-none mt-1">
              {temp}
            </div>
          </div>
        </div>

        {/* 6 BOKSER */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-2xl bg-white/15 backdrop-blur-sm px-5 py-4 border border-white/15">
            <div className="flex items-center gap-2 text-sm font-medium text-white/90 mb-2">
              <span>⛅</span>
              <span>Vær</span>
            </div>
            <div className="text-3xl leading-none">{weatherIcon}</div>
          </div>

          <div className="rounded-2xl bg-white/15 backdrop-blur-sm px-5 py-4 border border-white/15">
            <div className="flex items-center gap-2 text-sm font-medium text-white/90 mb-2">
              <span>🌬️</span>
              <span>Vind</span>
            </div>
            <div className="text-2xl md:text-3xl font-bold leading-none">
              {wind}
            </div>
          </div>

          <div className="rounded-2xl bg-white/15 backdrop-blur-sm px-5 py-4 border border-white/15">
            <div className="flex items-center gap-2 text-sm font-medium text-white/90 mb-2">
              <span>🌅</span>
              <span>Soloppgang</span>
            </div>
            <div className="text-2xl md:text-3xl font-bold leading-none">
              {sunrise}
            </div>
          </div>

          <div className="rounded-2xl bg-white/15 backdrop-blur-sm px-5 py-4 border border-white/15">
            <div className="flex items-center gap-2 text-sm font-medium text-white/90 mb-2">
              <span>🌇</span>
              <span>Solnedgang</span>
            </div>
            <div className="text-2xl md:text-3xl font-bold leading-none">
              {sunset}
            </div>
          </div>

          <div className="rounded-2xl bg-white/15 backdrop-blur-sm px-5 py-4 border border-white/15">
            <div className="flex items-center gap-2 text-sm font-medium text-white/90 mb-2">
              <span>🚡</span>
              <span>Heiser åpne</span>
            </div>
            <div className="text-2xl md:text-3xl font-bold leading-none">
              {liftsCount}
            </div>
          </div>

          <div className="rounded-2xl bg-white/15 backdrop-blur-sm px-5 py-4 border border-white/15">
            <div className="flex items-center gap-2 text-sm font-medium text-white/90 mb-2">
              <span>⛷️</span>
              <span>Nedfarter åpne</span>
            </div>
            <div className="text-2xl md:text-3xl font-bold leading-none">
              {slopesCount}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
