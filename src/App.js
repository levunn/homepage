// src/App.js
import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import GalleryPage from './pages/GalleryPage'; // 既存のものをそのまま使う
import { c } from './theme';

function App() {
  return (
    <div className="min-h-screen font-inter" style={{ backgroundColor: c.bg }}>
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route
          path="/gallery"
          element={
            <main className="max-w-4xl mx-auto px-5 pt-20">
              <GalleryPage />
            </main>
          }
        />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
