import React, { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

export default function EntryForm(){
  const [form, setForm] = useState({ date: new Date().toISOString().slice(0,10), metrics: { calories:2000, steps:0, sleepHours:8, weight:'' }, notes: '' });
  const nav = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    try{
      await api.post('/api/entries', form);
      alert('Saved');
      nav('/');
    } catch(err){ alert(err.response?.data?.message || 'Error'); }
  };
  return (
    <div className="card">
      <h2>New Entry</h2>
      <form onSubmit={submit}>
        <label>Date</label>
        <input type="date" value={form.date} onChange={e=>setForm({...form, date:e.target.value})} required />
        <label>Calories</label>
        <input type="number" value={form.metrics.calories} onChange={e=>setForm({...form, metrics:{...form.metrics, calories: Number(e.target.value)}})} />
        <label>Steps</label>
        <input type="number" value={form.metrics.steps} onChange={e=>setForm({...form, metrics:{...form.metrics, steps: Number(e.target.value)}})} />
        <label>Sleep hours</label>
        <input type="number" value={form.metrics.sleepHours} onChange={e=>setForm({...form, metrics:{...form.metrics, sleepHours: Number(e.target.value)}})} step="0.1" />
        <label>Weight (kg)</label>
        <input type="number" value={form.metrics.weight} onChange={e=>setForm({...form, metrics:{...form.metrics, weight: Number(e.target.value)}})} step="0.1" />
        <label>Notes</label>
        <textarea value={form.notes} onChange={e=>setForm({...form, notes: e.target.value})}></textarea>
        <button type="submit">Save Entry</button>
      </form>
    </div>
  );
}
