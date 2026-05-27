"use client";
import React, { useState, useRef } from 'react';
import Image from 'next/image';

export default function LoyaltyCard() {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = ((y - centerY) / centerY) * -5;
    const rotateY = ((x - centerX) / centerX) * 5;
    
    setRotation({ x: rotateX, y: rotateY });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
  };

  return (
    <section id="fidelite" className="container" style={{ margin: '4rem auto', perspective: '1000px', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
      <h2 className="title text-center" style={{ fontSize: '2.5rem', marginBottom: '2rem', color: 'var(--wood-dark)', textShadow: '2px 2px 4px rgba(255,255,255,0.8)' }}>
        Notre Carte de Fidélité
      </h2>
      
      <div 
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="loyalty-card-container"
        style={{
          width: '100%',
          maxWidth: '800px',
          margin: '0 auto',
          position: 'relative',
          borderRadius: '16px',
          transformStyle: 'preserve-3d',
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          aspectRatio: '3/2',
          overflow: 'visible',
          background: 'transparent'
        }}
      >
        <div className="loyalty-card-glow-bg" style={{ position: 'absolute', inset: '10px', borderRadius: '16px', zIndex: 0, transition: 'box-shadow 0.3s ease' }}></div>
        <Image src="/images/cartefidelité.png" alt="Carte de Fidélité" fill style={{ objectFit: 'contain', mixBlendMode: 'multiply', zIndex: 1 }} />
      </div>
    </section>
  );
}
