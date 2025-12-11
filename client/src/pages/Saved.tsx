import { useEffect, useState } from 'react';
import api from '../api';

export default function Saved() {
  const [journeys, setJourneys] = useState<any[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/journeys/me').then(({ data }) => setJourneys(data)).catch(e => setError(e.response?.data?.error || 'Failed'));
  }, []);

  return (
    <div className="bg-white p-4 rounded shadow">
      <h1 className="text-lg font-semibold mb-2">My Saved Journeys</h1>
      {error && <div className="text-red-600 text-sm">{error}</div>}
      <div className="space-y-3">
        {journeys.map((j) => (
          <div key={j._id} className="border rounded p-3">
            <div className="text-sm">{j.fromStation?.name} → {j.toStation?.name} ({j.optimizedFor})</div>
            <div className="text-xs text-gray-600">{j.totalTime} min, {j.totalDistance} km, fare ₹{j.totalFare}</div>
          </div>
        ))}
        {journeys.length===0 && <div className="text-sm text-gray-600">No journeys yet.</div>}
      </div>
    </div>
  );
}
