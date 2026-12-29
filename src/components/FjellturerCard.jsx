const TURER = [
  {
    navn: "Synshorn",
    ikon: "🥾",
    url: "https://www.visitbeitostolen.no/stories/turstier/",
  },
  {
    navn: "Bitihorn",
    ikon: "🥾",
    url: "https://www.visitbeitostolen.no/stories/turstier/",
  },
  {
    navn: "Knutshøe",
    ikon: "🥾",
    url: "https://www.visitbeitostolen.no/stories/turstier/",
  },
  {
    navn: "Slettefjellet",
    ikon: "🥾",
    url: "https://www.visitbeitostolen.no/stories/turstier/",
  },
  {
    navn: "Besseggen",
    ikon: "🥾",
    url: "https://www.visitbeitostolen.no/stories/turstier/",
  },
  {
    navn: "Øyangen rundt",
    ikon: "🥾",
    url: "https://www.visitbeitostolen.no/stories/turstier/",
  },
];

export default function FjellturerCard({ turer = TURER }) {
  return (
    <div className="relative rounded-3xl overflow-hidden shadow-lg border border-slate-400 p-5 md:p-6 text-white bg-gradient-to-br from-slate-800 via-emerald-950 to-slate-900">
      <div className="relative z-10">
        <h2 className="text-2xl md:text-3xl font-bold">
          🥾 Fjellturer ved Beitostølen
        </h2>

        <div className="grid grid-cols-2 gap-2.5 mt-3">
          {turer.map((tur) => (
            <a
              key={tur.navn}
              href={tur.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-sm border border-white/20 px-3.5 py-2.5 flex items-center justify-between gap-2 transition"
            >
              <span className="text-sm sm:text-base font-semibold flex items-center gap-2">
                <span>{tur.ikon}</span>
                <span>{tur.navn}</span>
              </span>
              <span className="text-white/70 group-hover:translate-x-0.5 transition-transform">
                →
              </span>
            </a>
          ))}
        </div>

        <p className="text-xs text-white/80 mt-3">
          Klikk på en tur for å åpne turinformasjon.
        </p>
      </div>
    </div>
  );
}
