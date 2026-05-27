"use client";
import React from 'react';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, removeFromCart, getCartTotal } = useCart();

  const handleOrder = () => {
    const targetEmail = "thiago.diogo046@gmail.com";
    const subject = "Nouvelle commande - TTM Restaurant";
    
    let body = "Bonjour,\n\nVoici ma commande :\n\n";
    cart.forEach((item, index) => {
      body += `${item.quantity}x ${item.name}`;
      if (item.options && Object.keys(item.options).length > 0) {
        body += ` (`;
        const opts = [];
        if (item.options.viandes) opts.push(`Viandes: ${item.options.viandes}`);
        if (item.options.sauces) opts.push(`Sauces: ${item.options.sauces}`);
        if (item.options.menu) opts.push(`Menu: ${item.options.menu}`);
        if (item.options.supplement) opts.push(`Suppléments: ${item.options.supplement}`);
        body += opts.join(', ') + `)`;
      }
      
      let price = item.price;
      if (item.options?.supplementPrice) {
        price += item.options.supplementPrice;
      }
      
      body += ` - ${(price * item.quantity).toFixed(2)}€\n`;
    });
    
    body += `\nTotal: ${getCartTotal().toFixed(2)}€\n\n`;
    body += "Merci !\n";
    
    const mailtoLink = `mailto:${targetEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
  };

  if (cart.length === 0) return null;

  return (
    <section id="panier" className="container" style={{ margin: '4rem auto', padding: '2rem', background: 'rgba(255,255,255,0.95)', borderRadius: '16px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)' }}>
      <h2 className="title" style={{ fontSize: '2rem', marginBottom: '1.5rem', borderBottom: '2px solid var(--wood-light)', paddingBottom: '0.5rem' }}>Votre Panier</h2>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
        {cart.map((item) => {
          let itemPrice = item.price;
          if (item.options?.supplementPrice) {
            itemPrice += item.options.supplementPrice;
          }
          
          return (
            <div key={item.cartItemId} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', border: '1px solid #ddd', borderRadius: '8px', background: '#fff' }}>
              <div>
                <strong style={{ fontSize: '1.1rem' }}>{item.quantity}x {item.name}</strong>
                {item.options && Object.keys(item.options).filter(k => k !== 'supplementPrice').length > 0 && (
                  <div style={{ fontSize: '0.9rem', color: '#666', marginTop: '4px' }}>
                    {item.options.viandes && <span>Viandes: {item.options.viandes} | </span>}
                    {item.options.sauces && <span>Sauces: {item.options.sauces} | </span>}
                    {item.options.menu && <span>Menu: {item.options.menu} | </span>}
                    {item.options.supplement && <span>Supp: {item.options.supplement}</span>}
                  </div>
                )}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <strong style={{ fontSize: '1.2rem', color: 'var(--wood-base)' }}>{(itemPrice * item.quantity).toFixed(2)}€</strong>
                <button 
                  onClick={() => removeFromCart(item.cartItemId)}
                  style={{ background: '#ff4d4f', color: 'white', border: 'none', borderRadius: '4px', width: '30px', height: '30px', cursor: 'pointer', fontWeight: 'bold' }}
                >
                  X
                </button>
              </div>
            </div>
          )
        })}
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '2px solid var(--wood-light)', paddingTop: '1.5rem' }}>
        <h3 style={{ fontSize: '1.8rem', color: 'var(--wood-dark)' }}>Total: <span style={{ color: 'var(--plant-base)' }}>{getCartTotal().toFixed(2)}€</span></h3>
        <button className="btn" onClick={handleOrder} style={{ fontSize: '1.2rem', padding: '1rem 2rem' }}>
          🛒 Commander (par email)
        </button>
      </div>
    </section>
  );
}
