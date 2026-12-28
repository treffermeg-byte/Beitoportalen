import { useEffect, useState } from "react";

const weatherIcons = {
  clearsky_day: "☀️",
  clearsky_night: "🌙",
  fair_day: "🌤️",
  fair_night: "🌙",
  partlycloudy_day: "⛅",
  partlycloudy_night: "☁️",
  cloudy: "☁️",
  rain: "🌧️",
  lightrain: "🌦️",
  heavyrain: "🌧️",
  rainshowers_day: "🌦️",
  rainshowers_night: "🌧️",
  sleet: "🌨️",
  snow: "❄️",
  lightsnow: "🌨️",
  heavysnow: "❄️",
  fog: "🌫️",
  thunderstorm: "⛈️",
};

function getLocalDateKey(isoString) {
  const d = new Date(isoString);
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function useForecast(lat, lon) {
  const [forecast, setForecast] = useState([]);

  useEffect(() => {
    async function fetchForecast() {
      try {
        const response = await fetch(
          `https://api.met.no/weatherapi/locationforecast/2.0/compact?lat=${lat}&lon=${lon}`
        );

        if (!response.ok) {
          throw new Error(`HTTP-feil: ${response.status}`);
        }

        const data = await response.json();
        const timeseries = data?.properties?.timeseries ?? [];

        // Grupper alle målinger etter lokal dato (YYYY-MM-DD)
        const groupedByDay = new Map();

        for (const item of timeseries) {
          const dateKey = getLocalDateKey(item.time);
          if (!groupedByDay.has(dateKey)) {
            groupedByDay.set(dateKey, []);
          }
          groupedByDay.get(dateKey).push(item);
        }

        // Sorter datoene kronologisk og hent ut de 4 første dagene
        const sortedDays = Array.from(groupedByDay.entries())
          .sort(([a], [b]) => a.localeCompare(b))
          .slice(0, 4);

        const dailyForecasts = sortedDays.map(([, dayData]) => {
          const temps = dayData.map(
            (item) => item.data.instant.details.air_temperature
          );

          const winds = dayData.map(
            (item) => item.data.instant.details.wind_speed
          );

          // Bruk next_1_hours hvis den finnes, ellers next_6_hours for dager lenger frem
          const precipitation = dayData.reduce(
            (sum, item) =>
              sum +
              (item.data.next_1_hours?.details?.precipitation_amount ??
                item.data.next_6_hours?.details?.precipitation_amount ??
                0),
            0
          );

          // Finn målingen som ligger nærmest kl. 12:00 lokal tid for ikonet
          const midday = dayData.reduce((closest, item) => {
            const closestDiff = Math.abs(new Date(closest.time).getHours() - 12);
            const itemDiff = Math.abs(new Date(item.time).getHours() - 12);
            return itemDiff < closestDiff ? item : closest;
          }, dayData[0]);

          const symbolCode =
            midday.data.next_1_hours?.summary?.symbol_code ||
            midday.data.next_6_hours?.summary?.symbol_code ||
            "cloudy";

          const maxTemp = Math.round(Math.max(...temps));
          const minTemp = Math.round(Math.min(...temps));
          const maxWind = Math.round(Math.max(...winds));

          const estimatedSnow =
            maxTemp <= 0 ? Math.round(precipitation) : 0;

          return {
            day: new Date(midday.time).toLocaleDateString("nb-NO", {
              weekday: "short",
            }),
            icon: weatherIcons[symbolCode] || "⛅",
            symbolCode,
            maxTemp,
            minTemp,
            wind: maxWind,
            precipitation: Math.round(precipitation * 10) / 10,
            newSnow: estimatedSnow,
          };
        });

        setForecast(dailyForecasts);
      } catch (error) {
        console.error("Feil ved henting av prognose:", error);
        setForecast([]);
      }
    }

    fetchForecast();

    const interval = setInterval(fetchForecast, 15 * 60 * 1000);
    return () => clearInterval(interval);
  }, [lat, lon]);

  return forecast;
}
