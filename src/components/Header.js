import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/App.css';
import '../styles/header.css';

export default function Header(){
  return (
    <header className="app-header">
      <Link to="/" className="brand">
        <img src="https://img.freepik.com/premium-vector/ph-logo-design_731343-380.jpg" alt="logo" />
        <span>MERN Dark Web</span>
      </Link>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/login">Login</Link>
      </nav>
    </header>
  )
}
