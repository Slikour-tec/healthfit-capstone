import React, { useEffect, useState } from 'react';
import api from '../services/api';
import { Chart, LineController, LineElement, PointElement, LinearScale, Title, CategoryScale } from 'chart.js';
import { useRef } from 'react';

Chart.register(LineController, LineElement, PointElement, LinearScale, Title, CategoryScale);

export default function StatsPage(){
  const [stats, setStats] = useState({});
  const canvasRef = useRef();
  useEffect(() => {
    async function load(){
      const res = await api.get('/api/entries/stats?days=30');
      setStats(res.data.stats || {});
      // draw small chart placeholder
      const ctx = canvasRef.current.getContext('2d');
      new Chart(ctx, {
        type: 'line',
        data: {
          labels: ['-6','-5','-4','-3','-2','-1','0'],
          datasets: [{ label: 'Steps (sample)', data: [3000,5000,4000,7000,6500,8000,7200], fill:false }]
        },
        options: { responsive:true, plugins:{ title:{ display:true, text:'Sample Steps (placeholder)' } } }
      });
    }
    load();
  }, []);
  return (
    <div>
      <h1>Stats</h1>
      <div className="card">
        <p>Average calories (30d): {Math.round(stats.avgCalories || 0)}</p>
        <p>Average steps (30d): {Math.round(stats.avgSteps || 0)}</p>
        <p>Average sleep (30d): {Number(stats.avgSleep || 0).toFixed(1)}</p>
        <p>Entries counted: {stats.count || 0}</p>
        <canvas ref={canvasRef} width="600" height="300"></canvas>
      </div>
    </div>
  );
}
