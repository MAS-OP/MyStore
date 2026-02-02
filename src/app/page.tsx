'use client';
import { useState } from 'react';
import { storeConfig } from './config';

export default function Home() {
  const [cart, setCart] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState("الكل");

  const filtered = activeTab === "الكل" 
    ? storeConfig.products 
    : storeConfig.products.filter((p: any) => p.category === activeTab);

  // --- دالات التحكم بالسلة (الإضافات الجديدة) ---
  
  const addToCart = (product: any) => {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      setCart(cart.map((item) => 
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const decreaseQuantity = (productId: any) => {
    const existing = cart.find((item) => item.id === productId);
    if (existing.quantity > 1) {
      setCart(cart.map((item) => 
        item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
      ));
    } else {
      setCart(cart.filter((item) => item.id !== productId));
    }
  };

  const removeItem = (productId: any) => {
    setCart(cart.filter((item) => item.id !== productId));
  };

  const totalPrice = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  return (
    <div style={{ backgroundColor: '#050505', color: '#fff', minHeight: '100vh', direction: 'rtl', padding: '20px' }}>
      
      {/* الرأس كما هو */}
      <header style={{ textAlign: 'center', marginBottom: '30px', paddingBottom: '20px', borderBottom: '1px solid #333' }}>
        <h1 style={{ color: '#d4af37', fontSize: '2rem', margin: 0 }}>{storeConfig.name}</h1>
        <p style={{ color: '#888', marginTop: '10px' }}>{storeConfig.description}</p>
      </header>

      {/* الأقسام كما هي */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '40px', flexWrap: 'wrap' }}>
        {storeConfig.categories.map((tab: any) => (
          <button key={tab} onClick={() => setActiveTab(tab)} style={{
            padding: '10px 25px', borderRadius: '25px', border: '1px solid #d4af37',
            background: activeTab === tab ? '#d4af37' : 'transparent',
            color: activeTab === tab ? '#000' : '#d4af37', cursor: 'pointer', fontWeight: 'bold'
          }}>{tab}</button>
        ))}
      </div>

      {/* المنتجات كما هي */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '25px', paddingBottom: '150px', maxWidth: '1200px', margin: '0 auto' }}>
        {filtered.map((p: any) => (
          <div key={p.id} style={{ background: '#111', borderRadius: '15px', overflow: 'hidden', border: '1px solid #333' }}>
            <img src={p.image} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div style={{ padding: '20px', textAlign: 'center' }}>
              <h3 style={{ fontSize: '1.2rem', color: '#fff' }}>{p.name}</h3>
              <p style={{ color: '#d4af37', fontWeight: 'bold' }}>{p.price} ﷼</p>
              <button onClick={() => addToCart(p)} style={{ width: '100%', padding: '12px', background: '#fff', color: '#000', border: 'none', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>أضف للسلة 🛍️</button>
            </div>
          </div>
        ))}
      </div>

      {/* السلة العائمة المحدثة (بأزرار التحكم) */}
      {cart.length > 0 && (
        <div style={{ position: 'fixed', bottom: '20px', left: '50%', transform: 'translateX(-50%)', width: '95%', maxWidth: '600px', background: 'rgba(255,255,255,0.95)', color: '#000', padding: '15px', borderRadius: '20px', boxShadow: '0 10px 40px rgba(0,0,0,0.8)', zIndex: 1000 }}>
          
          <div style={{ maxHeight: '150px', overflowY: 'auto', marginBottom: '10px' }}>
            {cart.map((item: any) => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '5px 0', borderBottom: '1px solid #eee' }}>
                <span style={{ fontWeight: 'bold', flex: 1 }}>{item.name}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <button onClick={() => decreaseQuantity(item.id)} style={{ width: '25px', height: '25px', borderRadius: '50%', border: '1px solid #ccc', cursor: 'pointer' }}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => addToCart(item)} style={{ width: '25px', height: '25px', borderRadius: '50%', border: '1px solid #ccc', cursor: 'pointer' }}>+</button>
                  <button onClick={() => removeItem(item.id)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'red', fontWeight: 'bold' }}>✕</button>
                </div>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>الإجمالي: {totalPrice} ﷼</span>
            <button onClick={() => window.open(`https://wa.me/${storeConfig.whatsapp}?text=طلب جديد:%0a${cart.map((i:any)=> `- ${i.name} (عدد: ${i.quantity})`).join('%0a')}%0aالإجمالي: ${totalPrice} ريال`, '_blank')} style={{ background: '#25D366', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '30px', fontWeight: 'bold', cursor: 'pointer' }}>
              إتمام الطلب 
            </button>
          </div>
        </div>
      )}
    </div>
  );
}