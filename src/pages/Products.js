import React, { useEffect, useState } from 'react';
import '../styles/App.css';
import '../styles/products.css';

export default function Products() {
  const [products, setProducts] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    let mounted = true;
    fetch('/data/products.json').then(r => r.json()).then(d => { if (mounted) setProducts(d) }).catch(() => { });
    return () => mounted = false;
  }, []);

  return (
    <div className="page">
      <h2>Products</h2>
      <p className="muted">Explore the product. Gain the Power to Empire</p>

      <div className="product-grid">
        {products.map(p => (
          <div key={p.id} className="product" onClick={() => setSelected(p)}>
            <img src={p.image} alt="p" />
            <h4>{p.title}</h4>
            <div className="muted">${p.price}</div>
          </div>
        ))}
      </div>

      {selected && (
        <div className="modal-overlay" onClick={() => setSelected(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <h3>{selected.title}</h3>
            <img className="modal-image" src={selected.image} alt="sel" />
            <p className="muted">{selected.description}</p>
            <div style={{ marginTop: 8 }}><strong>${selected.price}</strong></div>
            <div style={{ marginTop: 12 }}>
              <button className="btn" onClick={() => { alert('Demo purchase not supported'); }}>Buy (demo)</button>
              <button style={{ marginLeft: 8 }} className="btn btn-ghost" onClick={() => setSelected(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
