import React from 'react';
import Link from 'next/link';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import styles from './page.module.css';

export default function ModelsPage() {
  return (
    <main className={styles.main}>
      <Navbar activePath="/models" />

      {/* Hero Section */}
      <section className={styles.hero}>
        <img 
          src="https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
          alt="All BMW Models" 
          className={styles.heroBg}
        />
        <div className={styles.heroContent}>
          <div className={styles.heroText}>
            <h1 className={styles.heroTitle}>ALL BMW MODELS.</h1>
            <p className={styles.heroDesc}>
              Discover the pleasure of precision engineering and almost 100 years of innovation. From iconic sports sedans to high-performance legends.
            </p>
            <div className={styles.heroActions}>
              <button className="btn btn-primary">FIND YOUR MATCH</button>
              <button className="btn btn-outline-white">OFFERS</button>
            </div>
          </div>
          
          <div className={styles.heroCard}>
            <h3>BMW 8 Series Coupe</h3>
            <p>M850i xDrive | Carbon Black Metallic</p>
            <span>Starting at $90,800*</span>
            <div className={styles.cardActions}>
              <Link href="/configurator" className="btn btn-primary" style={{textAlign: 'center'}}>Build Your Own</Link>
              <Link href="/dealers" className="btn btn-outline" style={{textAlign: 'center'}}>Find a Dealer</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <div className={styles.tabsContainer}>
        <div className={styles.tabsList}>
          <button className={`${styles.tabBtn} ${styles.active}`}>ALL MODELS</button>
          <button className={styles.tabBtn}>i (ELECTRIC)</button>
          <button className={styles.tabBtn}>X (SAVs)</button>
          <button className={styles.tabBtn}>M (PERFORMANCE)</button>
          <button className={styles.tabBtn}>8 SERIES</button>
          <button className={styles.tabBtn}>7 SERIES</button>
          <button className={styles.tabBtn}>5 SERIES</button>
          <button className={styles.tabBtn}>4 SERIES</button>
          <button className={styles.tabBtn}>3 SERIES</button>
        </div>
      </div>

      {/* Sedans & Coupes Section */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <span className={styles.sectionLabel}>PORTFOLIO</span>
          <h2 className={styles.sectionTitle}>BMW SEDANS & COUPES</h2>
        </div>
        
        <div className={styles.grid3}>
          <div className={styles.carCard}>
            <img src="https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="The 3" className={styles.carImg} />
            <div className={styles.carHeader}>
              <span className={styles.carName}>THE 3</span>
              <span className={styles.carPrice}>$44,500</span>
            </div>
            <span className={styles.carStarting}>STARTING PRICE</span>
            <div className={styles.carButtons}>
              <Link href="/configurator" className="btn btn-primary" style={{textAlign: 'center'}}>CONFIGURE</Link>
              <button className="btn btn-outline">LEARN MORE</button>
            </div>
          </div>
          
          <div className={styles.carCard}>
            <img src="https://images.unsplash.com/photo-1603386329225-868f9b1ee6c9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="The 5" className={styles.carImg} />
            <div className={styles.carHeader}>
              <span className={styles.carName}>THE 5</span>
              <span className={styles.carPrice}>$57,900</span>
            </div>
            <span className={styles.carStarting}>STARTING PRICE</span>
            <div className={styles.carButtons}>
              <Link href="/configurator" className="btn btn-primary" style={{textAlign: 'center'}}>CONFIGURE</Link>
              <button className="btn btn-outline">LEARN MORE</button>
            </div>
          </div>
          
          <div className={styles.carCard}>
            <img src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="The 7" className={styles.carImg} />
            <div className={styles.carHeader}>
              <span className={styles.carName}>THE 7</span>
              <span className={styles.carPrice}>$96,400</span>
            </div>
            <span className={styles.carStarting}>STARTING PRICE</span>
            <div className={styles.carButtons}>
              <Link href="/configurator" className="btn btn-primary" style={{textAlign: 'center'}}>CONFIGURE</Link>
              <button className="btn btn-outline">LEARN MORE</button>
            </div>
          </div>
        </div>
      </section>

      {/* X Series Banner */}
      <div className={styles.banner}>
        <img src="https://images.unsplash.com/photo-1616422285623-13ff0162193c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" alt="X Series" className={styles.bannerBg} />
        <div className={styles.bannerContent}>
          <span className={styles.sectionLabel} style={{color: '#fff'}}>THE COMMAND CENTER</span>
          <h2>X SERIES SAVs.</h2>
          <p>Unprecedented capability, Sophisticated versatility meets anything performance in our luxury Sports Activity Vehicles.</p>
        </div>
      </div>

      {/* X Series Grid */}
      <section className={styles.section}>
        <div className={styles.grid4}>
          {[
            {name: 'X1', price: '$40,500', img: 'https://images.unsplash.com/photo-1609521263047-f8f205293f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'},
            {name: 'X3', price: '$46,900', img: 'https://images.unsplash.com/photo-1616422285623-13ff0162193c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'},
            {name: 'X5', price: '$65,200', img: 'https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'},
            {name: 'X7', price: '$81,900', img: 'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80'}
          ].map((car) => (
            <div className={styles.carCard} key={car.name}>
              <img src={car.img} alt={car.name} className={styles.carImg} />
              <div className={styles.carHeader} style={{marginBottom: 0}}>
                <span className={styles.carName}>{car.name}</span>
              </div>
              <span className={styles.carStarting} style={{marginBottom: '1rem', marginTop: '4px'}}>{car.price} starting</span>
              <div className={styles.carButtons}>
                <Link href="/configurator" className="btn btn-primary" style={{textAlign: 'center', flex: 1}}>CONFIGURE</Link>
                <button className="btn btn-outline" style={{flex: 1}}>DETAILS</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* M Series Section */}
      <section className={styles.mSeriesBanner}>
        <img src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" alt="M Series" className={styles.mBg} />
        <div className={styles.mContent}>
          <div className={styles.mHeroText}>
            <span className={styles.sectionLabel} style={{color: '#fff', marginBottom: '16px', display: 'block'}}>BORN ON THE NÜRBURGRING</span>
            <h2>M. THE MOST<br/>POWERFUL LETTER IN<br/>THE WORLD.</h2>
            <div className={styles.mStats}>
              <div className={styles.mStat}>
                <div className={styles.mStatValue}>627</div>
                <div className={styles.mStatLabel}>HORSEPOWER</div>
              </div>
              <div className={styles.mStat}>
                <div className={styles.mStatValue}>3.0s</div>
                <div className={styles.mStatLabel}>0-60 MPH</div>
              </div>
            </div>
          </div>
          
          <div className={styles.mDetail}>
            <div>
              <h3 style={{fontSize: '2rem', fontStyle: 'italic', marginBottom: '16px'}}>BMW M4<br/>COMPETITION</h3>
              <p style={{color: '#a0a0a0', marginBottom: '24px', lineHeight: 1.6}}>
                The pinnacle of engineering, optimized for track dominance while maintaining daily luxury. Featuring the S58 engine and M xDrive precision.
              </p>
              <Link href="/configurator" className="btn btn-outline-white">BUILD YOURS</Link>
            </div>
            <img src="https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="M4" style={{width: '100%', borderRadius: '4px'}} />
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
