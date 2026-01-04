import React, { useState } from 'react';
import { Product, Category } from './types';
import { Plus, ShoppingBag, Star, Flame } from 'lucide-react';

interface MenuViewProps {
  products: Product[];
  addToCart: (p: Product) => void;
}

const MenuView: React.FC<MenuViewProps> = ({ products, addToCart }) => {
  const [activeCategory, setActiveCategory] = useState<Category>('Tradicionais');
  const categories: Category[] = ['Tradicionais', 'Especiais', 'Doces', 'Bebidas'];

  const filtered = products.filter(p => p.category === activeCategory);

  return (
    <div className="pt-40 pb-32 bg-soft-black min-h-screen">
      <div className="container mx-auto px-6">
        <header className="mb-20 text-center">
          <div className="inline-flex items-center gap-2 mb-4 bg-tomato-red/10 px-4 py-2 rounded-full border border-tomato-red/20">
            <Flame className="w-4 h-4 text-tomato-red" />
            <span className="text-xs font-bold uppercase tracking-widest text-tomato-red">Sabor em Brasa</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-bold text-white font-title mb-6 leading-tight">Nosso Cardápio</h2>
          <p className="text-white/60 font-light text-lg max-w-2xl mx-auto">
            Escolha entre as clássicas napolitanas ou nossas criações autorais com ingredientes de origem controlada.
          </p>
        </header>

        {/* Categories Bar */}
        <div className="flex justify-center flex-wrap gap-3 mb-16 sticky top-24 z-40 py-4 bg-soft-black/80 backdrop-blur-md rounded-2xl border border-white/5">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-3.5 rounded-xl font-bold text-sm tracking-wider uppercase transition-all ${
                activeCategory === cat 
                ? 'bg-tomato-red text-white shadow-xl shadow-tomato-red/20' 
                : 'text-white/60 hover:text-white hover:bg-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filtered.map(product => (
            <div key={product.id} className="product-card flex flex-col h-full animate-in fade-in slide-in-from-bottom duration-500 overflow-hidden group">
              {/* Product Image (4:3) */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                {!product.available && (
                  <div className="absolute inset-0 bg-charcoal/80 backdrop-blur-sm flex items-center justify-center">
                    <span className="bg-white text-charcoal px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest">Esgotado hoje</span>
                  </div>
                )}
                {product.category === 'Especiais' && (
                  <div className="absolute top-4 left-4 bg-tomato-red text-white text-[10px] font-black px-3 py-1.5 rounded-lg uppercase tracking-widest shadow-lg">
                    Destaque
                  </div>
                )}
              </div>

              {/* Product Info */}
              <div className="flex-1 p-8 flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-bold text-charcoal font-title leading-tight">{product.name}</h3>
                  <div className="flex items-center gap-1 text-oven-orange bg-oven-orange/10 px-2 py-1 rounded-lg">
                    <Star className="w-3.5 h-3.5 fill-oven-orange" />
                    <span className="text-xs font-black">4.9</span>
                  </div>
                </div>
                
                <p className="text-charcoal/60 text-sm font-light leading-relaxed mb-8 flex-1 italic">
                  {product.description}
                </p>
                
                <div className="flex items-center justify-between pt-6 border-t border-light-gray mt-auto">
                  <span className="text-2xl font-bold text-oven-orange font-title">
                    R$ {product.price.toFixed(2)}
                  </span>
                  
                  <button 
                    disabled={!product.available}
                    onClick={() => addToCart(product)}
                    className="bg-tomato-red hover:bg-oven-orange disabled:bg-light-gray text-white p-4 rounded-2xl transition-all shadow-lg active:scale-95 group/btn"
                    title="Adicionar ao pedido"
                  >
                    <Plus className="w-6 h-6 group-hover/btn:rotate-90 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MenuView;