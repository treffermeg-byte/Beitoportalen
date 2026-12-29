export default function ButikkerOgMatCard() {
  const restauranter = [
    {
      navn: "🥩 Huset-Steaks & Bones",
      url: "https://steaksandbones.no/",
    },
    {
      navn: "🍽️ Lodge 900",
      url: "https://www.barcraft.no/lodge900",
    },
    {
      navn: "☕ Caféen",
      url: "https://www.barcraft.no/cafeen",
    },
    {
      navn: "🍝 Casa Montagna",
      url: "https://www.riddergaarden.no/casa-montagna/",
    },
    {
      navn: "🍕 Peppes Pizza",
      url: "https://order.peppes.no/",
    },
    {
      navn: "🍲 Jotunstogo",
      url: "https://jotunstogo.no/",
    },
  ];

  const butikker = [
    {
      navn: "🛒 Spar",
      url: "https://www.google.com/maps/place/SPAR+Beitost%C3%B8len/@61.248395,8.9061766,258m/data=!3m1!1e3!4m15!1m8!3m7!1s0x4615451ef03bdda3:0xe618ff5901072f23!2s2953+Beitost%C3%B8len!3b1!8m2!3d61.2485809!4d8.9064937!16s%2Fm%2F0fqqzcm!3m5!1s0x4615451874704699:0xfbb7040918da2574!8m2!3d61.2487582!4d8.9066256!16s%2Fg%2F1ptwzrk7z?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
    },
    {
      navn: "🛒 Extra",
      url: "https://www.google.com/maps/place/Extra+Beitost%C3%B8len/@61.2466105,8.9098978,258m/data=!3m1!1e3!4m6!3m5!1s0x461545180ae7f4d9:0x39e9188176c78f8b!8m2!3d61.2466796!4d8.91015!16s%2Fg%2F12mkqyp4p?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
    },
    {
      navn: "🛒 Kiwi",
      url: "https://www.google.com/maps/place/KIWI+Beitost%C3%B8len/@61.2430737,8.9164551,729m/data=!3m1!1e3!4m6!3m5!1s0x46155acadf028f69:0x89308b5ca0d38c7b!8m2!3d61.2428889!4d8.9209356!16s%2Fg%2F1td1t057?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
    },
    {
      navn: "🍷 Vinmonopolet",
      note: "⚠️ Stengt tirsdager",
      highlight: true,
      url: "https://www.google.com/maps/place/Vinmonopolet/@61.2465657,8.9097345,129m/data=!3m1!1e3!4m6!3m5!1s0x461545180ae7f4d9:0x6ea60ac8b18eb8ee!8m2!3d61.2464696!4d8.9107248!16s%2Fg%2F12mkqyy5q?entry=ttu&g_ep=EgoyMDI2MTIxNi4wIKXMDSoASAFQAw%3D%3D",
    },
    {
      navn: "🍺 Kjeldarn Pub",
      url: "https://beito.com/en/restaurant/kjeldarn-pub/",
    },
    {
      navn: "🍻 Bryggerihuset",
      url: "https://business.untappd.com/app/boards/35444?page=1",
    },
  ];

  return (
    <div className="relative rounded-3xl overflow-hidden shadow-lg border border-slate-400 p-5 md:p-6 text-white bg-slate-900/90">
      <div className="relative z-10">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          🛒 Butikker & Mat
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* RESTAURANTER */}
          <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-4">
            <h3 className="text-lg font-bold mb-3">🍽️ Restauranter</h3>

            <div className="space-y-2">
              {restauranter.map((item) => (
                <a
                  key={item.navn}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between gap-2 rounded-xl bg-black/30 hover:bg-black/45 border border-white/15 px-3.5 py-2.5 text-sm sm:text-base font-semibold transition"
                >
                  <span>{item.navn}</span>
                  <span className="text-white/60 group-hover:translate-x-0.5 transition-transform">
                    →
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* BUTIKKER */}
          <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-4">
            <h3 className="text-lg font-bold mb-3">🛒 Butikker</h3>

            <div className="space-y-2">
              {butikker.map((item) => (
                <a
                  key={item.navn}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-sm sm:text-base font-semibold transition border ${
                    item.highlight
                      ? "bg-black/35 hover:bg-black/50 border-amber-400/60"
                      : "bg-black/30 hover:bg-black/45 border-white/15"
                  }`}
                >
                  <div>
                    <div>{item.navn}</div>
                    {item.note && (
                      <div className="text-xs font-medium text-amber-300 mt-0.5">
                        {item.note}
                      </div>
                    )}
                  </div>
                  <span className="text-white/60 group-hover:translate-x-0.5 transition-transform">
                    →
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
