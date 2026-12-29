export default function InnendorsCard() {
  return (
    <div className="relative overflow-hidden rounded-3xl shadow-lg text-white bg-slate-800">
      {/* Lysere bakgrunnsbilde */}
      <img
        src="/spa.jpg"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center opacity-80 pointer-events-none"
      />
      {/* Lett toning så teksten fortsatt står godt frem */}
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
          {/* SPEL */}
          <div className="flex flex-col sm:flex-row gap-4 rounded-2xl border border-white/25 bg-slate-950/65 backdrop-blur-[2px] p-3.5 items-start sm:items-center">
            <img
              src="/spel.jpg"
              alt="Spel – Aktivitetsbar"
              className="w-full sm:w-32 h-28 sm:h-24 object-cover rounded-xl shrink-0"
            />
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-lg text-white">
                🎯 Spel – Aktivitetsbar
              </h3>
              <p className="text-sm text-white/95 mt-1 leading-relaxed">
                Aktivitetsbar på Bergo med duckpin, dart, minigolf, shuffleboard
                og biljard. Åpent man–fre 15:00–00:00 og lør–søn 12:00–00:00
                (18+, barn i følge med voksne til kl. 21:00).
              </p>
              <div className="flex flex-wrap gap-2 mt-3">
                <a
                  href="https://beito.com/aktivitet/spel/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-xl bg-sky-600 hover:bg-sky-700 text-white px-3.5 py-1.5 text-xs font-semibold transition"
                >
                  Mer info & priser →
                </a>
              </div>
            </div>
          </div>

          {/* RIDDERBADET SPA */}
          <div className="flex flex-col sm:flex-row gap-4 rounded-2xl border border-white/25 bg-slate-950/65 backdrop-blur-[2px] p-3.5 items-start sm:items-center">
            <img
              src="/spa.jpg"
              alt="Ridderbadet Spa"
              className="w-full sm:w-32 h-28 sm:h-24 object-cover rounded-xl shrink-0"
            />
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-lg text-white">
                🧖 Ridderbadet Spa
              </h3>
              <p className="text-sm text-white/95 mt-1 leading-relaxed">
                Spa- og badeopplevelse på Beitostølen, åpent alle dager kl.
                08:00–22:00.
              </p>
              <div className="flex flex-wrap gap-2 mt-3">
                <a
                  href="https://www.riddergaarden.no/ridderbadet/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-1.5 text-xs font-semibold transition"
                >
                  Info →
                </a>
                <a
                  href="https://booking.resdiary.com/widget/Standard/RidderbadetVoksenavd/42468"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-xl bg-slate-800 hover:bg-slate-900 text-white px-3.5 py-1.5 text-xs font-semibold transition"
                >
                  Booking →
                </a>
              </div>
            </div>
          </div>

          {/* SVØMMING BEITO RESORT HOTEL */}
          <div className="flex flex-col sm:flex-row gap-4 rounded-2xl border border-white/25 bg-slate-950/65 backdrop-blur-[2px] p-3.5 items-start sm:items-center">
            <img
              src="/svøm.jpg"
              alt="Svømming – Beito Resort Hotel"
              className="w-full sm:w-32 h-28 sm:h-24 object-cover rounded-xl shrink-0"
            />
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-lg text-white">
                🏊 Svømming – Beito Resort Hotel
              </h3>
              <p className="text-sm text-white/95 mt-1 leading-relaxed">
                25 m basseng (180 cm dypt, ca. 28 °C), barnebasseng og badstuer
                åpent alle dager kl. 07:00–21:00. Dagspass: kr 179 voksen, kr 99
                barn, kr 449 familie (2 voksne + 2 barn). Barn under 16 år med
                voksen.
              </p>
              <div className="flex flex-wrap gap-2 mt-3">
                <a
                  href="https://beito.com/aktivitet/svomming/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-xl bg-blue-600 hover:bg-blue-700 text-white px-3.5 py-1.5 text-xs font-semibold transition"
                >
                  Svømmeinfo & priser →
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 pt-1">
          <div className="rounded-2xl border border-white/25 bg-slate-950/65 backdrop-blur-[2px] p-4 flex flex-col justify-between gap-3">
            <div>
              <h3 className="font-bold text-base text-white">
                💪 Feel24 Treningssenter
              </h3>
              <p className="text-sm text-white/95 mt-1 leading-relaxed">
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

          <div className="rounded-2xl border border-dashed border-white/35 bg-slate-950/60 backdrop-blur-[2px] p-4 space-y-1.5">
            <h3 className="font-bold text-base text-white">
              ✨ Flere innendørsforslag du kan legge til
            </h3>
            <ul className="text-sm text-white/95 space-y-1 list-disc list-inside">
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
