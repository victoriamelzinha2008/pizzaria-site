
import React, { useState, useCallback, useMemo, useEffect } from 'react';
import { ViewState, Product, CartItem, Order } from './types';
import { INITIAL_PRODUCTS, PIZZERIA_INFO } from './constants';
import Navbar from './Navbar';
import HomeView from './HomeView';
import MenuView from './MenuView';
import Cart from './Cart';
import AdminView from './AdminView';
import { Instagram, MapPin, Phone, Clock, Lock, Flame, Pizza, MessageCircle } from 'lucide-react';

const AboutView = () => (
  <div className="pt-48 pb-32 bg-soft-black animate-in fade-in slide-in-from-bottom duration-700">
    <div className="container mx-auto px-6 max-w-5xl">
      <div className="text-center mb-24">
        <div className="inline-flex items-center gap-2 mb-4 bg-tomato-red/10 px-4 py-2 rounded-full border border-tomato-red/20">
          <Flame className="w-4 h-4 text-tomato-red" />
          <span className="text-xs font-bold uppercase tracking-widest text-tomato-red">Nosso Manifesto</span>
        </div>
        <h2 className="text-5xl md:text-7xl font-bold text-white font-title leading-tight">O Fogo é Nossa Alma</h2>
        <div className="w-16 h-1 bg-tomato-red mx-auto mt-8 rounded-full"></div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-center mb-40">
        <div className="space-y-8 text-lg text-white/60 font-light leading-relaxed">
          <p className="text-white font-semibold italic text-2xl">
            "Acreditamos que uma pizza perfeita nasce no encontro da paciência extrema com o calor agressivo."
          </p>
          <p>
            Na L'Artigiano, respeitamos o tempo da natureza. Nossa massa fermenta por 48 horas, resultando em uma digestibilidade incomparável e uma textura que você nunca sentiu.
          </p>
          <p>
            Não usamos atalhos. Nossos fornos são alimentados por lenha certificada e nossos mestres pizzaiolos abrem cada disco à mão, mantendo as bolhas de ar que trazem a leveza absoluta.
          </p>
        </div>
        <div className="relative group">
          <img src="https://images.unsplash.com/photo-1541745537411-b8046dc6d66c?auto=format&fit=crop&w=1200" className="w-full h-[600px] object-cover rounded-[2.5rem] shadow-2xl border border-white/5 saturate-[1.2]" alt="Pizza making process" />
          <div className="absolute -bottom-8 -left-8 bg-tomato-red p-10 rounded-[2.5rem] shadow-2xl hidden md:block border-4 border-soft-black">
            <span className="text-white text-5xl font-bold font-title block leading-none">48h</span>
            <span className="text-white/70 text-[10px] font-black uppercase tracking-[0.3em] block mt-3">Maturação Natural</span>
          </div>
        </div>
      </div>
    </div>
  </div>
);

