"use client";

import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.topSection}>
          <div className={styles.brand}>
            <div className={styles.logoContainer}>
              <span className={styles.logoMain}>DakaDaka</span>
              <span className={styles.logoSub}>დაკა დაკა</span>
            </div>
            <p className={styles.desc}>
              A contemporary Georgian dining experience in London. High-end culinary tradition meets modern hospitality.
            </p>
          </div>
          
          <div className={styles.linksColumn}>
            <h3>Explore</h3>
            <Link href="/">Home</Link>
            <Link href="/about">About Us</Link>
            <Link href="/menu">Our Menu</Link>
            <Link href="/blog">Blog</Link>
          </div>
          
          <div className={styles.linksColumn}>
            <h3>Legal</h3>
            <Link href="/terms-conditions">Terms & Conditions</Link>
            <Link href="/privacy-policy">Privacy Policy</Link>
          </div>
          
          <div className={styles.linksColumn}>
            <h3>Visit Us</h3>
            <p>10 Heddon St<br/>London W1B 4BX<br/>United Kingdom</p>
            <p style={{ marginTop: '16px' }}><strong>Phone:</strong><br/>+44 20 4630 6435</p>
            <p style={{ marginTop: '16px' }}><strong>Hours:</strong><br/>Tue - Sun: 12:00 PM - Late<br/>Mon: Closed</p>
          </div>
        </div>
        
        <div className={styles.bottomSection}>
          <p>&copy; {new Date().getFullYear()} DakaDaka London. All rights reserved.</p>
          <div className={styles.socials}>
            <a href="https://www.instagram.com/DAKADAKA.LONDON/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a href="#" aria-label="Facebook">
              <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
            <a href="#" aria-label="X">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" style={{ display: 'block' }}>
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
