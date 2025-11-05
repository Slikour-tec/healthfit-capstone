import React, { useEffect, useState, useContext } from 'react';
import api from '../services/api';
import AuthContext from '../services/auth';

export default function Dashboard(){
  const [entries, setEntries] = useState([]);
  const { user } = useContext(AuthContext);
  useEffect(() => {
    async function load(){ 
      const res = await api.get('/api/entries'); 
      setEntries(res.data.entries || []);
    }
    load();
  }, []);
  return (
    <div>
      <h1>Dashboard</h1>
      <div className="card">
        <h3>Recent Entries</h3>
        {entries.length===0 && <p>No entries yet.</p>}
        <ul>
          {entries.map(e=>(
            <li key={e._id}>{new Date(e.date).toLocaleDateString()} — Calories: {e.metrics.calories} — Steps: {e.metrics.steps} — Sleep: {e.metrics.sleepHours}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
