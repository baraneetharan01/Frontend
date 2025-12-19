import React, { useState } from 'react';
import '../styles/App.css';
import '../styles/login.css';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '', remember: false });
  const [msg, setMsg] = useState(null);
  

  function change(e) {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  }

  function submit(e) {
    e.preventDefault();
    if (!form.email || !form.password) {
      setMsg('Please enter email and password');
      return;
    }
    console.log('Login (demo):', form);
    setMsg('Logged in (demo).');
    
    localStorage.setItem('demo_user', JSON.stringify({ email: form.email }));
  }

  return (
    <div className="page">
      <h2>Login</h2>
      <form className="form" onSubmit={submit}>
        <label>Email</label>
        <input name="email" value={form.email} onChange={change} />

        <label>Password</label>
        <input type="password" name="password" value={form.password} onChange={change} />

        <label className="checkbox-row">
          <input type="checkbox" name="remember" checked={form.remember} onChange={change} /> Remember me
        </label>

        <div className="form-actions">
          <button className="btn" type="submit">Sign in</button>
        </div>
        {msg && <p className="message">{msg}</p>}
      </form>
    </div>
  )
}
