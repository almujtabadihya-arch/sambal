import React, { useState, useEffect, useContext } from 'react';
import { ShoppingCart, Info, X, Star, ShieldCheck, Flame, CheckCircle, Zap, Heart, ArrowRight, Utensils } from 'lucide-react';
import { AppContext } from '../App';
import cumiUmamiImg from '../assets/cumi_umami.png';
import tongkolNgokolImg from '../assets/tongkol_ngokol.png';
import ayamSuwirImg from '../assets/ayam_suwir.png';

const productsData = [
  {
    id: 1,
    name: 'Sambal Ayam Suwir',
    theme: 'theme-ayam',
    price: 25000,
    volume: '150ml',
    image: ayamSuwirImg,
    pairing: 'Nasi Liwet & Tahu Tempe',
    description: 'Suwiran ayam melimpah dengan bumbu meresap sampai ke serat terdalam.',
    ingredients: 'Cabai Merah, Ayam Suwir, Bawang Merah, Bawang Putih, Gula Merah, Garam',
    storage: 'Tahan 1 bulan suhu ruang (segel). 1 minggu di kulkas (buka).'
  },
  {
    id: 2,
    name: 'Sambal Tongkol Ngokol',
    theme: 'theme-tongkol',
    price: 25000,
    volume: '150ml',
    image: tongkolNgokolImg,
    pairing: 'Nasi Hangat & Telur Dadar',
    description: 'Ikan tongkol segar yang "ngokol" alias berlimpah di setiap suapan.',
    ingredients: 'Ikan Tongkol Segar, Cabai Merah, Bawang, Minyak Kelapa, Bumbu Rahasia',
    storage: 'Tahan 1 bulan suhu ruang (segel). 5 hari di kulkas (buka).'
  },
  {
    id: 3,
    name: 'Sambal Cumi Umami',
    theme: 'theme-cumi',
    price: 25000,
    volume: '150ml',
    image: cumiUmamiImg,
    pairing: 'Nasi Kuning & Kerupuk Kaleng',
    description: 'Sensasi umami cumi yang kenyal dipadu pedas nampol yang bikin merem melek.',
    ingredients: 'Cumi Asin Pilihan, Cabai Rawit, Bawang Merah, Bawang Putih, Daun Jeruk',
    storage: 'Wajib masuk kulkas setelah dibuka. Habiskan dalam 7 hari.'
  }
];

