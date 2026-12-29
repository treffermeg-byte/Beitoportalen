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

        <div className="border border-slate-500 rounded-2xl overflow-hidden bg-slate-100">
          <img
            src="https://beito.com/bilde/uppload/expressen.jpg"
            alt="OlaExpressen"
            className="w-full h-48 object-cover"
          />
          <div className="p-3 font-semibold">
            📸 OlaExpressen
          </div>
        </div>


        <div className="border border-slate-500 rounded-2xl overflow-hidden bg-slate-100">
          <img
            src="https://cdn.norwaylive.tv/snapshots/250beb48-48c9-4b4e-8260-852a90a690e6/kam1utsnitt1.jpg"
            alt="NorwayLive"
            className="w-full h-48 object-cover"
          />
          <div className="p-3 font-semibold">
            📸 Olabakken
          </div>
        </div>

                <div className="border border-slate-500 rounded-2xl overflow-hidden bg-slate-100">
          <img
            src="https://cdn.norwaylive.tv/snapshots/250beb48-48c9-4b4e-8260-852a90a690e6/kam2utsnitt1.jpg"
            alt="Slettefjell"
            className="w-full h-48 object-cover"
          />
          <div className="p-3 font-semibold">
            📸 Toppstasjonen
          </div>
        </div>

        
      </div>
    </div>
  );
}
