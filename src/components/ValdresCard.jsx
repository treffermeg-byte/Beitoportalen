export default function ValdresCard() {
  const beitostolenLenker = [
    {
      tittel: "📅 Hva skjer?",
      url: "https://www.visitbeitostolen.no/kalender/",
    },
    {
      tittel: "⛷️ Vinter og vår",
      url: "https://www.visitbeitostolen.no/vinter-og-var-aktiviteter/",
    },
    {
      tittel: "🥾 Sommer og høst",
      url: "https://www.visitbeitostolen.no/sommer-og-host-aktiviteter/",
    },
    {
      tittel: "🌲 Turstier",
      url: "https://www.visitbeitostolen.no/stories/turstier/",
    },
  ];

  const valdresLenker = [
    {
      tittel: "🗓️ Hva skjer?",
      url: "https://www.valdres.no/hva-skjer",
    },
    {
      tittel: "🏔️ Opplevelser",
      url: "https://www.valdres.no/opplevelser",
    },
    {
      tittel: "🏡 Reise og opphold",
      url: "https://www.valdres.no/planlegg-ditt-opphold",
    },
    {
      tittel: "🎟️ Alle arrangementer",
      url: "https://www.valdres.no/hva-skjer/alle-arrangementer",
    },
    {
      tittel: "🚵 Sykkelkart",
      url: "https://www.visitbeitostolen.no/kart/",
    },
  ];

  return (
    <div className="relative rounded-3xl overflow-hidden shadow-lg border border-slate-400">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/Valdres.jpg')" }}
      />
      <div className="absolute inset-0 bg-slate-950/65 backdrop-blur-[2px]" />

      <div className="relative p-5 md:p-6 text-white">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          🧭 Opplevelser og tips
        </h2>

        <div className="grid lg:grid-cols-2 gap-4">
          {/* BEITOSTØLEN */}
          <div className="rounded-2xl bg-white/10 border border-white/15 p-4">
            <h3 className="text-lg font-bold mb-3">🎿 Beitostølen</h3>

            <div className="grid grid-cols-2 gap-2.5">
              {beitostolenLenker.map((item) => (
                <a
                  key={item.tittel}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl bg-white/12 hover:bg-white/20 backdrop-blur-md border border-white/20 px-3.5 py-3 flex items-center justify-between gap-2 transition"
                >
                  <span className="text-sm font-semibold">{item.tittel}</span>
                  <span className="text-white/70 group-hover:translate-x-0.5 transition-transform">
                    →
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* VALDRES */}
          <div className="rounded-2xl bg-white/10 border border-white/15 p-4">
            <h3 className="text-lg font-bold mb-3">🏔️ Valdres</h3>

            <div className="grid grid-cols-2 gap-2.5">
              {valdresLenker.map((item) => (
                <a
                  key={item.tittel}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-xl bg-white/12 hover:bg-white/20 backdrop-blur-md border border-white/20 px-3.5 py-3 flex items-center justify-between gap-2 transition"
                >
                  <span className="text-sm font-semibold">{item.tittel}</span>
                  <span className="text-white/70 group-hover:translate-x-0.5 transition-transform">
                    →
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* ELBILLADING */}
        <div className="mt-4 pt-3 border-t border-white/20">
          <a
            href="https://www.visitbeitostolen.no/stories/ladestasjoner-og-hurtigladere-pa-beitostolen/"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 px-4 py-3 transition"
          >
            <span className="font-bold text-base">
              ⚡ Elbillading på Beitostølen
            </span>
            <span className="shrink-0 inline-flex items-center rounded-full bg-white/20 px-3.5 py-1.5 text-xs sm:text-sm font-semibold group-hover:bg-white group-hover:text-slate-900 transition">
              Se ladere →
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
