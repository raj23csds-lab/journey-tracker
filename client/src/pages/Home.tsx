import { useEffect, useMemo, useState } from 'react';
import api from '../api';

interface Station { _id: string; name: string; code: string; line: string }

export default function Home() {
  const [stations, setStations] = useState<Station[]>([]);
  const [fromId, setFromId] = useState('');
  const [toId, setToId] = useState('');
  const [optimize, setOptimize] = useState<'time'|'interchanges'>('time');
  const [result, setResult] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/metro/stations').then(({ data }) => setStations(data));
  }, []);

  const options = useMemo(() => stations.map(s => ({ value: s._id, label: `${s.name} (${s.line})` })), [stations]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(''); setLoading(true); setResult(null);
    try {
      const { data } = await api.post('/journeys', { fromId, toId, optimize });
      setResult(data);
    } catch (e: any) {
      setError(e.response?.data?.error || 'Failed to compute journey');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded shadow">
        <form onSubmit={submit} className="grid gap-3 sm:grid-cols-2">
          <div>
            <label className="block text-sm mb-1">From</label>
            <select className="border rounded p-2 w-full" value={fromId} onChange={e=>setFromId(e.target.value)} required>
              <option value="" disabled>Select station</option>
              {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm mb-1">To</label>
            <select className="border rounded p-2 w-full" value={toId} onChange={e=>setToId(e.target.value)} required>
              <option value="" disabled>Select station</option>
              {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
          <div className="sm:col-span-2 flex items-center gap-4">
            <label className="text-sm">Optimize for:</label>
            <select className="border rounded p-2" value={optimize} onChange={e=>setOptimize(e.target.value as any)}>
              <option value="time">Time</option>
              <option value="interchanges">Fewer interchanges</option>
            </select>
            <button type="submit" className="ml-auto bg-blue-600 text-white px-4 py-2 rounded">{loading?'Computing...':'Find route'}</button>
          </div>
        </form>
        {error && <div className="text-red-600 text-sm mt-2">{error}</div>}
      </div>

      {result && (
        <div className="bg-white p-4 rounded shadow">
          <h2 className="text-lg font-semibold mb-2">Route</h2>
          <div className="space-y-1">
            {result.routeReadable.map((step: any, idx: number) => (
              <div key={idx} className="text-sm">{idx+1}. {step.station} <span className="text-gray-500">[{step.line}]</span> — {step.time} min, {step.distance} km</div>
            ))}
          </div>
          <div className="mt-3 text-sm">
            <div>Total time: <b>{result.totalTime} min</b></div>
            <div>Total distance: <b>{result.totalDistance} km</b></div>
            <div>Estimated fare: <b>₹{result.fare}</b></div>
          </div>
        </div>
      )}
    </div>
  );
}
