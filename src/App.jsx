import ForecastCard from "./components/ForecastCard";
import HytteklarCard from "./components/HytteklarCard";
import FjellovergangerCard from "./components/FjellovergangerCard";
import HeisStatusCard from "./components/HeisStatusCard";
import BussCard from "./components/BussCard";
import LangrennCard from "./components/LangrennCard";
import FjellturerCard from "./components/FjellturerCard";
import CameraSection from "./components/CameraSection";
import BeitoVideoCard from "./components/BeitoVideoCard";
import ButikkerCard from "./components/ButikkerCard";
import SteaksBonesCard from "./components/SteaksBonesCard";
import ValdresCard from "./components/ValdresCard";

import useWeather from "./Hooks/useWeather";
import useForecast from "./Hooks/useForecast";

export default function App() {
  // Værdata
  const beitoWeather = useWeather(61.249, 8.906);
  const bygdinWeather = useWeather(61.334, 8.796);

  // Værprognoser
  const beitoForecast = useForecast(61.249, 8.906);
  const bygdinForecast = useForecast(61.334, 8.796);

  return (
    <div className="min-h-screen bg-slate-300">
      <div className="max-w-7xl mx-auto p-6">

        {/* HEADER */}
        <header className="mb-6">
          <h1 className="text-5xl font-bold mb-2">
            🏔️ Beitoportalen
          </h1>

          <p className="text-slate-600">
            Din digitale fjellguide til Beitostølen,
            Valdresflye og Bygdin. Vær, føreforhold,
            fjellturer og opplevelser samlet på ett sted.
          </p>
        </header>

        {/* VÆR AKKURAT NÅ */}
        <section className="mb-6">
          <HytteklarCard
            beitoWeather={beitoWeather}
            bygdinWeather={bygdinWeather}
          />
        </section>

        {/* VÆRPROGNOSER */}
        <section className="grid md:grid-cols-2 gap-6 mb-6">

          <ForecastCard
            title="📍 Beitostølen - 4 dagers prognose"
            forecast={beitoForecast}
          />

          <ForecastCard
            title="📍 Bygdin - 4 dagers prognose"
            forecast={bygdinForecast}
          />

        </section>

        {/* FJELLOVERGANGER */}
        <section className="mb-6">
          <FjellovergangerCard />
        </section>

        {/* HEISSTATUS */}
        <section className="mb-6">
          <HeisStatusCard />
        </section>

        {/* VALDRES */}
       <section className="mb-6">
       <ValdresCard />
       </section>
        
        {/* LANGRENN */}
        <section className="mb-6">
          <LangrennCard />
        </section>

        {/* BUSS */}
        <section className="mb-6">
          <BussCard />
        </section>
        
        {/* FJELLTURER */}
        <section className="mb-6">
          <FjellturerCard />
        </section>

        {/* WEBKAMERAER */}
        <section className="mb-6">
          <CameraSection />
        </section>

        {/* BEITOSTØLEN VIDEO */}
        <section className="mb-6">
          <BeitoVideoCard />
        </section>

        {/* BUTIKKER */}
        <section className="mb-6">
          <ButikkerCard />
        </section>

        {/* RESTAURANTER */}
        <section className="mb-6">
          <SteaksBonesCard />
        </section>

        {/* FOOTER */}
        <footer className="mt-10 border-t border-slate-400 pt-4">
          <p className="text-slate-600 text-sm">
            © {new Date().getFullYear()} Beitoportalen
          </p>

          <p className="text-slate-600 text-sm mt-1">
            Siden er laget av Øyvind André Mathisen
          </p>
        </footer>

      </div>
    </div>
  );
}
