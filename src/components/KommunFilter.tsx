import { useState, useEffect } from 'react';
import api from '../api/client';
import type { Kommun } from '../types';

interface KommunFilterProps {
  selected: string;
  onChange: (kommun: string) => void;
}

export default function KommunFilter({ selected, onChange }: KommunFilterProps) {
  const [kommuner, setKommuner] = useState<Kommun[]>([]);

  useEffect(() => {
    api.get('/kommuner').then((res) => setKommuner(res.data.data)).catch(() => {});
  }, []);

  return (
    <select
      value={selected}
      onChange={(e) => onChange(e.target.value)}
      className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      <option value="">Alla kommuner</option>
      {kommuner.map((k) => (
        <option key={k.kommun} value={k.kommun}>
          {k.kommun} ({k.count})
        </option>
      ))}
    </select>
  );
}