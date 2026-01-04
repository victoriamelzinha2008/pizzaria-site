
import React, { useState } from 'react';
import { X, ShoppingBag, Minus, Plus, Trash2, Send, ChevronLeft } from 'lucide-react';
import { CartItem, PizzeriaInfo } from './types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdate: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  total: number;
  info: PizzeriaInfo;
  onPlaceOrder: (details: { name: string, address: string, phone: string, payment: string }) => void;
}

const Cart: React.FC<CartProps> = ({ isOpen, onClose, items, onUpdate, onRemove, total, info, onPlaceOrder }) => {
  const [step, setStep] = useState<'items' | 'checkout'>('items');
  const [formData, setFormData] = useState({ name: '', phone: '', address: '', payment: 'Pix' });

  if (!isOpen) return null;

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.address || !formData.phone) return;

    // 1. Registrar pedido internamente
    onPlaceOrder(formData);

    // 2. Construir mensagem ultra-organizada para o WhatsApp
    const orderId = Math.random().toString(36).substr(2, 5).toUpperCase();
    const date = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

    let msg = `*🍕 NOVO PEDIDO - L'ARTIGIANO*\n`;
    msg += `------------------------------------------\n`;
    msg += `*Protocolo:* #${orderId}\n`;
    msg += `*Horário:* ${date}\n`;
    msg += `------------------------------------------\n\n`;
    
    msg += `*👤 CLIENTE*\n`;
    msg += `${formData.name}\n`;
    msg += `${formData.phone}\n\n`;

    msg += `*📍 ENDEREÇO DE ENTREGA*\n`;
    msg += `${formData.address}\n\n`;

    msg += `*🛒 ITENS DO PEDIDO*\n`;
    items.forEach(item => {
      msg += `• ${item.quantity}x ${item.name} (_R$ ${(item.price * item.quantity).toFixed(2)}_)\n`;
    });
    msg += `\n`;

    msg += `*💳 PAGAMENTO*\n`;
    msg += `${formData.payment}\n\n`;

    msg += `------------------------------------------\n`;
    msg += `*💰 TOTAL: R$ ${total.toFixed(2)}*\n`;
    msg += `------------------------------------------\n\n`;
    msg += `_Pedido gerado via Cardápio Digital_`;

    // 3. Redirecionar
    const url = `https://wa.me/${info.phone}?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank');
    
    // 4. Resetar estados
    setStep('items');
    setFormData({ name: '', phone: '', address: '', payment: 'Pix' });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div className="absolute inset-0 bg-soft-black/80 backdrop-blur-sm transition-opacity" onClick={onClose}></div>
      <div className="relative w-full max-w-lg bg-soft-white h-full shadow-[0_0_50px_rgba(230,57,70,0.2)] flex flex-col animate-in slide-in-from-right duration-300">
        
        <header className="p-8 bg-soft-black text-white flex items-center justify-between border-b border-white/10">
          <div>
            <h2 className="text-3xl font-bold font-title tracking-tight">
              {step === 'items' ? 'Meu Pedido' : 'Dados de Entrega'}
            </h2>
            <p className="text-white/40 text-[10px] uppercase font-black tracking-[0.3em] mt-2">
              {items.length} {items.length === 1 ? 'item selecionado' : 'itens selecionados'}
            </p>
          </div>
          <button onClick={onClose} className="p-3 bg-white/5 hover:bg-tomato-red/20 hover:text-tomato-red rounded-xl transition-all text-white/50">
            <X className="w-6 h-6" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-8 space-y-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-30">
              <ShoppingBag className="w-16 h-16 mb-8 text-charcoal" />
              <p className="font-title text-2xl text-charcoal tracking-widest uppercase">Sacola vazia</p>
              <p className="text-sm text-charcoal/60 mt-3 font-medium">Escolha suas pizzas favoritas no cardápio.</p>
            </div>
          ) : step === 'items' ? (
            <div className="space-y-6">
              {items.map(item => (
                <div key={item.id} className="bg-white p-5 rounded-3xl border border-light-gray flex gap-5 animate-in fade-in slide-in-from-bottom duration-300">
                  <img src={item.image} className="w-24 h-24 object-cover rounded-2xl border border-light-gray shadow-sm" alt={item.name} />
                  <div className="flex-1 py-1">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-charcoal text-lg font-title">{item.name}</h4>
                      <button onClick={() => onRemove(item.id)} className="text-light-gray hover:text-tomato-red transition-colors">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center bg-soft-white border border-light-gray rounded-xl p-1">
                        <button onClick={() => onUpdate(item.id, -1)} className="p-1.5 hover:bg-white rounded-lg transition-all"><Minus className="w-4 h-4 text-charcoal" /></button>
                        <span className="px-5 text-sm font-black text-charcoal">{item.quantity}</span>
                        <button onClick={() => onUpdate(item.id, 1)} className="p-1.5 hover:bg-white rounded-lg transition-all"><Plus className="w-4 h-4 text-charcoal" /></button>
                      </div>
                      <span className="font-bold text-tomato-red text-lg">R$ {(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <form id="checkout-form" onSubmit={handleCheckout} className="space-y-8 animate-in fade-in slide-in-from-right duration-300">
              <div className="space-y-6">
                <div>
                  <label className="text-[10px] font-black text-charcoal/40 uppercase tracking-[0.3em] mb-3 block">Seu Nome</label>
                  <input required type="text" placeholder="Como te chamamos?" className="w-full p-5 bg-white border border-light-gray rounded-2xl focus:border-tomato-red outline-none transition-all text-sm text-charcoal shadow-sm" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                </div>
                <div>
                  <label className="text-[10px] font-black text-charcoal/40 uppercase tracking-[0.3em] mb-3 block">Endereço Completo</label>
                  <textarea required rows={3} placeholder="Rua, número, bairro e algum ponto de referência" className="w-full p-5 bg-white border border-light-gray rounded-2xl focus:border-tomato-red outline-none transition-all text-sm text-charcoal shadow-sm" value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-[10px] font-black text-charcoal/40 uppercase tracking-[0.3em] mb-3 block">WhatsApp</label>
                    <input required type="tel" placeholder="(00) 00000-0000" className="w-full p-5 bg-white border border-light-gray rounded-2xl focus:border-tomato-red outline-none transition-all text-sm text-charcoal shadow-sm" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                  </div>
                  <div>
                    <label className="text-[10px] font-black text-charcoal/40 uppercase tracking-[0.3em] mb-3 block">Forma de Pagamento</label>
                    <select className="w-full p-5 bg-white border border-light-gray rounded-2xl focus:border-tomato-red outline-none transition-all text-sm text-charcoal shadow-sm appearance-none" value={formData.payment} onChange={e => setFormData({...formData, payment: e.target.value})}>
                      <option>Pix</option>
                      <option>Cartão (Na Entrega)</option>
                      <option>Dinheiro (Levar troco?)</option>
                    </select>
                  </div>
                </div>
              </div>
            </form>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-10 border-t border-light-gray bg-white/50 backdrop-blur-lg">
            <div className="flex justify-between items-center mb-10">
              <span className="text-charcoal/40 text-xs font-black uppercase tracking-widest">Total com entrega</span>
              <span className="text-4xl font-bold font-title text-charcoal">R$ {total.toFixed(2)}</span>
            </div>
            
            {step === 'items' ? (
              <button 
                onClick={() => setStep('checkout')}
                className="w-full btn-primary text-xl tracking-widest uppercase py-6 shadow-2xl"
              >
                Prosseguir para Entrega
              </button>
            ) : (
              <div className="flex gap-4">
                <button onClick={() => setStep('items')} className="flex-1 btn-secondary text-xs flex items-center justify-center gap-2">
                  <ChevronLeft className="w-4 h-4" /> VOLTAR
                </button>
                <button form="checkout-form" type="submit" className="flex-[2] btn-primary text-sm flex items-center justify-center gap-3">
                  <Send className="w-5 h-5" /> FINALIZAR NO WHATSAPP
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
