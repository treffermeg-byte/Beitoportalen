export default function InnendorsCard() {
  const aktiviteterMedBilde = [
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
  ];

  return (
    <div
      className="relative overflow-hidden rounded-3xl shadow-lg text-white"
      style={{
        backgroundImage: "url('/spa.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Mørk toning slik at tekst og knapper er lett å lese over bakgrunnen */}
      <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-[1px]" />

      <div className="relative z-10 p-5 md:p-6 space-y-4">
        <div>
          <h2 className="text-2xl font-bold text-white">
            🏠 Innendørsaktiviteter
          </h2>
          <p className="text-sm text-white/85 mt-1">
            Gode alternativer når det blåser friskt, snør tett eller du vil ha
            en rolig pause innendørs på Beitostølen.
          </p>
        </div>

        <div className="space-y-3.5">
          {aktiviteterMedBilde.map((item) => (
            <div
              key={item.tittel}
              className="flex flex-col sm:flex-row gap-4 rounded-2xl border border-white/15 bg-black/50 p-3.5 items-start sm:items-center"
            >
              <img
                src={item.bilde}
                alt={item.tittel}
                className="w-full sm:w-32 h-28 sm:h-24 object-cover rounded-xl shrink-0"
              />

              <div className="flex-1 min-w-0">
                <h3 className="font-bold text-lg text-white">{item.tittel}</h3>
                <p className="text-sm text-white/90 mt-1 leading-relaxed">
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

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
          <div className="rounded-2xl border border-white/15 bg-black/50 p-4 flex flex-col justify-between gap-3">
            <div>
              <h3 className="font-bold text-base text-white">
                💪 Feel24 Treningssenter
              </h3>
              <p className="text-sm text-white/90 mt-1 leading-relaxed">
                Åpent fra kl. 05:00 til 24:00 alle dager – 365 dager i året.
              </p>
            </div>

            <div>
              <a
                href="https://feel24.no/treningssentre/treningssenter-beitostolen/beitostolen"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-xl bg-white text-slate-950 hover:bg-slate-100 px-3.5 py-1.5 text-xs font-semibold transition"
              >
                Se Feel24 Beitostølen →
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-dashed border-white/30 bg-black/45 p-4 space-y-1.5">
            <h3 className="font-bold text-base text-white">
              ✨ Flere innendørsforslag du kan legge til
            </h3>
            <ul className="text-sm text-white/90 space-y-1 list-disc list-inside">
              <li>Kafébesøk, varm sjokolade eller lunsj i sentrum</li>
              <li>Bretttspill/lesestund i peisestue eller hotellobby</li>
              <li>Lokale utstillinger, galleri eller kirke-/kulturarrangementer</li>
              <li>Etter-tur-mat og middag på restauranter på Beitostølen</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
