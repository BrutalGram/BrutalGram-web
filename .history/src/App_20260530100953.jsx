import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Create from './pages/Create';
import Vault from './pages/Vault';
import Random from './components/Random';
import Send from './pages/Send'; // 🔮 The chosen one

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/create" element={<Create />} />
      <Route path="/vault" element={<Vault />} />
      <Route path="/random" element={<Random />} />
      <Route path="/send" element={<Send />} /> {/* ← Add this */}
    </Routes>
  );
}







