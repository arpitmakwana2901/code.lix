import React from 'react';
import Navbar from './components/Navbar';
import ProductHero from './components/ProductHero';
import Features from './components/Features';
import Reviews from './components/Reviews';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="min-h-screen bg-amara-cream text-amara-navy font-sans">
      <Navbar />
      <main>
        <ProductHero />
        <Features />
        <Reviews />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

export default App;
