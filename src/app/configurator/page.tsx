import React from 'react';
import Navbar from '@/components/layout/Navbar';
import styles from './page.module.css';

export default function ConfiguratorPage() {
  return (
    <main className={styles.main}>
      <Navbar activePath="/configurator" />

      <div className={styles.configLayout}>
        {/* Sidebar */}
        <aside className={styles.sidebar}>
          <div className={styles.sidebarHeader}>
            <span className={styles.sidebarLabel}>HIGH-PERFORMANCE</span>
            <h1 className={styles.sidebarTitle}>M4<br />Competition</h1>
            <p className={styles.sidebarSubtitle}>Convertible with M xDrive</p>
          </div>

          <div className={styles.optionsSection}>
            <div className={styles.sectionHeader}>
              <h3 className={styles.sectionTitle}>EXTERIOR COLOR</h3>
              <span className={styles.selectionLabel}>Portimao Blue Metallic</span>
            </div>
            <div className={styles.colorGrid}>
              <div className={`${styles.colorBox} ${styles.active}`} style={{backgroundColor: '#1E5BB5'}}></div>
              <div className={styles.colorBox} style={{backgroundColor: '#8B8C88'}}></div>
              <div className={styles.colorBox} style={{backgroundColor: '#103E26'}}></div>
              <div className={styles.colorBox} style={{backgroundColor: '#0F0F0F'}}></div>
            </div>
          </div>

          <div className={styles.optionsSection}>
            <div className={styles.sectionHeader}>
              <h3 className={styles.sectionTitle}>WHEELS</h3>
            </div>
            
            <div className={`${styles.wheelCard} ${styles.active}`}>
              <div className={styles.wheelIcon}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="3"/><line x1="12" y1="2" x2="12" y2="9"/><line x1="12" y1="15" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="9.88" y2="9.88"/><line x1="14.12" y1="14.12" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="9" y2="12"/><line x1="15" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="9.88" y2="14.12"/><line x1="14.12" y1="9.88" x2="19.07" y2="4.93"/></svg>
              </div>
              <div className={styles.wheelInfo}>
                <h4>19"/20" M Forged Wheels</h4>
                <p>DOUBLE-SPOKE STYLE 825 M</p>
              </div>
            </div>

            <div className={styles.wheelCard}>
              <div className={styles.wheelIcon}>
                 <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="2" x2="12" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="4.93" y1="4.93" x2="19.07" y2="19.07"/><line x1="4.93" y1="19.07" x2="19.07" y2="4.93"/></svg>
              </div>
              <div className={styles.wheelInfo}>
                <h4>19"/20" M Forged Wheels</h4>
                <p>STAR-SPOKE STYLE 826 M BLACK</p>
              </div>
            </div>
          </div>

          <div className={styles.optionsSection}>
            <div className={styles.sectionHeader}>
              <h3 className={styles.sectionTitle}>UPHOLSTERY</h3>
            </div>
            <div className={styles.upholsteryGrid}>
              <div className={styles.upholsteryItem}>
                <div className={styles.upholsteryBox} style={{backgroundColor: '#1c1c1c'}}></div>
                <span className={styles.upholsteryLabel}>Black<br/>Merino</span>
              </div>
              <div className={styles.upholsteryItem}>
                <div className={styles.upholsteryBox} style={{backgroundColor: '#A05C2E'}}></div>
                <span className={styles.upholsteryLabel}>Kyalami<br/>Orange</span>
              </div>
              <div className={styles.upholsteryItem}>
                <div className={styles.upholsteryBox} style={{backgroundColor: '#D1BCA1'}}></div>
                <span className={styles.upholsteryLabel}>Silverstone</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Preview Area */}
        <section className={styles.previewArea}>
          <div className={styles.carImageContainer}>
            <img src="https://images.unsplash.com/photo-1616422285623-13ff0162193c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80" alt="BMW M4 Configured" />
          </div>

          <div className={styles.statsOverlay}>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>ENGINE OUTPUT</div>
              <div className={styles.statValue}>503 HP</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statLabel}>0-60 MPH</div>
              <div className={styles.statValue}>3.6s</div>
            </div>
          </div>

          <div className={styles.viewToggles}>
            <button className={`${styles.viewToggle} ${styles.active}`}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
              EXTERIOR
            </button>
            <button className={styles.viewToggle}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
              INTERIOR
            </button>
          </div>

          {/* Sticky Footer */}
          <div className={styles.footerBar}>
            <div className={styles.priceInfo}>
              <div className={styles.priceBlock}>
                <span className={styles.priceLabel}>ESTIMATED NET PRICE</span>
                <div className={styles.priceValue}>$93,300 <span>MSRP</span></div>
              </div>
              <div className={styles.priceBlock}>
                <span className={styles.priceLabel}>LEASE FROM</span>
                <div className={styles.secondaryPrice}>$1,249 / mo</div>
              </div>
              <div className={styles.priceBlock}>
                <span className={styles.priceLabel}>APR AS LOW AS</span>
                <div className={styles.secondaryPrice}>4.99%</div>
              </div>
            </div>

            <div className={styles.footerActions}>
              <button className={styles.saveBtn}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M19 21H5a2 2 0 01-2-2V5a2 2 0 012-2h11l5 5v11a2 2 0 01-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
                SAVE BUILD
              </button>
              <button className={styles.orderBtn}>ORDER NOW</button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
