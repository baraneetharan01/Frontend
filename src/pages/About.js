import React from 'react';
import '../styles/App.css';
import '../styles/about.css';
import react from 'react';

export default function About(){
  return (
    <div className="page">
      <h2>About</h2>
      <p className="muted">This fictional demo explores UI patterns for a themed marketplace. It demonstrates React routing, interactive components, and simple forms. It is not real commerce — do not use it for real transactions.</p>

      <section style={{marginTop:18}}>
        <h3>Design goals</h3>
        <ul>
          <li>Clear, responsive layout</li>
          <li>Interactive product and category previews</li>
          <li>Accessible forms and minimal validation</li>
        </ul>
      </section>
    </div>
  )
}
