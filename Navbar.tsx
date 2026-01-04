
import React, { useState, useEffect } from 'react';
import { Pizza, ShoppingCart, Menu, X } from 'lucide-react';
import { ViewState } from './types';

interface NavbarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
  cartCount: number;
  toggleCart: () => void;
  handleOrderAction: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentView, setView, cartCount, toggleCart, handleOrderAction }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-300 ${scrolled ? 'fixed-nav py-3' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex items-center justify-between">
        <div 
          className="flex items-center gap-3 cursor-pointer group" 
          onClick={() => setView('home')}
        >
          <div className="bg-tomato-red p-2.5 rounded-xl transition-transform group-hover:rotate-12 group-hover:scale-110 shadow-lg">
            <Pizza className="w-5 h-5 text-white" />
          </div>
          <span className="text-2xl font-bold tracking-tight text-white font-title">
            L'Artigiano
          </span>
        </div>

        <div className="hidden md:flex items-center gap-10 text-sm font-semibold uppercase tracking-wider text-white/80">
          {['home', 'menu', 'about'].map((view) => (
            <button
              key={view}
              onClick={() => setView(view as ViewState)}
              className={`hover:text-tomato-red transition-all relative py-1 ${currentView === view ? 'text-tomato-red' : ''}`}
            >
              {view === 'home' ? 'Home' : view === 'menu' ? 'Cardápio' : 'Manifesto'}
              <span className={`absolute -bottom-1 left-1/2 -translate-x-1/2 h-1 bg-tomato-red rounded-full transition-all ${currentView === view ? 'w-2' : 'w-0'}`}></span>
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={toggleCart}
            className="relative bg-dark-gray text-white p-3 rounded-xl border border-white/5 hover:border-tomato-red/50 transition-all group"
          >
            <ShoppingCart className="w-5 h-5 group-hover:scale-110" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-tomato-red text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full ring-2 ring-soft-black animate-bounce">
                {cartCount}
              </span>
            )}
          </button>
          
          <button 
            onClick={handleOrderAction}
            className="hidden sm:flex bg-tomato-red hover:bg-oven-orange text-white px-8 py-3 rounded-xl font-bold text-sm transition-all shadow-lg active:scale-95"
          >
            Pedir agora
          </button>
          
          <button className="md:hidden text-white p-2">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
