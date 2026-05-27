"use client";
import React, { useState } from 'react';
import Image from 'next/image';
import { useCart } from '../context/CartContext';

const burgers = [
  { id: 'b1', name: 'Classique burger', price: 9, desc: 'Sauce, steak, salade, tomate, oignon, cheddar', image: '/images/burger_classique.png' },
  { id: 'b2', name: 'BBQ burger', price: 9.5, desc: 'Sauce, steak+bacon, salade, tomate, oignon, cheddar', image: '/images/burger_classique.png' }, // reusing image
  { id: 'b3', name: 'Chicken burger', price: 9.5, desc: 'Sauce, poulet fris, salade, tomate, oignon, cheddar', image: '/images/burger_poulet.png' },
  { id: 'b4', name: 'Occitanie burger', price: 14, desc: 'Sauce, saucisse de Toulouse, salade, tomate, oignon', image: '/images/burger_classique.png' },
  { id: 'b5', name: 'Nouvelle Aquitaine burger', price: 14, desc: 'Sauce, magret de canard, salade, tomate, oignon', image: '/images/burger_classique.png' },
];

export default function Menu() {
  const { addToCart } = useCart();
  
  const [tacosSize, setTacosSize] = useState('1 viande');
  const [tacosSupplement, setTacosSupplement] = useState(false);
  
  const tacosPrices = { '1 viande': 9, '2 viandes': 10.5, '3 viandes': 12 };

  const handleAddTacos = () => {
    let price = tacosPrices[tacosSize];
    if (tacosSupplement) price += 0.5;
    
    addToCart(
      { id: 't1', name: `Tacos ${tacosSize}`, price: tacosPrices[tacosSize], image: '/images/tacos_viande.png' },
      { supplementPrice: tacosSupplement ? 0.5 : 0, supplement: tacosSupplement ? 'Cheddar' : 'Aucun' }
    );
  };

  const menuOptions = [
    { label: 'Seul', price: 0 },
    { label: '+ Frites ou Boisson (+1.50€)', price: 1.5 },
    { label: '+ Frites + Boisson (+2.50€)', price: 2.5 },
    { label: '+ Frites Bacon/Cheddar (+2.50€)', price: 2.5 },
    { label: '+ Frites Bacon/Cheddar + Boisson (+3€)', price: 3 },
  ];

  const ProductCard = ({ item }) => {
    const [selectedMenu, setSelectedMenu] = useState(0);

    return (
      <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <div style={{ position: 'relative', width: '100%', height: '200px' }}>
          {item.image ? (
            <Image src={item.image} alt={item.name} fill style={{ objectFit: 'cover' }} />
          ) : (
            <div style={{ width: '100%', height: '100%', background: 'var(--wood-light)' }}></div>
          )}
        </div>
        <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.4rem', fontWeight: 'bold', color: 'var(--wood-dark)' }}>{item.name}</h3>
            <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: 'var(--plant-base)' }}>{item.price}€</span>
          </div>
          <p style={{ color: '#555', marginBottom: '1rem', flex: 1 }}>{item.desc}</p>
          
          <select 
            value={selectedMenu} 
            onChange={(e) => setSelectedMenu(Number(e.target.value))}
            style={{ width: '100%', padding: '8px', marginBottom: '1rem', borderRadius: '4px', border: '1px solid #ccc' }}
          >
            {menuOptions.map((opt, i) => (
              <option key={i} value={i}>{opt.label}</option>
            ))}
          </select>
          
          <button 
            className="btn" 
            style={{ width: '100%' }}
            onClick={() => addToCart(item, { 
              supplementPrice: menuOptions[selectedMenu].price, 
              menu: menuOptions[selectedMenu].label 
            })}
          >
            Ajouter au panier
          </button>
        </div>
      </div>
    );
  };

  return (
    <section id="menu" className="container" style={{ margin: '4rem auto' }}>
      <h2 className="title text-center" style={{ fontSize: '2.5rem', marginBottom: '3rem' }}>Notre Menu</h2>
      
      <h3 style={{ fontSize: '2rem', color: 'var(--wood-base)', borderBottom: '2px solid var(--wood-light)', marginBottom: '2rem', paddingBottom: '0.5rem' }}>Les Burgers</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>
        {burgers.map(b => <ProductCard key={b.id} item={b} />)}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
        {/* Tacos Section */}
        <div>
          <h3 style={{ fontSize: '2rem', color: 'var(--wood-base)', borderBottom: '2px solid var(--wood-light)', marginBottom: '2rem', paddingBottom: '0.5rem' }}>Les Tacos</h3>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
            <div style={{ position: 'relative', width: '100%', height: '200px' }}>
              <Image src="/images/tacos_viande.png" alt="Tacos" fill style={{ objectFit: 'cover' }} />
            </div>
            <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
              <h3 style={{ fontSize: '1.4rem', fontWeight: 'bold', color: 'var(--wood-dark)', marginBottom: '1rem' }}>Tacos Sur Mesure</h3>
              <p style={{ color: '#555', marginBottom: '1rem' }}>Frites, sauces, cheddar inclus.</p>
              
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Taille :</label>
                <select 
                  value={tacosSize} 
                  onChange={(e) => setTacosSize(e.target.value)}
                  style={{ width: '100%', padding: '8px', borderRadius: '4px', border: '1px solid #ccc' }}
                >
                  <option value="1 viande">1 Viande (9€)</option>
                  <option value="2 viandes">2 Viandes (10.50€)</option>
                  <option value="3 viandes">3 Viandes (12€)</option>
                </select>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer' }}>
                  <input type="checkbox" checked={tacosSupplement} onChange={(e) => setTacosSupplement(e.target.checked)} />
                  Supplément Cheddar (+0.50€)
                </label>
              </div>

              <button className="btn" style={{ width: '100%', marginTop: 'auto' }} onClick={handleAddTacos}>
                Ajouter au panier ({tacosPrices[tacosSize] + (tacosSupplement ? 0.5 : 0)}€)
              </button>
            </div>
          </div>
        </div>

        {/* Kebab Section */}
        <div>
          <h3 style={{ fontSize: '2rem', color: 'var(--wood-base)', borderBottom: '2px solid var(--wood-light)', marginBottom: '2rem', paddingBottom: '0.5rem' }}>Le Kebab</h3>
          <ProductCard item={{ 
            id: 'k1', 
            name: 'Kebab Classique', 
            price: 8, 
            desc: 'Sauce, viande de kebab, salade, tomate, oignon', 
            image: '/images/kebab_assiette.png' 
          }} />
        </div>
      </div>
    </section>
  );
}
