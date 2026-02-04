import { useState, useEffect } from 'react';
import { getSummary } from '../services/api';

function Summary() {
  const [summary, setSummary] = useState({});

  useEffect(() => {
    fetchSummary();
  }, []);

  const fetchSummary = async () => {
    try {
      const res = await getSummary();
      setSummary(res.data);
    } catch (err) {
      alert('Failed to fetch summary');
    }
  };

  return (
    <div className="mb-4">
      <h2 className="text-xl">Category Summary</h2>
      <ul>
        {Object.entries(summary).map(([category, amount]) => (
          <li key={category} className="border p-2">{category}: {amount}</li>
        ))}
      </ul>
    </div>
  );
}

export default Summary;