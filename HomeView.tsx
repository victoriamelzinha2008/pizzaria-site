
import React from 'react';
import { ViewState } from './types';
import { ArrowRight, Flame, Clock, Award } from 'lucide-react';

interface HomeViewProps {
  setView: (v: ViewState) => void;
  handleOrderAction: () => void;
}

const HomeView: React.FC<HomeViewProps> = ({ setView, handleOrderAction }) => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=1920&q=90" 
            className="w-full h-full object-cover brightness-[0.4]"
            alt="Pizza oven fire"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-soft-black via-transparent to-soft-black/40"></div>
          <div className="absolute inset-0 bg-soft-black/20"></div>
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-5xl">
          <div className="reveal flex justify-center mb-8">
            <span className="bg-tomato-red/10 border border-tomato-red/30 text-tomato-red px-6 py-2 rounded-full text-xs font-bold tracking-[0.3em] uppercase backdrop-blur-sm">
              Tradição que queima
            </span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold leading-[0.9] text-white font-title mb-10">
            CALOR, SABOR <br /> 
            <span className="text-tomato-red">& ENERGIA.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-white/70 font-light max-w-2xl mx-auto leading-relaxed mb-12">
            Pizzas artesanais elevadas pelo fogo real. Ingredientes selecionados e a alma da verdadeira gastronomia italiana em cada fatia.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <button 
              onClick={handleOrderAction}
              className="bg-tomato-red hover:bg-oven-orange text-white px-12 py-5 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all shadow-xl shadow-tomato-red/20 active:scale-95 group"
            >
              PEDIR AGORA
              <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
            </button>
            <button 
              onClick={() => setView('about')}
              className="bg-white/5 border border-white/20 hover:bg-white/10 text-white px-12 py-5 rounded-2xl font-bold text-lg transition-all backdrop-blur-md"
            >
              NOSSO MANIFESTO
            </button>
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-40">
          <div className="w-[1px] h-12 bg-white"></div>
          <span className="text-[10px] text-white tracking-[0.5em] uppercase font-bold">Role para sentir</span>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="py-32 bg-dark-gray">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                icon: Flame, 
                title: "FORNO À LENHA", 
                desc: "Calor intenso e natural que sela o sabor em segundos, criando a borda perfeita.",
                color: "text-tomato-red"
              },
              { 
                icon: Clock, 
                title: "TEMPO & MATURAÇÃO", 
                desc: "48 horas de fermentação lenta para uma massa leve, aerada e inconfundível.",
                color: "text-oven-orange"
              },
              { 
                icon: Award, 
                title: "SELEÇÃO DOP", 
                desc: "Ingredientes premium certificados. Do tomate San Marzano à muçarela fior di latte.",
                color: "text-white"
              },
            ].map((item, i) => (
              <div key={i} className="bg-soft-black/50 p-12 rounded-[2rem] border border-white/5 hover:border-tomato-red/30 transition-all group">
                <div className={`w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform ${item.color}`}>
                  <item.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-4 font-title">{item.title}</h3>
                <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomeView;
