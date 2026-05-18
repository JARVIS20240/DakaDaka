"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import styles from "./Header.module.css";
import { usePathname } from "next/navigation";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      {mobileMenuOpen && (
        <div 
          className={styles.backdrop} 
          onClick={() => setMobileMenuOpen(false)} 
        />
      )}
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <div className={styles.container}>
        <div className={styles.logoWrapper}>
          <Link href="/" className={styles.logoContainer}>
            <span className={styles.logoMain}>DakaDaka</span>
            <span className={styles.logoSub}>დაკა დაკა</span>
          </Link>
        </div>

        <nav className={`${styles.nav} ${mobileMenuOpen ? styles.mobileOpen : ""}`}>
          <Link href="/" className={pathname === "/" ? styles.active : ""}>Home</Link>
          <Link href="/menu" className={pathname === "/menu" ? styles.active : ""}>Menu</Link>
          <Link href="/about" className={pathname === "/about" ? styles.active : ""}>About</Link>
          <Link href="/blog" className={pathname === "/blog" ? styles.active : ""}>Blog</Link>
        </nav>

        <div className={styles.actionWrapper}>
          <a href="https://www.opentable.co.uk/" target="_blank" rel="noopener noreferrer" className={styles.reservationBtn}>
            Book a Table
            <span className={styles.iconCircle}><ArrowUpRight size={16} /></span>
          </a>
        </div>

        <button
          className={styles.mobileToggle}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
    </>
  );
}
