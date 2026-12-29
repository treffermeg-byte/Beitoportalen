export default function HeisStatusCard({
  liftsCount = "5/7",
  slopesCount = "15/23",
  temp = "0°",
  wind = "5 m/s",
  weatherIcon = "⛅",
  billettUrl = "https://www.beitostolen.com/no/ski-og-aktiviteter/heiskort/",
  apningstiderUrl = "https://www.beitostolen.com/no/ski-og-aktiviteter/apningstider/",
  infoUrl = "https://www.beitostolen.com/no/ski-og-aktiviteter/raudalen/",
  heisstatusUrl = "https://www.beitostolen.com/no/ski-og-aktiviteter/heis-og-loypekart/",
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {/* BEITOSTØLEN */}
      <div className="relative rounded-2xl overflow-hidden p-5 text-white flex flex-col justify-between min-h-[210px] bg-gradient-to-br from-slate-800 via-blue-950 to-slate-900 shadow-lg border border-white/15">
        <div>
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-2xl font-bold">⛷️ Beitostølen</h3>
            <span className="text-sm font-semibold text-emerald-300">
              ● Åpent
            </span>
          </div>

          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-base font-semibold">
            <span>🚡 Heiser: {liftsCount}</span>
            <span>⛷️ Nedfarter: {slopesCount}</span>
          </div>
          <p className="text-xs text-white/80 mt-1">
            Tallene gjelder Beitostølen og Raudalen samlet.
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href={billettUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-blue-600 hover:bg-blue-500 px-4 py-2 text-sm font-semibold transition"
          >
            Billett
          </a>
          <a
            href={apningstiderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-2 text-sm font-semibold transition"
          >
            Åpningstider
          </a>
        </div>
      </div>

      {/* RAUDALEN ALPIN */}
      <div className="relative rounded-2xl overflow-hidden p-5 text-white flex flex-col justify-between min-h-[210px] bg-gradient-to-br from-slate-800 via-indigo-950 to-slate-900 shadow-lg border border-white/15">
        <div>
          <h3 className="text-2xl font-bold">🏔️ Raudalen Alpinsenter</h3>

          {/* Én kompakt rad for Temp, Vind og Vær */}
          <div className="mt-3 grid grid-cols-3 gap-2 rounded-xl bg-black/35 backdrop-blur-sm border border-white/15 px-3 py-2.5 text-center">
            <div>
              <div className="text-[11px] text-white/75">Temp</div>
              <div className="text-lg font-bold">{temp}</div>
            </div>
            <div className="border-x border-white/15">
              <div className="text-[11px] text-white/75">Vind</div>
              <div className="text-lg font-bold">{wind}</div>
            </div>
            <div>
              <div className="text-[11px] text-white/75">Vær</div>
              <div className="text-lg leading-none mt-1">{weatherIcon}</div>
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href={infoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-2 text-sm font-semibold transition"
          >
            Info
          </a>
          <a
            href={heisstatusUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-blue-600 hover:bg-blue-500 px-4 py-2 text-sm font-semibold transition"
          >
            Heisstatus
          </a>
        </div>
      </div>
    </div>
  );
}
