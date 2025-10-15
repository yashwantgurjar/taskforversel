import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import CourseCatalog from './pages/CourseCatalog';
import Dashboard from './pages/Dashboard';
import { ToastContainer } from 'react-toastify';

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: 20 }}>
        <nav style={{ marginBottom: 20 }}>
          <Link to="/" style={{ marginRight: 10 }}>Catalog</Link>
          <Link to="/dashboard">Dashboard</Link>
        </nav>

        <Routes>
          <Route path="/" element={<CourseCatalog />} />
          <Route path="/dashboard" element={<Dashboard />} />
        </Routes>

        <ToastContainer />
      </div>
    </BrowserRouter>
  );
}





