import React from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Search, MapPin, Phone, Clock, Briefcase, Video, Wrench } from 'lucide-react';
import styles from './page.module.css';

export default function DealersPage() {
  return (
    <main className={styles.main}>
      <Navbar activePath="/dealers" />

      {/* Hero */}
      <section className={styles.hero}>
        <img 
          src="https://images.unsplash.com/photo-1609521263047-f8f205293f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" 
          alt="Find a BMW Dealer" 
          className={styles.heroBg}
        />
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>Find a BMW Dealer.</h1>
          <p className={styles.heroDesc}>
            Experience precision and luxury at your nearest BMW showroom. Our concierge team is ready to assist you in discovering your next driving pleasure.
          </p>
        </div>
      </section>

      {/* Main Dealer Locator Layout */}
      <section className={styles.dealerLayout}>
        
        {/* Left Sidebar */}
        <aside className={styles.sidebar}>
          <div className={styles.searchSection}>
            <div className={styles.searchInputWrapper}>
              <input type="text" placeholder="Enter City, PIN or Dealer Name" className={styles.searchInput} defaultValue="Mumbai" />
              <Search size={18} className={styles.searchIcon} />
            </div>
            <div className={styles.quickFilters}>
              <button className={styles.filterBtn} style={{background: 'var(--text-main)', color: 'var(--white)'}}>Mumbai</button>
              <button className={styles.filterBtn}>Delhi</button>
              <button className={styles.filterBtn}>Bangalore</button>
            </div>
          </div>

          <div className={styles.dealerList}>
            {/* Dealer 1 */}
            <div className={styles.dealerCard}>
              <div className={styles.dealerHeader}>
                <span className={styles.dealerName}>INFINITY CARS - WORLI</span>
                <span className={styles.dealerDistance}>2.4 km</span>
              </div>
              <div className={styles.dealerAddress}>
                A-1, Ground Floor, Dr Annie Besant Rd, Worli, Mumbai,<br/>Maharashtra 400018
              </div>
              <div className={styles.dealerContact}>
                <span className={styles.contactItem}><Phone size={14} /> +91 22 1234 5678</span>
                <span className={styles.contactItem}><Clock size={14} /> Open until 20:00</span>
              </div>
              <button className={styles.testDriveBtn}>BOOK TEST DRIVE</button>
            </div>

            {/* Dealer 2 */}
            <div className={styles.dealerCard}>
              <div className={styles.dealerHeader}>
                <span className={styles.dealerName}>NAVNIT MOTORS - ANDHERI</span>
                <span className={styles.dealerDistance}>8.1 km</span>
              </div>
              <div className={styles.dealerAddress}>
                Crystal Plaza, New Link Rd, Chakala, Andheri East,<br/>Mumbai, 400099
              </div>
              <div className={styles.dealerContact}>
                <span className={styles.contactItem}><Phone size={14} /> +91 22 8765 4321</span>
                <span className={styles.contactItem}><Clock size={14} /> Open until 19:30</span>
              </div>
              <button className={styles.testDriveBtn}>BOOK TEST DRIVE</button>
            </div>

            {/* Dealer 3 */}
            <div className={styles.dealerCard}>
              <div className={styles.dealerHeader}>
                <span className={styles.dealerName}>BMW GALLOPS MOTORS</span>
                <span className={styles.dealerDistance}>12.5 km</span>
              </div>
              <div className={styles.dealerAddress}>
                SG Highway, Next to Grand Hyatt, Sarkhej,<br/>Ahmedabad, 380054
              </div>
              <button className={styles.testDriveBtn}>BOOK TEST DRIVE</button>
            </div>
          </div>
        </aside>

        {/* Right Map Area (Mock) */}
        <div className={styles.mapArea}>
          <div className={`${styles.mapMarker} ${styles.active}`} style={{top: '30%', left: '40%'}}></div>
          <div className={styles.mapMarker} style={{top: '45%', left: '45%'}}></div>
          <div className={styles.mapMarker} style={{top: '60%', left: '35%'}}></div>

          <div className={styles.mapOverlay}>
            <div className={styles.overlayBlock}>
              <span className={styles.overlayLabel}>ACTIVE SEARCH</span>
              <span className={styles.overlayValue}>Mumbai, Maharashtra</span>
            </div>
            <div className={styles.overlayBlock} style={{borderLeft: '1px solid var(--border-color)', paddingLeft: '24px'}}>
              <span className={styles.overlayLabel}>SHOWROOMS FOUND</span>
              <span className={styles.overlayValue}>14 Results</span>
            </div>
          </div>

          <div className={styles.mapControls}>
            <button className={styles.mapControlBtn}>+</button>
            <button className={styles.mapControlBtn}>-</button>
          </div>
        </div>
      </section>

      {/* Beyond Showroom Section */}
      <section className={styles.beyondSection}>
        <h2 className={styles.beyondTitle}>Beyond the Showroom.</h2>
        
        <div className={styles.beyondGrid}>
          <div className={styles.serviceCard}>
            <Briefcase size={32} className={styles.serviceIcon} />
            <h3>Digital Service</h3>
            <p>Book your maintenance online with our seamless digital workshop scheduler. Guaranteed precision, every time.</p>
          </div>
          
          <div className={styles.serviceCard}>
            <Video size={32} className={styles.serviceIcon} />
            <h3>Virtual Consult</h3>
            <p>Join a 1-on-1 live session with our product experts from the comfort of your home. No drive required.</p>
          </div>
          
          <div className={styles.serviceCard}>
            <Wrench size={32} className={styles.serviceIcon} />
            <h3>Accessories</h3>
            <p>Personalize your BMW with M-Performance parts and lifestyle collections available at all authorized centers.</p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
