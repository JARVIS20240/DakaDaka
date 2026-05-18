import Link from "next/link";
import styles from "./PreFooterCTA.module.css";
import { ArrowUpRight } from "lucide-react";

export default function PreFooterCTA() {
  return (
    <section className={styles.preFooter}>
      <div className="container">
        <div className={styles.ctaBox}>
          <div className={styles.content}>
            <h2 className={styles.title}>Reserve Your <span className="gold-text">Experience</span></h2>
            <div className={styles.info}>
              <div className={styles.block}>
                <h4>Opening Hours</h4>
                <p>Mon - Fri: 12:00 PM - 11:00 PM</p>
                <p>Sat - Sun: 11:00 AM - 12:00 AM</p>
              </div>
              <div className={styles.block}>
                <h4>Location</h4>
                <p>123 Culinary Blvd</p>
                <p>London, W1J 7NW</p>
              </div>
            </div>
            <Link href="/reservation" className="btn-primary">
              Make A Reservation <ArrowUpRight size={18} style={{ display: 'inline', marginLeft: '8px' }} />
            </Link>
          </div>
          <div className={styles.imageBox}>
            <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2070&auto=format&fit=crop" alt="Fine Dining" />
          </div>
        </div>
      </div>
    </section>
  );
}
