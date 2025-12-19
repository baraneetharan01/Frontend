import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/App.css';
import '../styles/home.css';

export default function Home() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    let mounted = true;
    fetch('/data/categories.json')
      .then(res => res.json())
      .then(data => {
        if (mounted) setCategories(data);
      })
      .catch(() => {});
    return () => (mounted = false);
  }, []);

  return (
    <div>
      <section className="hero hero-gradient">
        <div className="hero-inner">
          <div className="hero-left">
            <h1 className="hero-title">Curated, fictional marketplace — demo only</h1>
            <p className="hero-sub">Interactive demo showcasing layout, product categories, and forms. Not a real marketplace.</p>
            <div className="hero-actions">
              <Link className="btn" to="/products">Explore Collections</Link>
              <Link className="btn btn-ghost" to="/about">Learn More</Link>
            </div>
          </div>

          <div className="hero-right">
            <div className="feature-grid">
              {categories.slice(0,3).map(c => (
                <div key={c.id} className="card">
                  <img src={c.image} alt={c.title} />
                  <h4>{c.title}</h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <h3>About Brand</h3>
        <p className="muted">We curate thematic items for demonstration and learning. Emphasis on responsible learning, safety, and privacy awareness.</p>
      </section>

      <section className="section">
        <h3>Product Categories</h3>
        <div className="card-grid">
          {categories.length ? (
            categories.map(c => (
              <Link key={c.id} to="/products" className="card">
                <img src={c.image} alt={c.title} />
                <h4>{c.title}</h4>
              </Link>
            ))
          ) : (
            <div className="card">Loading categories...</div>
          )}
        </div>
      </section>
    </div>
  );
  }
