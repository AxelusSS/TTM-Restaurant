"use client";
import React, { useState, useRef } from 'react';

export default function LoyaltyCard() {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    
    const x = e.clientX - rect.left; // x position within the element.
    const y = e.clientY - rect.top;  // y position within the element.
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -10; // Max rotation 10deg
    const rotateY = ((x - centerX) / centerX) * 10;
    
    setRotation({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
  };

  return (
    <section id="fidelite" className="container" style={{ margin: '4rem auto', perspective: '1000px' }}>
      <h2 className="title text-center" style={{ fontSize: '2.5rem', marginBottom: '2rem', color: 'var(--wood-dark)', textShadow: '2px 2px 4px rgba(255,255,255,0.8)' }}>
        Notre Carte de Fidélité
      </h2>
      
      <div 
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          width: '100%',
          maxWidth: '700px',
          margin: '0 auto',
          background: 'var(--wood-base)',
          borderRadius: '16px',
          padding: '2rem',
          boxShadow: '0 20px 40px rgba(0,0,0,0.3), inset 0 0 0 8px rgba(255,255,255,0.1)',
          transformStyle: 'preserve-3d',
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          transition: 'transform 0.1s ease-out, box-shadow 0.3s ease',
          color: 'var(--text-light)',
          position: 'relative',
          overflow: 'hidden'
        }}
      >
        {/* Subtle wood texture overlay */}
        <div style={{
          position: 'absolute',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: 'url(/images/wood_plants_bg.png)',
          opacity: 0.2,
          mixBlendMode: 'multiply',
          pointerEvents: 'none',
          transform: 'translateZ(-1px)'
        }}></div>

        <div style={{ transform: 'translateZ(30px)', textAlign: 'center' }}>
          <h3 style={{ fontSize: '2.5rem', marginBottom: '0.5rem', fontWeight: 900, letterSpacing: '2px' }}>TTM</h3>
          <h4 style={{ fontSize: '1.2rem', textTransform: 'uppercase', marginBottom: '1.5rem', background: 'var(--text-light)', color: 'var(--wood-dark)', display: 'inline-block', padding: '0.2rem 1rem', borderRadius: '4px' }}>
            Carte de Fidélité
          </h4>
          <p style={{ marginBottom: '2rem', fontSize: '1.1rem' }}>À chaque achat d'un menu, obtenez un tampon !</p>
        </div>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(5, 1fr)', 
          gap: '1rem', 
          transform: 'translateZ(50px)',
          maxWidth: '500px',
          margin: '0 auto',
          marginBottom: '2rem'
        }}>
          {[1,2,3,4,5,6,7,8,9].map(num => (
            <div key={num} style={{
              aspectRatio: '1',
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.9)',
              color: 'var(--wood-dark)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.5rem',
              fontWeight: 'bold',
              boxShadow: 'inset 0 4px 8px rgba(0,0,0,0.2)'
            }}>
              {num}
            </div>
          ))}
          <div style={{
            aspectRatio: '1',
            borderRadius: '50%',
            background: 'var(--accent)',
            color: 'var(--wood-dark)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.8rem',
            boxShadow: '0 4px 12px rgba(0,0,0,0.3)'
          }}>
            🎁
          </div>
        </div>

        <div style={{ transform: 'translateZ(40px)', textAlign: 'center', background: 'rgba(255,255,255,0.9)', color: 'var(--wood-dark)', padding: '1rem', borderRadius: '8px', maxWidth: '300px', margin: '0 auto' }}>
          <strong style={{ fontSize: '1.2rem' }}>10 TAMPONS = 1 MENU OFFERT</strong>
          <p style={{ fontStyle: 'italic', marginTop: '0.5rem' }}>Merci pour votre fidélité !</p>
        </div>
      </div>
    </section>
  );
}
