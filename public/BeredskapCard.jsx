export default function BeredskapCard() {
  return (
    <div
      className="relative overflow-hidden rounded-3xl shadow-lg text-white"
      style={{
        backgroundImage: "url('/kors.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Mørk toning slik at hvit tekst og knapper er lett å lese */}
      <div className="absolute inset-0 bg-slate-950/75 backdrop-blur-[1px]" />

      <div className="relative z-10 p-5 md:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <h2 className="text-2xl font-bold">🏥 Praktisk info & beredskap</h2>
          <span className="rounded-full bg-red-600/90 px-3 py-1 text-xs font-semibold tracking-wide">
            Akutt: 113
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
          {/* Legevakt og nødnummer */}
          <div className="rounded-2xl bg-black/45 border border-white/15 p-4 space-y-2.5">
            <h3 className="font-bold text-lg">📞 Legevakt & nødtjenester</h3>

            <p className="text-sm text-white/90 leading-relaxed">
              Legevakt for Beitostølen (Øystre Slidre kommune) nås på{" "}
              <a
                href="tel:116117"
                className="font-bold underline decoration-white/60 hover:decoration-white"
              >
                116 117
              </a>
              .
            </p>

            <p className="text-sm text-red-200 font-semibold leading-relaxed">
              Ved akutt fare for liv og helse, ring{" "}
              <a
                href="tel:113"
                className="underline decoration-red-300 hover:text-white"
              >
                113
              </a>
              .
            </p>

            <p className="text-sm text-white/90 leading-relaxed">
              Valdres legevakt (Fagernes):{" "}
              <a
                href="tel:+4761361044"
                className="font-semibold underline decoration-white/60 hover:decoration-white"
              >
                +47 61 36 10 44
              </a>{" "}
              (hverdager 15:00–08:00, døgnåpent i helger og helligdager).
            </p>

            <div className="pt-1 flex flex-wrap gap-3 text-xs text-white/80">
              <span>
                Brann:{" "}
                <a href="tel:110" className="underline hover:text-white">
                  110
                </a>
              </span>
              <span>•</span>
              <span>
                Politi:{" "}
                <a href="tel:112" className="underline hover:text-white">
                  112
                </a>
              </span>
              <span>•</span>
              <span>
                Helse:{" "}
                <a href="tel:113" className="underline hover:text-white">
                  113
                </a>
              </span>
            </div>
          </div>

          {/* Fjellvett og skredvarsel */}
          <div className="rounded-2xl bg-black/45 border border-white/15 p-4 flex flex-col justify-between space-y-3">
            <div className="space-y-2">
              <h3 className="font-bold text-lg">🧭 Fjellvett & skredvarsel</h3>
              <p className="text-sm text-white/90 leading-relaxed">
                Sjekk vær-, føre- og skredforhold før du legger ut på tur i
                fjellet, tilpass turen etter dagsform og utstyr, og meld fra om
                hvor du går.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <a
                href="https://www.varsom.no/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 px-3.5 py-2 text-sm font-semibold transition"
              >
                Skredvarsel (Varsom) →
              </a>

              <a
                href="https://www.dnt.no/fjellvettreglene/"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 px-3.5 py-2 text-sm font-semibold transition"
              >
                Fjellvettreglene →
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <a
            href="https://www.ostre-slidre.kommune.no/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-white text-slate-950 hover:bg-slate-100 font-semibold px-4 py-2 text-sm transition"
          >
            Valdres legevakt / Øystre Slidre →
          </a>

          <a
            href="https://www.rodekors.no/hjelpekorps/"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-white font-medium px-4 py-2 text-sm transition"
          >
            Røde Kors Hjelpekorps →
          </a>
        </div>
      </div>
    </div>
  );
}
