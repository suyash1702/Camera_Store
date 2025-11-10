import React from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Categories from './components/Categories';
import FeaturedProducts from './components/FeaturedProducts';
import SEOSection from './components/SEOSection';
import PromoBanner from './components/PromoBanner';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Categories />
      <FeaturedProducts />
      <SEOSection />
      <PromoBanner />
      <Footer />
    </div>
  );
}

export default App;

