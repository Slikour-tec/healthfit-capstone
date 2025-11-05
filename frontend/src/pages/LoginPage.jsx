import React, { useState, useContext } from 'react';
import AuthContext from '../services/auth';
import { useNavigate } from 'react-router-dom';

export default function LoginPage(){
  const { login, register } = useContext(AuthContext);
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({});
  const nav = useNavigate();
  const submit = async (e) => {
    e.preventDefault();
    try{
      if(mode === 'login') await login(form.email, form.password);
      else await register(form.name, form.email, form.password);
      nav('/');
    } catch(err){ alert(err.response?.data?.message || 'Error'); }
  };
  return (
    <div className="card">
      <h2>{mode==='login' ? 'Login' : 'Register'}</h2>
      <form onSubmit={submit}>
        {mode==='register' && <>
          <label>Name</label>
          <input onChange={e=>setForm({...form, name:e.target.value})} required />
        </>}
        <label>Email</label>
        <input onChange={e=>setForm({...form, email:e.target.value})} required />
        <label>Password</label>
        <input type="password" onChange={e=>setForm({...form, password:e.target.value})} required />
        <button type="submit">{mode==='login' ? 'Login' : 'Register'}</button>
      </form>
      <p>
        <button onClick={()=>setMode(mode==='login'?'register':'login')} style={{background:'#666'}}>Switch to {mode==='login'?'Register':'Login'}</button>
      </p>
    </div>
  );
}
