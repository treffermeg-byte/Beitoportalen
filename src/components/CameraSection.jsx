export default function CameraSection() {
  return (
    <div className="bg-slate-200 rounded-3xl p-6 shadow">
      <h2 className="font-bold text-2xl mb-6">
        📸 Kameraer
      </h2>

      <div className="grid md:grid-cols-2 gap-6">

        <div className="border border-slate-500 rounded-2xl overflow-hidden bg-slate-100">
          <img
            src="https://beito.com/bilde/bilde.jpg"
            alt="Beitostølen Sentrum"
            className="w-full h-48 object-cover"
          />
          <div className="p-3 font-semibold">
            📸 Beitostølen Sentrum
          </div>
        </div>

        <div className="border border-slate-500 rounded-2xl overflow-hidden bg-slate-100">
          <img
            src="https://beito.com/bilde/uppload/raudalenalpin.jpg"
            alt="Slettefjell"
            className="w-full h-48 object-cover"
          />
          <div className="p-3 font-semibold">
            📸 Slettefjell
          </div>
        </div>

        <div className="border border-slate-500 rounded-2xl overflow-hidden bg-slate-100">
          <img
            src="https://kamera.atlas.vegvesen.no/api/images/3000012_1"
            alt="Valdresflye"
            className="w-full h-48 object-cover"
          />
          <div className="p-3 font-semibold">
            📸 Valdresflye
          </div>
        </div>

      </div>

      {/* OLAEXPRESSEN & RAUDALEN */}
      <div className="grid md:grid-cols-2 gap-6 mt-6">
        <a
          href="https://www.beito.com/vaer-fore/"
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-2xl bg-slate-100 hover:bg-white border border-slate-500 p-5 transition shadow-sm"
        >
          <div className="text-xl font-bold text-slate-900 mb-2">
            🚡 OlaExpressen
          </div>
          <p className="text-slate-700 text-sm mb-3">
            6-seters ekspressheis midt i Beitostølen sentrum med rask tilgang til Olabakken og utsikt mot fjellene rundt.
          </p>
          <span className="text-sm font-semibold text-blue-700">
            Se live kamera og førestatus →
          </span>
        </a>

        <a
          href="https://www.beito.com/vaer-fore/"
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-2xl bg-slate-100 hover:bg-white border border-slate-500 p-5 transition shadow-sm"
        >
          <div className="text-xl font-bold text-slate-900 mb-2">
            ⛷️ Raudalen
          </div>
          <p className="text-slate-700 text-sm mb-3">
            Roligere alpinsenter på vestsiden av dalen med varierte løyper og utsikt mot Slettefjell og Jotunheimen.
          </p>
          <span className="text-sm font-semibold text-blue-700">
            Se live kamera og førestatus →
          </span>
        </a>
      </div>
    </div>
  );
}
