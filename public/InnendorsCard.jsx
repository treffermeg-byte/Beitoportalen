export default function InnendorsCard() {
  const aktiviteter = [
    {
      tittel: "🎯 Spel – Aktivitetsbar",
      bilde: "/spel.jpg",
      tekst:
        "Aktivitetsbar på Bergo med duckpin, dart, minigolf, shuffleboard og biljard. Åpent man–fre 15:00–00:00 og lør–søn 12:00–00:00 (18+, barn i følge med voksne til kl. 21:00).",
      lenker: [
        {
          label: "Mer info & priser →",
          url: "https://beito.com/aktivitet/spel/",
          stil: "bg-sky-600 hover:bg-sky-700 text-white",
        },
      ],
    },
    {
      tittel: "🧖 Ridderbadet Spa",
      bilde: "/spa.jpg",
      tekst:
        "Spa- og badeopplevelse på Beitostølen, åpent alle dager kl. 08:00–22:00.",
      lenker: [
        {
          label: "Info →",
          url: "https://www.riddergaarden.no/ridderbadet/",
          stil: "bg-emerald-600 hover:bg-emerald-700 text-white",
        },
        {
          label: "Booking →",
          url: "https://booking.resdiary.com/widget/Standard/RidderbadetVoksenavd/42468",
          stil: "bg-slate-800 hover:bg-slate-900 text-white",
        },
      ],
    },
    {
      tittel: "🏊 Svømming – Beito Resort Hotel",
      bilde: "/svøm.jpg",
      tekst:
        "25 m basseng (180 cm dypt, ca. 28 °C), barnebasseng og badstuer åpent alle dager kl. 07:00–21:00. Dagspass: kr 179 voksen, kr 99 barn, kr 449 familie (2 voksne + 2 barn). Barn under 16 år med voksen.",
      lenker: [
        {
          label: "Svømmeinfo & priser →",
          url: "https://beito.com/aktivitet/svomming/",
          stil: "bg-blue-600 hover:bg-blue-700 text-white",
        },
      ],
    },
    {
      tittel: "💪 Feel24 Treningssenter",
      bilde: "/feel.jpg",
      tekst:
        "Åpent fra kl. 05:00 til 24:00 alle dager – 365 dager i året.",
      lenker: [
        {
          label: "Se Feel24 Beitostølen →",
          url: "https://feel24.no/treningssentre/treningssenter-beitostolen/beitostolen",
          stil: "bg-white text-slate-950 hover:bg-slate-100",
        },
      ],
    },
  ];

  return (
    <div className="relative overflow-hidden rounded-3xl shadow-lg text-white bg-slate-800">
      <img
        src="/spa.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-80 pointer-events-none"
      />
      <div className="absolute inset-0 bg-slate-950/35 pointer-events-none" />

      <div className="relative z-10 p-5 md:p-6 space-y-4">
        <div>
          <h2 className="text-2xl font-bold text-white drop-shadow">
            🏠 Innendørsaktiviteter
          </h2>
          <p className="text-sm text-white/95 mt-1 drop-shadow">
            Gode alternativer når det blåser friskt, snør tett eller du vil ha
            en rolig pause innendørs på Beitostølen.
          </p>
        </div>

        <div className="space-y-3.5">
          {aktiviteter.map((item) => (
            <div
              key={item.tittel}
              className="flex flex-col sm:flex-row gap-4 rounded-2xl border border-white/25 bg-slate-950/65 backdrop-blur-[2px] p-3.5 items-start sm:items-center"
            >
              <img
                src={item.bilde}
                alt={item.tittel}
                className="w-full sm:w-32 h-28 sm:h-24 object-cover rounded-xl shrink-0"
              />

              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-lg text-white">{item.tittel}</h3>
                <p className="text-sm text-white/95 mt-1 leading-relaxed">
                  {item.tekst}
                </p>

                <div className="flex flex-wrap gap-2 mt-3">
                  {item.lenker.map((lenke) => (
                    <a
                      key={lenke.url}
                      href={lenke.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${lenke.stil}`}
                    >
                      {lenke.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
