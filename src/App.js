import React from 'react';
import { Outlet } from 'react-router-dom';
import Header from './components/Header';
import './styles/App.css';

function App() {
  return (
    <>
      <Header />

      <main>
        <Outlet />
      </main>

      <footer className="app-footer">
        Its the complete demo site
      </footer>
    </>
  );
}

export default App;
