import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CategoryGrid from './components/CategoryGrid';
import ProductShowcase from './components/ProductShowcase';
import ValueProps from './components/ValueProps';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';

const App: React.FC = () => {
  return (
    <div className="font-sans antialiased text-cased-dark bg-cased-cream min-h-screen selection:bg-cased-dark selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <CategoryGrid />
        <ProductShowcase />
        <ValueProps />
      </main>
      <Footer />
      <ChatWidget />
    </div>
  );
};

export default App;