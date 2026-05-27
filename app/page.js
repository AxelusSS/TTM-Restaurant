import Banner from './components/Banner';
import Header from './components/Header';
import Menu from './components/Menu';
import LoyaltyCard from './components/LoyaltyCard';
import Cart from './components/Cart';
import Popup from './components/Popup';
import Image from 'next/image';

export default function Home() {
  return (
    <div className="page">
      <Popup />
      <Banner />
      <Header />
      
      <main>
        <div style={{ textAlign: 'center', padding: '6rem 2rem', background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(5px)' }}>
          <h2 style={{ fontSize: '3.5rem', color: 'var(--wood-dark)', textShadow: '2px 2px 4px rgba(255,255,255,0.8)' }}>
            Bienvenue chez <span style={{ color: 'var(--plant-dark)' }}>TTM</span>
          </h2>
          <p style={{ fontSize: '1.5rem', color: '#444', marginTop: '1rem', maxWidth: '600px', margin: '1rem auto' }}>
            Le goût qui rassemble ! Retrouvez nos burgers gourmands, tacos savoureux et bien plus.
          </p>
        </div>

        <Menu />
        
        <div style={{ marginTop: '8rem' }}>
          <LoyaltyCard />
        </div>

        <section id="horaires" className="container" style={{ margin: '4rem auto', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
          <h2 className="title text-center" style={{ fontSize: '2.5rem', marginBottom: '2rem', color: 'var(--wood-dark)', textShadow: '2px 2px 4px rgba(255,255,255,0.8)' }}>
            Nos Horaires
          </h2>
          <div style={{ position: 'relative', width: '100%', maxWidth: '600px', aspectRatio: '4/5', background: 'transparent' }}>
            <Image src="/images/affiche.png" alt="Horaires d'ouverture" fill style={{ objectFit: 'contain', mixBlendMode: 'multiply' }} />
          </div>
        </section>

        <Cart />
      </main>

      <footer style={{ background: 'var(--wood-dark)', color: 'var(--text-light)', textAlign: 'center', padding: '2rem' }}>
        <p>© 2027 TTM - Toute Ta Mif. Tous droits réservés.</p>
        <p>Commandes à distance : 06 70 07 86 79</p>
      </footer>
    </div>
  );
}