export default function Home() {
  const { addToCart } = useContext(AppContext);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activePairing, setActivePairing] = useState(productsData[0]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add('active');
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.section-reveal').forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const changeTheme = (themeClass) => {
    document.body.className = themeClass || '';
  };

  return (
    <div className="container">
      <div className="parallax-bg">
        <div className="floating-chili" style={{ top: '10%', left: '5%' }}><Flame size={40} color="red" /></div>
        <div className="floating-chili" style={{ top: '40%', right: '10%' }}><Flame size={30} color="orange" /></div>
        <div className="floating-chili" style={{ bottom: '20%', left: '15%' }}><Flame size={50} color="red" /></div>
      </div>

      <section className="hero-section section-reveal active">
        <div className="hero-content">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
            <span style={{ width: '50px', height: '2px', background: 'var(--primary)' }}></span>
            <span style={{ fontWeight: '800', letterSpacing: '4px', fontSize: '0.8rem' }}>CRAFTED FOR ROYALTY</span>
          </div>
          <h1 className="hero-title">Bukan<br/>Sekadar<br/><span style={{ color: 'var(--primary)' }}>Sambal.</span></h1>
          <p className="hero-subtitle" style={{ maxWidth: '500px' }}>
            Mahakarya bumbu Nusantara yang diracik khusus untuk kamu yang mendambakan kemewahan rasa dalam setiap suapan.
          </p>
          <button className="btn-magnetic" onClick={() => document.getElementById('collection').scrollIntoView({ behavior: 'smooth' })}>
            EXPLORE COLLECTION <ArrowRight size={20} />
          </button>
        </div>
        <div style={{ flex: 1, position: 'relative' }}>
          <img src="https://images.unsplash.com/photo-1564149504294-81c62f7cbd04?q=80&w=1000&auto=format&fit=crop" 
               alt="Premium" 
               style={{ width: '100%', borderRadius: '60px', transform: 'rotate(3deg)', boxShadow: '0 50px 100px rgba(0,0,0,0.2)' }} />
        </div>
      </section>

      <section id="collection" style={{ padding: '8rem 0' }}>
        <div style={{ textAlign: 'center', marginBottom: '6rem' }} className="section-reveal">
          <h2 style={{ fontSize: '4rem', fontWeight: '900' }}>The Royal Collection</h2>
          <p style={{ color: 'var(--text-light)' }}>Hover untuk merasakan sensasi setiap varian.</p>
        </div>
        
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(380px, 1fr))', gap: '4rem' }}>
          {productsData.map(product => (
            <div key={product.id} 
                 className="product-card-premium section-reveal"
                 onMouseEnter={() => { changeTheme(product.theme); setActivePairing(product); }}
                 onMouseLeave={() => changeTheme('')}>
              <div style={{ position: 'relative', marginBottom: '2rem' }}>
                <img src={product.image} alt={product.name} style={{ width: '100%', borderRadius: '30px' }} />
                <div style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'white', padding: '0.5rem 1rem', borderRadius: '15px', fontWeight: '800', fontSize: '0.8rem' }}>
                  {product.volume}
                </div>
              </div>
              <h3 style={{ fontSize: '2rem', marginBottom: '1rem', fontWeight: '800' }}>{product.name}</h3>
              <p style={{ color: '#666', marginBottom: '2rem', minHeight: '60px' }}>{product.description}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontSize: '2rem', fontWeight: '900' }}>Rp {product.price.toLocaleString('id-ID')}</div>
                <button className="btn-magnetic" style={{ padding: '1rem' }} onClick={() => addToCart(product)}>
                  <ShoppingCart size={24} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-reveal" style={{ padding: '8rem 0' }}>
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '3rem', fontWeight: '900' }}>Perfect Pairing</h2>
          <p>Ide makan gila bareng Sambal Perisa.</p>
        </div>
        <div className="food-pairing-card">
          <div style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: 'var(--primary)', fontWeight: '800', marginBottom: '1.5rem' }}>
              <Utensils /> REKOMENDASI KOKI
            </div>
            <h3 style={{ fontSize: '3rem', marginBottom: '2rem' }}>Makan {activePairing.name} paling pecah pake <span style={{ color: 'var(--primary)' }}>{activePairing.pairing}</span>.</h3>
            <p style={{ fontSize: '1.2rem', color: '#555' }}>
              Perpaduan rasa gurih dan pedas yang meledak di mulut. Cocok buat kamu yang lagi butuh mood-booster siang ini!
            </p>
          </div>
          <div>
            <img src={activePairing.image} alt="Pairing" style={{ width: '100%', borderRadius: '30px', boxShadow: '20px 20px 0 var(--accent)' }} />
          </div>
        </div>
      </section>

      <section className="section-reveal" style={{ background: 'var(--text)', color: 'white', padding: '8rem 4rem', borderRadius: '60px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '4rem', marginBottom: '2rem' }}>Ready to Burn?</h2>
        <p style={{ fontSize: '1.5rem', opacity: 0.7, marginBottom: '4rem' }}>Jadilah bagian dari revolusi pedas Indonesia.</p>
        <div style={{ display: 'flex', gap: '1rem', maxWidth: '600px', margin: '0 auto' }}>
          <input type="email" placeholder="Email sultan..." style={{ flex: 1, padding: '1.5rem 2.5rem', borderRadius: '99px', border: 'none', fontSize: '1.1rem' }} />
          <button className="btn-magnetic" style={{ background: 'var(--primary)' }}>JOIN CLUB</button>
        </div>
      </section>

      {selectedProduct && (
        <div className="modal-overlay" onClick={() => setSelectedProduct(null)} style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.9)', zIndex: 5000, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="modal-content" onClick={e => e.stopPropagation()} style={{ background: 'white', borderRadius: '50px', maxWidth: '1000px', width: '90%', display: 'grid', gridTemplateColumns: '1fr 1.2fr', overflow: 'hidden' }}>
             <img src={selectedProduct.image} alt={selectedProduct.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
             <div style={{ padding: '5rem' }}>
                <h2 style={{ fontSize: '3.5rem', lineHeight: '1', marginBottom: '2rem' }}>{selectedProduct.name}</h2>
                <p style={{ fontSize: '1.2rem', color: '#666', marginBottom: '3rem' }}>{selectedProduct.description}</p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '4rem' }}>
                  <div>
                    <div style={{ fontWeight: '800', color: 'var(--primary)' }}>KOMPOSISI</div>
                    <div style={{ fontSize: '0.9rem' }}>{selectedProduct.ingredients}</div>
                  </div>
                  <div>
                    <div style={{ fontWeight: '800', color: 'var(--primary)' }}>PENYIMPANAN</div>
                    <div style={{ fontSize: '0.9rem' }}>{selectedProduct.storage}</div>
                  </div>
                </div>
                <button className="btn-magnetic" style={{ width: '100%', justifyContent: 'center', fontSize: '1.2rem' }} onClick={() => { addToCart(selectedProduct); setSelectedProduct(null); }}>
                   BELI SEKARANG - Rp {selectedProduct.price.toLocaleString('id-ID')}
                </button>
             </div>
          </div>
        </div>
      )}
    </div>
  );
}
