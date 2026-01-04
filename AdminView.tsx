import React, { useState } from 'react';
import { Product, Order, Category } from './types';
import { Pizza, ShoppingBag, Plus, Trash2, Package, Clock, DollarSign, X, MapPin, BarChart3, ChevronRight } from 'lucide-react';

interface AdminViewProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
}

const AdminView: React.FC<AdminViewProps> = ({ products, setProducts, orders, setOrders }) => {
  const [activeTab, setActiveTab] = useState<'orders' | 'products'>('orders');
  const [isAddingProduct, setIsAddingProduct] = useState(false);

  const stats = {
    revenue: orders.reduce((acc, o) => acc + o.total, 0),
    totalOrders: orders.length,
    pending: orders.filter(o => o.status === 'Pendente').length
  };

  return (
    <div className="pt-40 pb-40 bg-soft-black min-h-screen">
      <div className="container mx-auto px-6">
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-10 mb-20">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <BarChart3 className="text-tomato-red w-5 h-5" />
              <span className="text-xs font-black text-white/30 uppercase tracking-[0.4em]">Painel de Gestão</span>
            </div>
            <h2 className="text-5xl md:text-6xl font-bold text-white font-title">Dashboard Operacional</h2>
          </div>
          <div className="flex bg-dark-gray p-2 rounded-[2rem] border border-white/5 shadow-2xl">
            <button onClick={() => setActiveTab('orders')} className={`px-10 py-4 rounded-[1.5rem] font-bold text-sm tracking-widest uppercase transition-all ${activeTab === 'orders' ? 'bg-tomato-red text-white shadow-xl' : 'text-white/40 hover:text-white'}`}>Pedidos</button>
            <button onClick={() => setActiveTab('products')} className={`px-10 py-4 rounded-[1.5rem] font-bold text-sm tracking-widest uppercase transition-all ${activeTab === 'products' ? 'bg-tomato-red text-white shadow-xl' : 'text-white/40 hover:text-white'}`}>Cardápio</button>
          </div>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-20">
          <div className="bg-dark-gray p-12 rounded-[2.5rem] border border-white/5 flex items-center gap-10 shadow-xl">
            <div className="bg-tomato-red/10 p-6 rounded-2xl text-tomato-red"><DollarSign className="w-10 h-10" /></div>
            <div>
              <p className="text-xs font-black text-white/30 uppercase tracking-[0.2em] mb-2">Faturamento</p>
              <p className="text-4xl font-bold text-white font-title">R$ {stats.revenue.toFixed(2)}</p>
            </div>
          </div>
          <div className="bg-dark-gray p-12 rounded-[2.5rem] border border-white/5 flex items-center gap-10 shadow-xl">
            <div className="bg-oven-orange/10 p-6 rounded-2xl text-oven-orange"><Package className="w-10 h-10" /></div>
            <div>
              <p className="text-xs font-black text-white/30 uppercase tracking-[0.2em] mb-2">Entregas</p>
              <p className="text-4xl font-bold text-white font-title">{stats.totalOrders}</p>
            </div>
          </div>
          <div className="bg-dark-gray p-12 rounded-[2.5rem] border border-white/5 flex items-center gap-10 shadow-xl">
            <div className="bg-white/5 p-6 rounded-2xl text-white"><Clock className="w-10 h-10" /></div>
            <div>
              <p className="text-xs font-black text-white/30 uppercase tracking-[0.2em] mb-2">Pendentes</p>
              <p className="text-4xl font-bold text-white font-title">{stats.pending}</p>
            </div>
          </div>
        </div>

        {activeTab === 'orders' ? (
          <div className="space-y-10">
            {orders.length === 0 ? (
               <div className="text-center py-40 bg-dark-gray rounded-[3rem] border border-white/5">
                 <p className="text-white/20 font-light italic text-xl uppercase tracking-widest">Nenhum pedido no momento</p>
               </div>
            ) : orders.map(order => (
              <div key={order.id} className="bg-dark-gray rounded-[3rem] p-12 shadow-2xl border border-white/5 hover:border-tomato-red/30 transition-all group">
                <div className="flex flex-col lg:flex-row justify-between gap-16">
                  <div className="flex-1">
                    <div className="flex items-center gap-5 mb-10">
                      <span className="bg-tomato-red/20 text-tomato-red text-[10px] font-black px-5 py-2.5 rounded-xl uppercase tracking-widest border border-tomato-red/30">#ID-{order.id}</span>
                      <span className="text-white/5">|</span>
                      <span className="text-white/30 text-[10px] font-black uppercase tracking-widest">{new Date(order.timestamp).toLocaleString('pt-BR')}</span>
                    </div>
                    <h4 className="text-4xl font-bold text-white mb-4 font-title">{order.customerName}</h4>
                    <p className="text-white/50 text-sm mb-12 flex items-center gap-3 italic">
                      <MapPin className="w-5 h-5 text-tomato-red" /> {order.address}
                    </p>
                    <div className="space-y-5 pt-12 border-t border-white/5">
                      {order.items.map((item, idx) => (
                        <div key={idx} className="flex justify-between items-center text-lg">
                          <span className="text-white/80 font-medium">{item.quantity}x {item.name}</span>
                          <span className="text-white/30 italic">R$ {(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="lg:w-96 flex flex-col justify-between items-end gap-16">
                    <div className="text-right">
                      <p className="text-xs font-black text-white/20 uppercase tracking-widest mb-3">Valor do Lote</p>
                      <p className="text-6xl font-bold text-tomato-red font-title">R$ {order.total.toFixed(2)}</p>
                    </div>
                    <div className="flex flex-wrap justify-end gap-3">
                      {(['Pendente', 'Preparando', 'Enviado', 'Finalizado'] as Order['status'][]).map(s => (
                        <button key={s} onClick={() => setOrders(prev => prev.map(o => o.id === order.id ? {...o, status: s} : o))} className={`px-6 py-3.5 rounded-[1.2rem] text-[10px] font-black uppercase tracking-widest transition-all ${order.status === s ? 'bg-oven-orange text-white shadow-xl' : 'bg-soft-black text-white/20 hover:text-white border border-white/5'}`}>
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="animate-in fade-in duration-500">
             <div className="flex justify-between items-center mb-16">
              <h3 className="text-4xl font-bold text-white font-title tracking-tight">Estoque Ativo ({products.length})</h3>
              <button onClick={() => setIsAddingProduct(true)} className="bg-tomato-red hover:bg-oven-orange text-white px-10 py-5 rounded-[1.5rem] font-bold text-sm flex items-center gap-4 hover:shadow-2xl transition-all shadow-tomato-red/20 uppercase tracking-widest">
                <Plus className="w-6 h-6" /> Novo Item
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
              {products.map(product => (
                <div key={product.id} className="bg-dark-gray rounded-[2.5rem] p-8 border border-white/5 group hover:border-tomato-red/30 transition-all flex flex-col">
                  <div className="relative aspect-video rounded-3xl overflow-hidden mb-8">
                    <img src={product.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={product.name} />
                  </div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] font-black text-oven-orange uppercase tracking-[0.2em]">{product.category}</span>
                    <span className="font-bold text-white">R$ {product.price.toFixed(2)}</span>
                  </div>
                  <h4 className="text-xl font-bold text-white mb-10 font-title leading-tight line-clamp-1">{product.name}</h4>
                  <div className="flex items-center justify-between pt-8 border-t border-white/5 mt-auto">
                    <div className="flex items-center gap-4">
                      <div className={`w-3 h-3 rounded-full ${product.available ? 'bg-oven-orange animate-pulse' : 'bg-white/10'}`}></div>
                      <span className="text-[10px] font-black text-white/30 uppercase tracking-widest">{product.available ? 'Em Forno' : 'Pausado'}</span>
                    </div>
                    <button onClick={() => setProducts(prev => prev.map(p => p.id === product.id ? {...p, available: !p.available} : p))} className="text-[10px] font-black uppercase text-tomato-red hover:text-oven-orange transition-colors">
                      Alternar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminView;