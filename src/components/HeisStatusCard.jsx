export default function HeisStatusCard({
  beitostolenData = null,
  raudalenData = {
    temp: "0°",
    vind: "5 m/s",
    vaerIkon: "⛅",
    infoUrl: "https://www.raudalen.no/",
    heisUrl: "https://www.raudalen.no/",
    skibussUrl: "https://beito.com/rutetider-for-gratis-skibuss/",
  },
}) {
  return (
    <div className="rounded-3xl bg-slate-950/90 border border-white/15 p-5 md:p-6 text-white shadow-lg space-y-5">
      <h2 className="text-2xl md:text-3xl font-bold">🚡 Heisstatus</h2>

      {/* BEITOSTØLEN */}
      <div className="rounded-2xl bg-white/5 border border-white/10 p-4 md:p-5 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-xl font-bold">🎿 Beitostølen</h3>
        </div>

        {/* Bytt ut med den eksisterende Beitostølen-visningen / heislisten din */}
        {beitostolenData ? (
          beitostolenData
        ) : (
          <p className="text-sm text-white/75">
            Heisstatus for Beitostølen vises her.
          </p>
        )}
      </div>

      {/* RAUDALEN ALPINSENTER */}
      <div className="rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-950/70 to-slate-950 border border-white/15 p-4 md:p-5 space-y-4">
        <h3 className="text-xl md:text-2xl font-bold flex items-center gap-2">
          <span>🏔️</span>
          <span>Raudalen Alpinsenter</span>
        </h3>

        {/* Temp / Vind / Vær */}
        <div className="grid grid-cols-3 rounded-2xl bg-black/40 border border-white/10 py-3 px-2 text-center divide-x divide-white/15">
          <div className="px-2">
            <div className="text-xs text-white/70">Temp</div>
            <div className="text-lg md:text-xl font-bold mt-0.5">
              {raudalenData.temp}
            </div>
          </div>

          <div className="px-2">
            <div className="text-xs text-white/70">Vind</div>
            <div className="text-lg md:text-xl font-bold mt-0.5">
              {raudalenData.vind}
            </div>
          </div>

          <div className="px-2">
            <div className="text-xs text-white/70">Vær</div>
            <div className="text-lg md:text-xl font-bold mt-0.5">
              {raudalenData.vaerIkon}
            </div>
          </div>
        </div>

        {/* Knapper og lenker */}
        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={raudalenData.infoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold px-4 py-2 text-sm transition"
          >
            Info
          </a>

          <a
            href={raudalenData.heisUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold px-4 py-2 text-sm transition"
          >
            Heisstatus
          </a>

          <a
            href={raudalenData.skibussUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold px-4 py-2 text-sm transition"
          >
            🚌 Gratis skibuss →
          </a>
        </div>
      </div>
    </div>
  );
}
