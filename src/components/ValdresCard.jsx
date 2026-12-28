export default function ValdresCard() {
  const beitostolenLenker = [
    {
      tittel: "📅 Hva skjer på Beitostølen?",
      beskrivelse: "Aktuell kalender og sesonghendelser på Beitostølen.",
      url: "https://www.visitbeitostolen.no/kalender/",
      knapp: "Se kalender",
    },
    {
      tittel: "⛷️ Aktiviteter: vinter og vår",
      beskrivelse: "Langrenn, alpint, snøaktiviteter og sesongopplevelser.",
      url: "https://www.visitbeitostolen.no/vinter-og-var-aktiviteter/",
      knapp: "Se vinter og vår",
    },
    {
      tittel: "🥾 Sommer og Høst",
      beskrivelse: "Fjellturer, aktiviteter og opplevelser gjennom sommer og høst.",
      url: "https://www.visitbeitostolen.no/sommer-og-host-aktiviteter/",
      knapp: "Se sommer og høst",
    },
    {
      tittel: "🌲 Turstier",
      beskrivelse: "Turforslag og stier i nærområdet rundt Beitostølen.",
      url: "https://www.visitbeitostolen.no/stories/turstier/",
      knapp: "Utforsk turstier",
    },
  ];

  const valdresLenker = [
    {
      tittel: "🗓️ Hva skjer i Valdres",
      beskrivelse: "Aktuelle hendelser, sesongprogram og lokale begivenheter i Valdres.",
      url: "https://www.valdres.no/hva-skjer",
      knapp: "Se hva som skjer",
    },
    {
      tittel: "🏔️ Opplevelser",
      beskrivelse: "Aktiviteter, natur, kultur og turforslag i hele Valdres.",
      url: "https://www.valdres.no/opplevelser",
      knapp: "Utforsk opplevelser",
    },
    {
      tittel: "🏡 Reise og opphold",
      beskrivelse: "Overnatting, reisetips og planlegging av turen til Valdres.",
      url: "https://www.valdres.no/planlegg-ditt-opphold",
      knapp: "Planlegg opphold",
    },
    {
      tittel: "🎟️ Alle arrangementer",
      beskrivelse: "Full oversikt over kommende arrangementer i Valdres.",
      url: "https://www.valdres.no/hva-skjer/alle-arrangementer",
      knapp: "Se alle",
    },
    {
      tittel: "🚵 Sykkelkart",
      beskrivelse: "Kartoversikt over sykkelruter og stier.",
      url: "https://www.visitbeitostolen.no/kart/",
      knapp: "Åpne kart",
    },
  ];

  return (
    <div className="relative rounded-3xl overflow-hidden shadow-lg border border-slate-400">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/Valdres.jpg')" }}
      />
      <div className="absolute inset-0 bg-slate-950/65 backdrop-blur-[2px]" />

      <div className="relative p-6 md:p-8 text-white">
        <div className="mb-6">
          <h2 className="text-3xl font-bold">🧭 Opplevelser og tips</h2>
          <p className="text-white/85 mt-1">
            Aktiviteter, arrangementer, kart og praktiske tips for Beitostølen og Valdres.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-white/10 border border-white/15 p-5 flex flex-col">
            <h3 className="text-xl font-bold mb-4">🎿 Beitostølen</h3>

            <div className="grid sm:grid-cols-2 gap-3.5 flex-1">
              {beitostolenLenker.map((item) => (
                <a
                  key={item.tittel}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl bg-white/12 hover:bg-white/20 backdrop-blur-md border border-white/20 p-4 flex flex-col justify-between transition"
                >
                  <div>
                    <div className="text-base font-bold mb-1.5">{item.tittel}</div>
                    <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                      {item.beskrivelse}
                    </p>
                  </div>

                  <div className="mt-3 text-xs sm:text-sm font-semibold text-white group-hover:translate-x-0.5 transition-transform">
                    {item.knapp} →
                  </div>
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-white/10 border border-white/15 p-5 flex flex-col">
            <h3 className="text-xl font-bold mb-4">🏔️ Valdres</h3>

            <div className="grid sm:grid-cols-2 gap-3.5 flex-1">
              {valdresLenker.map((item) => (
                <a
                  key={item.tittel}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl bg-white/12 hover:bg-white/20 backdrop-blur-md border border-white/20 p-4 flex flex-col justify-between transition"
                >
                  <div>
                    <div className="text-base font-bold mb-1.5">{item.tittel}</div>
                    <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                      {item.beskrivelse}
                    </p>
                  </div>

                  <div className="mt-3 text-xs sm:text-sm font-semibold text-white group-hover:translate-x-0.5 transition-transform">
                    {item.knapp} →
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-white/20">
          <a
            href="https://www.visitbeitostolen.no/stories/ladestasjoner-og-hurtigladere-pa-beitostolen/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 rounded-2xl bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 px-5 py-4 transition"
          >
            <div>
              <div className="font-bold text-lg">⚡ Hvor kan jeg lade elbilen?</div>
              <div className="text-sm text-white/85">
                Oversikt over ladestasjoner og hurtigladere på Beitostølen.
              </div>
            </div>
            <span className="shrink-0 inline-flex items-center rounded-full bg-white/20 px-4 py-2 text-sm font-semibold group-hover:bg-white group-hover:text-slate-900 transition">
              Se ladere →
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
