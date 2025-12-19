import React, { useState } from 'react';
import '../styles/App.css';
import '../styles/contact.css';

export default function Contact(){
  const [form, setForm] = useState({name:'',email:'',subject:'',message:''});
  const [status, setStatus] = useState(null);

  function handleChange(e){
    setForm(f=>({...f,[e.target.name]: e.target.value}));
  }

  function handleSubmit(e){
    e.preventDefault();
    // basic validation
    if(!form.name || !form.email || !form.message){
      setStatus({type:'error',text:'Please fill name, email and message.'});
      return;
    }
    // For demo: just log and show success
    console.log('Contact form submitted', form);
    setStatus({type:'success',text:'Thanks — we received your message (demo).'});
    setForm({name:'',email:'',subject:'',message:''});
  }

  return (
    <div className="page">
      <h2>Contact</h2>
      <p className="muted">Send us a message (demo). All submissions stay local.</p>

      <form className="form" onSubmit={handleSubmit}>
        <label>Name</label>
        <input name="name" value={form.name} onChange={handleChange} />

        <label>Email</label>
        <input name="email" value={form.email} onChange={handleChange} />

        <label>Subject</label>
        <input name="subject" value={form.subject} onChange={handleChange} />

        <label>Message</label>
        <textarea rows={5} name="message" value={form.message} onChange={handleChange} />

        <div>
          <button className="btn" type="submit">Send Message</button>
        </div>
        {status && <p className={status.type==='error' ? 'message error' : 'message success'}>{status.text}</p>}
      </form>
    </div>
  )
}
