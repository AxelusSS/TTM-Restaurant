"use client";
import React from 'react';
import Image from 'next/image';
import { useCart } from '../context/CartContext';

export default function Header() {
  const { cart } = useCart();
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <header style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '1rem 2rem',
      background: 'rgba(255,255,255,0.9)',
      backdropFilter: 'blur(10px)',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      borderBottom: '2px solid var(--wood-light)',
      position: 'relative',
      zIndex: 90,
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <div style={{ width: '80px', height: '80px', borderRadius: '50%', overflow: 'hidden', border: '3px solid var(--wood-base)' }}>
          <Image src="/images/logo.png" alt="TTM Logo" width={80} height={80} style={{ objectFit: 'contain', background: 'white' }} />
        </div>
        <h1 className="title" style={{ fontSize: '1.8rem', margin: 0 }}>TTM - Toute Ta Mif</h1>
      </div>
      
      <nav>
        <a href="/#menu" style={{ marginRight: '20px', fontWeight: 'bold', color: 'var(--wood-dark)' }}>La Carte</a>
        <a href="/#fidelite" style={{ marginRight: '20px', fontWeight: 'bold', color: 'var(--wood-dark)' }}>Fidélité</a>
        <a href="/contact" style={{ marginRight: '20px', fontWeight: 'bold', color: 'var(--wood-dark)' }}>Contact</a>
        
        <a href="/#panier" className="btn" style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
          <span>🛒 Panier</span>
          {cartItemCount > 0 && (
            <span style={{
              background: 'var(--accent)',
              color: 'var(--wood-dark)',
              borderRadius: '50%',
              padding: '2px 8px',
              fontSize: '0.9rem',
              fontWeight: 'bold',
            }}>
              {cartItemCount}
            </span>
          )}
        </a>
      </nav>
    </header>
  );
}
