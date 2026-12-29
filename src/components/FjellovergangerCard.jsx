export default function FjellovergangerCard() {
  const overganger = [
    {
      navn: "Valdresflye",
      vei: "Fv. 51",
      bilde: "/valdresflye.jpg",
      url: "https://www.vegvesen.no/trafikk/fjelloverganger/91146625?lat=61.41104&lng=8.81768&zoom=10",
    },
    {
      navn: "Gardli - Bygdin",
      vei: "Fv. 51",
      bilde: "/Bygdin.jpg",
      url: "https://www.vegvesen.no/trafikk/",
    },
    {
      navn: "Værskei - Lenningen",
      vei: "Fv. 251",
      bilde: "/lenningen.jpg",
      url: "https://www.vegvesen.no/trafikk/",
    },
    {
      navn: "Tyin - Eidsbugarden",
      vei: "Fv. 252",
      bilde: "/tyin-eidsbugarden.jpg",
      url: "https://www.vegvesen.no/trafikk/",
    },
  ];

  return (
    <div className="bg-white rounded-3xl p-5 md:p-6 shadow">
      <h2 className="text-2xl font-bold mb-4">🚧 Fjelloverganger</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {overganger.map((item) => (
          <a
            key={item.navn}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative h-36 rounded-2xl overflow-hidden block shadow-sm"
            style={{
              backgroundImage: `url('${item.bilde}')`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="absolute inset-0 bg-black/45 group-hover:bg-black/35 transition" />

            <div className="relative h-full p-4 flex items-end justify-between gap-2 text-white">
              <div>
                <div className="font-bold text-xl leading-tight">
                  {item.navn}
                </div>
                <div className="text-sm text-white/85 mt-0.5">{item.vei}</div>
              </div>

              <span className="shrink-0 rounded-full bg-white/20 backdrop-blur-sm border border-white/25 px-3 py-1 text-xs font-semibold group-hover:bg-white group-hover:text-slate-900 transition">
                Trafikkmeldinger →
              </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
