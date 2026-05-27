"use client";
import React from 'react';

export default function Banner() {
  return (
    <div style={{
      background: 'var(--wood-dark)',
      color: 'var(--accent)',
      textAlign: 'center',
      padding: '10px',
      fontWeight: 'bold',
      letterSpacing: '2px',
      textTransform: 'uppercase',
      borderBottom: '2px solid var(--accent)',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      boxShadow: '0 4px 6px rgba(0,0,0,0.3)',
      textShadow: '1px 1px 2px black'
    }}>
      🎉 La Grande Ouverture Officielle : 12 Mai 2027 🎉
    </div>
  );
}
