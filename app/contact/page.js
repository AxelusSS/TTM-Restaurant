"use client";
import React, { useState } from 'react';
import Header from '../components/Header';
import Banner from '../components/Banner';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "Demande d'information",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const targetEmail = "thiago.diogo046@gmail.com";
    const mailSubject = `Contact TTM: ${formData.subject} - ${formData.name}`;
    
    const body = `Nom: ${formData.name}\nEmail: ${formData.email}\nTéléphone: ${formData.phone}\n\nMessage:\n${formData.message}`;
    
    const mailtoLink = `mailto:${targetEmail}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
  };

  return (
    <>
      <Banner />
      <Header />
      <main className="container" style={{ margin: '4rem auto', maxWidth: '800px', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        <div className="card" style={{ padding: '3rem', textAlign: 'center' }}>
          <h1 className="title" style={{ fontSize: '3rem', marginBottom: '1rem' }}>Contactez-Nous</h1>
          <p style={{ fontSize: '1.2rem', color: '#555' }}>
            Une question ? Une remarque ? Laissez-nous un message et nous vous répondrons dans les plus brefs délais !
          </p>
        </div>

        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
          
          <div className="card" style={{ flex: '1 1 400px', padding: '2rem' }}>
            <h2 style={{ color: 'var(--wood-dark)', marginBottom: '1.5rem', fontSize: '1.8rem' }}>Envoyer un message</h2>
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem' }}>Nom / Prénom *</label>
                <input required type="text" name="name" value={formData.name} onChange={handleChange} style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #ccc' }} />
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem' }}>Email *</label>
                  <input required type="email" name="email" value={formData.email} onChange={handleChange} style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #ccc' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem' }}>Téléphone</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #ccc' }} />
                </div>
              </div>
              <div>
                <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem' }}>Sujet</label>
                <select name="subject" value={formData.subject} onChange={handleChange} style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #ccc' }}>
                  <option value="Demande d'information">Demande d'information</option>
                  <option value="Réservation pour groupe">Réservation pour groupe</option>
                  <option value="Problème avec une commande">Problème avec une commande</option>
                  <option value="Autre">Autre</option>
                </select>
              </div>
              <div>
                <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '0.5rem' }}>Message *</label>
                <textarea required name="message" value={formData.message} onChange={handleChange} rows={5} style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #ccc' }} />
              </div>
              
              <button type="submit" className="btn" style={{ marginTop: '1rem', padding: '1rem', fontSize: '1.2rem' }}>
                Envoyer (par mail)
              </button>
            </form>
          </div>

          <div className="card" style={{ flex: '1 1 250px', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            <div>
              <h3 style={{ color: 'var(--plant-dark)', fontSize: '1.4rem', marginBottom: '0.5rem' }}>📍 Adresse</h3>
              <p style={{ color: '#444' }}>Le restaurant TTM - Toute Ta Mif<br/>(Adresse fictive)</p>
            </div>
            <div>
              <h3 style={{ color: 'var(--plant-dark)', fontSize: '1.4rem', marginBottom: '0.5rem' }}>📞 Téléphone</h3>
              <p style={{ color: '#444', fontSize: '1.2rem', fontWeight: 'bold' }}>06 70 07 86 79</p>
            </div>
            <div>
              <h3 style={{ color: 'var(--plant-dark)', fontSize: '1.4rem', marginBottom: '0.5rem' }}>✉️ Email</h3>
              <p style={{ color: '#444' }}>thiago.diogo046@gmail.com</p>
            </div>
          </div>
          
        </div>
      </main>
    </>
  );
}
