export default function HeisStatusCard() {
  const raudalenLenker = [
    {
      tittel: "🎿 Raudalen alpinsenter",
      url: "https://www.raudalen.no/",
    },
    {
      tittel: "🚌 Gratis skibuss",
      url: "https://beito.com/rutetider-for-gratis-skibuss/",
    },
  ];

  return (
    <div className="relative rounded-3xl overflow-hidden shadow-lg border border-slate-400 p-5 md:p-6 text-white bg-slate-900/90">
      <div className="relative z-10">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          🚡 Heisstatus & Alpin
        </h2>

        <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-4">
          <h3 className="text-lg font-bold mb-3">🏔️ Raudalen alpinsenter</h3>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {raudalenLenker.map((item) => (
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
    </div>
  );
}
