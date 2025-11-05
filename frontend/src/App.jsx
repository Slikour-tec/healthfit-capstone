import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import Dashboard from './pages/Dashboard';
import EntryForm from './pages/EntryForm';
import StatsPage from './pages/StatsPage';
import { AuthProvider } from './services/auth';

export default function App(){
  return (
    <AuthProvider>
      <nav className="nav">
        <Link to="/">Dashboard</Link>
        <Link to="/entry">New Entry</Link>
        <Link to="/stats">Stats</Link>
        <Link to="/login">Login</Link>
      </nav>
      <main className="container">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/entry" element={<EntryForm />} />
          <Route path="/stats" element={<StatsPage />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </main>
    </AuthProvider>
  );
}
