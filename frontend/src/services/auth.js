import React, { createContext, useState, useEffect } from 'react';
import api from './api';

const AuthContext = createContext();

export function AuthProvider({ children }){
  const [user, setUser] = useState(null);
  useEffect(() => {
    const token = localStorage.getItem('hf_token');
    if(token){
      api.get('/api/auth/me').then(r => setUser(r.data.user)).catch(()=>{ localStorage.removeItem('hf_token'); });
    }
  }, []);
  const login = async (email,password) => {
    const res = await api.post('/api/auth/login', { email, password });
    localStorage.setItem('hf_token', res.data.token);
    setUser(res.data.user);
    return res.data;
  };
  const register = async (name,email,password) => {
    const res = await api.post('/api/auth/register', { name, email, password });
    localStorage.setItem('hf_token', res.data.token);
    setUser(res.data.user);
    return res.data;
  };
  const logout = () => { localStorage.removeItem('hf_token'); setUser(null); };
  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>;
}

export default AuthContext;