export default function App() {
  const [currentView, setView] = useState<ViewState>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const savedProducts = localStorage.getItem('artigiano_products');
    const savedOrders = localStorage.getItem('artigiano_orders');
    if (savedProducts) setProducts(JSON.parse(savedProducts));
    if (savedOrders) setOrders(JSON.parse(savedOrders));
  }, []);

  useEffect(() => localStorage.setItem('artigiano_products', JSON.stringify(products)), [products]);
  useEffect(() => localStorage.setItem('artigiano_orders', JSON.stringify(orders)), [orders]);

  const cartCount = useMemo(() => cart.reduce((acc, item) => acc + item.quantity, 0), [cart]);
  const cartTotal = useMemo(() => cart.reduce((acc, item) => acc + (item.price * item.quantity), 0), [cart]);

  const addToCart = useCallback((product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  }, []);

  const updateQuantity = useCallback((id: string, delta: number) => {
    setCart(prev => prev.map(item => item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item));
  }, []);

  const removeFromCart = useCallback((id: string) => setCart(prev => prev.filter(item => item.id !== id)), []);

  const placeOrder = useCallback((orderDetails: { name: string, address: string, phone: string, payment: string }) => {
    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 6).toUpperCase(),
      customerName: orderDetails.name,
      address: orderDetails.address,
      payment: orderDetails.payment,
      items: [...cart],
      total: cartTotal,
      status: 'Pendente',
      timestamp: Date.now()
    };
    setOrders(prev => [newOrder, ...prev]);
    setCart([]);
  }, [cart, cartTotal]);

  const changeView = useCallback((view: ViewState) => {
    setView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Função inteligente para o botão "Pedir Agora"
  const handleOrderAction = useCallback(() => {
    if (cart.length > 0) {
      setIsCartOpen(true);
    } else {
      changeView('menu');
    }
  }, [cart.length, changeView]);

  return (
    <div className="bg-soft-black min-h-screen selection:bg-tomato-red selection:text-white relative">
      <Navbar 
        currentView={currentView} 
        setView={changeView} 
        cartCount={cartCount} 
        toggleCart={() => setIsCartOpen(true)}
        handleOrderAction={handleOrderAction}
      />
      
      <main className="min-h-screen">
        {currentView === 'home' && <HomeView setView={changeView} handleOrderAction={handleOrderAction} />}
        {currentView === 'menu' && <MenuView products={products} addToCart={addToCart} />}
        {currentView === 'about' && <AboutView />}
        {currentView === 'admin' && <AdminView products={products} setProducts={setProducts} orders={orders} setOrders={setOrders} />}
      </main>

      <footer className="bg-dark-gray py-32 text-white/50 border-t border-white/5">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-24">
            <div className="col-span-1 md:col-span-2">
              <h3 className="text-3xl font-bold text-white mb-8 font-title tracking-tight flex items-center gap-3">
                <Pizza className="text-tomato-red" /> L'Artigiano
              </h3>
              <p className="max-w-md leading-relaxed font-light mb-12 text-lg italic">
                A verdadeira alma da pizza artesanal. Calor, sabor e energia entregues com excelência e paixão.
              </p>
              <div className="flex gap-5">
                <a href={`https://instagram.com/${PIZZERIA_INFO.instagram.replace('@','')}`} target="_blank" rel="noreferrer" className="p-4 bg-soft-black border border-white/5 hover:border-tomato-red hover:text-white rounded-2xl transition-all shadow-xl">
                  <Instagram className="w-6 h-6" />
                </a>
                <a href={`https://wa.me/${PIZZERIA_INFO.phone}`} target="_blank" rel="noreferrer" className="p-4 bg-soft-black border border-white/5 hover:border-tomato-red hover:text-white rounded-2xl transition-all shadow-xl">
                  <Phone className="w-6 h-6" />
                </a>
              </div>
            </div>
            
            <div className="space-y-10">
              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30">Nossos Contatos</h4>
              <div className="space-y-6 text-sm">
                <div className="flex gap-5 items-start">
                  <MapPin className="w-6 h-6 text-tomato-red flex-shrink-0" />
                  <p className="font-light leading-relaxed">{PIZZERIA_INFO.address}</p>
                </div>
                <div className="flex gap-5 items-start">
                  <Clock className="w-6 h-6 text-tomato-red flex-shrink-0" />
                  <p className="font-light leading-relaxed">{PIZZERIA_INFO.hours}</p>
                </div>
              </div>
            </div>

            <div className="space-y-10">
              <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/30">Privacidade</h4>
              <div className="space-y-6">
                <button onClick={() => changeView('admin')} className="flex items-center gap-4 text-white/20 hover:text-tomato-red transition-all group">
                  <Lock className="w-5 h-5 group-hover:scale-110" />
                  <span className="text-xs uppercase tracking-widest font-black">Área Restrita</span>
                </button>
                <p className="text-[10px] italic leading-relaxed opacity-40">Acesso exclusivo para administração e gestão de pedidos ativos.</p>
              </div>
              <button 
                onClick={handleOrderAction}
                className="w-full bg-tomato-red text-white px-8 py-5 rounded-2xl font-bold text-sm shadow-xl active:scale-95 transition-all uppercase tracking-widest"
              >
                Pedir Agora
              </button>
            </div>
          </div>
          
          <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 opacity-40">
            <p className="text-[10px] uppercase font-black tracking-[0.4em]">
              &copy; {new Date().getFullYear()} L'Artigiano Pizzaria. Arte & Gastronomia.
            </p>
            <div className="flex gap-12 text-[10px] uppercase font-black tracking-[0.4em]">
              <a href="#" className="hover:text-white transition-colors">Privacidade</a>
              <a href="#" className="hover:text-white transition-colors">Termos</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Botão Flutuante de WhatsApp */}
      <a 
        href={`https://wa.me/${PIZZERIA_INFO.phone}`} 
        target="_blank" 
        rel="noreferrer"
        className="fixed bottom-8 right-8 z-[50] bg-[#25D366] text-white p-5 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all group animate-bounce hover:animate-none"
      >
        <MessageCircle className="w-8 h-8" />
        <span className="absolute right-full mr-4 bg-white text-charcoal px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity shadow-xl">
          Fale conosco no WhatsApp
        </span>
      </a>

      <Cart 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)} 
        items={cart} 
        onUpdate={updateQuantity} 
        onRemove={removeFromCart} 
        total={cartTotal} 
        info={PIZZERIA_INFO} 
        onPlaceOrder={placeOrder} 
      />
    </div>
  );
}
