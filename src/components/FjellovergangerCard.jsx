export default function FjellovergangerCard() {
  const fjelloverganger = [
    {
      navn: "Valdresflye",
      emoji: "🏔️",
      vei: "FV51",
      bilde: "/valdresflye.jpg",
      url: "https://www.vegvesen.no/trafikk/fjelloverganger/91146625?lat=61.41113&lng=8.81777&zoom=11.23",
    },
    {
      navn: "Tyin–Eidsbugarden",
      emoji: "❄️",
      vei: "FV252",
      bilde: "/tyin-eidsbugarden.jpg",
      url: "https://www.vegvesen.no/trafikk/fjelloverganger/91127006?lat=61.30333&lng=8.26492&zoom=11.32",
    },
  ];

  return (
    <div className="bg-white rounded-3xl p-6 shadow">
      <h2 className="text-2xl font-bold mb-6">
        🚧 Fjelloverganger
      </h2>

      <div className="grid md:grid-cols-2 gap-6">
        {fjelloverganger.map((fjell) => (
          <a
            key={fjell.vei}
            href={fjell.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative h-56 rounded-3xl overflow-hidden block shadow-sm transition hover:shadow-lg"
          >
            {/* Bakgrunnsbilde med svak zoom ved hover */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
              style={{
                backgroundImage: `url('${fjell.bilde}')`,
              }}
            />

            {/* Mørkt overlegg for lesbar tekst */}
            <div className="absolute inset-0 bg-black/45 transition group-hover:bg-black/50" />

            {/* Innhold */}
            <div className="relative h-full p-6 flex flex-col justify-end text-white">
              <div className="font-bold text-3xl">
                {fjell.emoji} {fjell.navn}
              </div>

              <div className="text-white/90 font-medium mt-1">
                {fjell.vei}
              </div>

              <div className="mt-3 flex items-center justify-between gap-3 flex-wrap">
                <span className="text-sm font-semibold text-white/90">
                  ⚪ Sjekk live veistatus
                </span>

                <span className="inline-flex items-center rounded-full bg-white/20 backdrop-blur-sm px-4 py-1.5 text-sm font-semibold text-white border border-white/30 transition group-hover:bg-white group-hover:text-gray-900">
                  Se trafikkmeldinger →
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
