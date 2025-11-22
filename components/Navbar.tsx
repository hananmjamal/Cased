import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, Menu, User, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-8 flex justify-between items-center mix-blend-difference text-white pointer-events-none">
        {/* Left: Mobile Menu & Links */}
        <div className="flex items-center gap-8 pointer-events-auto">
          <button 
            className="lg:hidden"
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label="Open Menu"
          >
            <Menu className="w-8 h-8" />
          </button>
          <div className="hidden lg:flex gap-8 text-xs font-black tracking-[0.2em] uppercase">
            <a href="#shop" className="hover:underline decoration-2 underline-offset-8 transition-all">Shop</a>
            <a href="#about" className="hover:underline decoration-2 underline-offset-8 transition-all">About</a>
            <a href="#journal" className="hover:underline decoration-2 underline-offset-8 transition-all">Journal</a>
          </div>
        </div>

        {/* Center: Logo */}
        <div className="absolute left-1/2 transform -translate-x-1/2 pointer-events-auto">
          <a href="/" className="font-serif text-4xl md:text-5xl font-bold tracking-tighter hover:scale-105 transition-transform duration-300 block">
            Cased.
          </a>
        </div>

        {/* Right: Utilities */}
        <div className="flex items-center gap-8 pointer-events-auto">
           <button aria-label="Search" className="group">
            <Search className="w-6 h-6 group-hover:scale-110 transition-transform" />
          </button>
          <button aria-label="Account" className="hidden sm:block group">
            <User className="w-6 h-6 group-hover:scale-110 transition-transform" />
          </button>
          <button aria-label="Cart" className="group relative">
            <ShoppingBag className="w-6 h-6 group-hover:scale-110 transition-transform" />
            <span className="absolute -top-2 -right-2 bg-white text-black text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full">2</span>
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-[60] transform transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
        <div className="relative w-full md:w-[400px] h-full bg-cased-cream p-8 flex flex-col shadow-2xl">
          <div className="flex justify-between items-center mb-12">
            <span className="font-serif text-3xl font-bold text-cased-dark">Cased.</span>
            <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 hover:rotate-90 transition-transform duration-300">
              <X className="w-8 h-8 text-cased-dark" />
            </button>
          </div>
          
          <div className="flex flex-col gap-8 text-4xl font-serif text-cased-dark">
            <a href="#" className="hover:text-cased-vibrant transition-colors italic">New Arrivals</a>
            <a href="#" className="hover:text-cased-vibrant transition-colors">Shop All</a>
            <a href="#" className="hover:text-cased-vibrant transition-colors">Sustainability</a>
            <a href="#" className="hover:text-cased-vibrant transition-colors text-cased-vibrant">Sale</a>
          </div>

          <div className="mt-auto">
            <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Follow Us</p>
            <div className="flex gap-4 text-sm font-medium text-cased-dark">
                <a href="#">Instagram</a>
                <a href="#">TikTok</a>
                <a href="#">Twitter</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;