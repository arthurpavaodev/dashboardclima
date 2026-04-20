'use client';
import { useState, useEffect } from 'react';
import WeatherCard from '../components/WeatherCard';
import HistoryChart from '../components/HistoryChart';

export default function Dashboard() {
  const [station, setStation] = useState('A701');
  const [weather, setWeather] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchWeather = async () => {
    setLoading(true);
    setWeather(null);

    try {
      const res = await fetch(`/api/clima?estacao=${station}`);
      const data = await res.json();

      setWeather(data);

      if (data.hourly) {
        // Correção do erro de tipo: adicionado :any e :number
        const history = data.hourly.time.slice(0, 12).map((t: any, i: number) => ({
          time: new Date(t).getHours() + 'h',
          temp: data.hourly.temperature_2m[i]
        }));
        setChartData(history);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeather();
  }, [station]);

  return (
    <main className="min-h-screen bg-[#0f172a] text-white p-6">
      <div className="max-w-5xl mx-auto">

        <header className="mb-10 text-center">
          <h1 className="text-4xl font-extrabold tracking-tight">
            🌦️ Dashboard do Clima ☀️
          </h1>
          <p className="text-gray-400 mt-2">
            Veja o tempo em tempo real
          </p>
        </header>

        <div className="flex justify-center mb-8">
          <div className="bg-white/10 backdrop-blur-md border border-white/20 p-4 rounded-xl shadow-lg flex gap-4 items-center">
            <span className="text-sm text-gray-300">Cidade:</span>

            <select
              value={station}
              onChange={(e) => setStation(e.target.value)}
              className="bg-transparent border border-white/30 rounded-lg p-2 text-white focus:outline-none cursor-pointer"
            >
              <option value="A701" className="text-black">Barreirinhas</option>
              <option value="A201" className="text-black">Lago da Pedra</option>
              <option value="A301" className="text-black">Pinheiro</option>
            </select>
          </div>
        </div>

        <div className="space-y-6">
          <WeatherCard data={weather} loading={loading} />
          <HistoryChart historyData={chartData} />
        </div>

      </div>
    </main>
  );
}