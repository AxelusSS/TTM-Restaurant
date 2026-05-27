import Banner from './components/Banner';
import Header from './components/Header';
import Menu from './components/Menu';
import LoyaltyCard from './components/LoyaltyCard';
import Cart from './components/Cart';

export default function Home() {
  return (
    <>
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
        
        <LoyaltyCard />

        <Cart />
      </main>

      <footer style={{ background: 'var(--wood-dark)', color: 'var(--text-light)', textAlign: 'center', padding: '2rem' }}>
        <p>© 2027 TTM - Toute Ta Mif. Tous droits réservés.</p>
        <p>Commandes à distance : 06 70 07 86 79</p>
      </footer>
    </>
  );
}
