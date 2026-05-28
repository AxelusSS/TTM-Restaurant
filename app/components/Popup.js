"use client";
import React, { useState, useEffect } from 'react';

export default function Popup() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    // Show popup shortly after loading
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.8)',
      zIndex: 9999,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '1rem',
      backdropFilter: 'blur(5px)'
    }}>
      <div style={{
        position: 'relative',
        display: 'inline-block',
        backgroundColor: 'transparent',
        borderRadius: '16px',
        boxShadow: '0 25px 50px rgba(0,0,0,0.5)',
        animation: 'fadeInUp 0.5s ease-out'
      }}>
        <button 
          onClick={() => setIsOpen(false)}
          style={{
            position: 'absolute',
            top: '-15px',
            right: '-15px',
            width: '40px',
            height: '40px',
            borderRadius: '50%',
            backgroundColor: 'var(--wood-dark)',
            color: 'white',
            border: '2px solid white',
            fontSize: '1.5rem',
            fontWeight: 'bold',
            cursor: 'pointer',
            zIndex: 10,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
          }}
        >
          ×
        </button>
        <img 
          src="/images/ouverture.webp" 
          alt="Grande Ouverture" 
          style={{ 
            display: 'block',
            maxWidth: '95vw', 
            maxHeight: '90vh', 
            width: 'auto',
            height: 'auto',
            borderRadius: '16px' 
          }} 
        />
      </div>
      <style jsx>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
      `}</style>
    </div>
  );
}
