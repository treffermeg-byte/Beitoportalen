export default function ValdresCard() {
  const kategorier = [
    {
      tittel: "📅 Hva skjer",
      beskrivelse: "Aktuelle hendelser, sesongprogram og lokale begivenheter i Valdres.",
      url: "https://www.valdres.no/hva-skjer",
      knapp: "Se hva som skjer",
    },
    {
      tittel: "🌲 Opplevelser",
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
          <h2 className="text-3xl font-bold">🏔️ Valdres</h2>
          <p className="text-white/85 mt-1">
            Arrangementer, opplevelser og tips for reise og opphold i Valdres.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {kategorier.map((item) => (
            <a
              key={item.tittel}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-2xl bg-white/12 hover:bg-white/20 backdrop-blur-md border border-white/20 p-5 flex flex-col justify-between transition"
            >
              <div>
                <div className="text-xl font-bold mb-2">{item.tittel}</div>
                <p className="text-sm text-white/85 leading-relaxed">
                  {item.beskrivelse}
                </p>
              </div>

              <div className="mt-4 text-sm font-semibold text-white group-hover:translate-x-0.5 transition-transform">
                {item.knapp} →
              </div>
            </a>
          ))}
        </div>

        <div className="mt-5 pt-4 border-t border-white/20">
          <a
            href="https://www.valdres.no/hva-skjer/alle-arrangementer"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 rounded-2xl bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 px-5 py-4 transition"
          >
            <div>
              <div className="font-bold text-lg">🗓️ Alle arrangementer</div>
              <div className="text-sm text-white/85">
                Full oversikt over kommende arrangementer i Valdres.
              </div>
            </div>
            <span className="shrink-0 inline-flex items-center rounded-full bg-white/20 px-4 py-2 text-sm font-semibold group-hover:bg-white group-hover:text-slate-900 transition">
              Se alle →
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
