import ForecastCard from "./components/ForecastCard";
import HytteklarCard from "./components/HytteklarCard";
import FjellovergangerCard from "./components/FjellovergangerCard";
import HeisStatusCard from "./components/HeisStatusCard";
import BussCard from "./components/BussCard";
import LangrennCard from "./components/LangrennCard";
import ValdresCard from "./components/ValdresCard";
import FjellturerCard from "./components/FjellturerCard";
import CameraSection from "./components/CameraSection";
import BeitoVideoCard from "./components/BeitoVideoCard";
import ButikkerCard from "./components/ButikkerCard";
import SteaksBonesCard from "./components/SteaksBonesCard";
import BeredskapCard from "./components/BeredskapCard";
import InnendorsCard from "./components/InnendorsCard";

import useWeather from "./Hooks/useWeather";
import useForecast from "./Hooks/useForecast";
import useHeisStatus from "./Hooks/useHeisStatus";

export default function App() {
  const beitoWeather = useWeather(61.249, 8.906);
  const loenWeather = useWeather(61.873, 6.857);

  const beitoForecast = useForecast(61.249, 8.906);
  const loenForecast = useForecast(61.873, 6.857);

  const { status, lastUpdated } = useHeisStatus();

  
  return (
    <div className="min-h-screen bg-slate-300">
      <div className="max-w-7xl mx-auto p-6">
        <h1 className="text-5xl font-bold mb-2">🏔️ Beitoportalen</h1>

        <p className="text-slate-600 mb-6">
          Din digitale fjellguide til Beitostølen og Valdresflye. Vær,
          føreforhold, fjellturer og opplevelser samlet på ett sted.
        </p>

        <div className="mb-4">
          <HytteklarCard
            beitoWeather={beitoWeather}
            loenWeather={loenWeather}
            status={status}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-6">
          <ForecastCard
            title="📍 Beitostølen - 4 dagers prognose"
            forecast={beitoForecast}
          />

          <ForecastCard
            title="📍 Bødal - 4 dagers prognose"
            forecast={loenForecast}
          />
        </div>

        <div className="mb-4">
          <HeisStatusCard status={status} lastUpdated={lastUpdated} />
        </div>

        <div className="mb-4">
          <LangrennCard />
        </div>

        <div className="mb-4">
          <ValdresCard />
        </div>

        <div className="mb-4">
          <FjellturerCard />
        </div>

        <div className="mb-6">
          <CameraSection />
        </div>

        <div className="mb-6">
          <BeitoVideoCard />
        </div>

        <div className="mb-4">
          <BussCard />
        </div>

        <div className="mb-4">
          <FjellovergangerCard />
        </div>

        <div className="mb-6">
          <ButikkerCard />
        </div>

        <div className="mb-6">
          <SteaksBonesCard />
        </div>
<div className="mb-6">
  <InnendorsCard />
</div>
        
<div className="mb-6">
  <BeredskapCard />
</div>
       

        <p className="text-slate-600 mb-6">
          Siden er laget av: Øyvind André Mathisen
        </p>
      </div>
    </div>
  );
}
