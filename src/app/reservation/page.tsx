"use client";

import { motion } from "framer-motion";
import styles from "./page.module.css";
import { ArrowUpRight } from "lucide-react";

export default function ReservationPage() {
  return (
    <div className={styles.reservationPage}>
      <div className={styles.hero}>
        <div className={styles.heroOverlay}></div>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className={styles.heroContent}
        >
          <div className={styles.titleWrapper}>
            <span className={styles.divider}></span>
            <h1>Reserve Your Experience</h1>
            <span className={styles.divider}></span>
          </div>
          <p className={styles.heroSubtitle}>
            "Every course ascends toward heaven, & time slows to rhythm of fine wine, & unforgettable flavor"
          </p>
        </motion.div>
      </div>

      <div className="container">
        <div className={styles.bookingCard}>
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className={styles.formSection}
          >
            <h2>Dine With Us</h2>
            <p className={styles.subtitle}>Fill in your details and we will get back to you to confirm your booking.</p>
            
            <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
              <div className={styles.inputGroup}>
                <label>Name</label>
                <input type="text" placeholder="Jane Smith" required />
              </div>
              
              <div className={styles.row}>
                <div className={styles.inputGroup}>
                  <label>Email</label>
                  <input type="email" placeholder="jane@framer.com" required />
                </div>
                <div className={styles.inputGroup}>
                  <label>Contact Number</label>
                  <input type="tel" placeholder="+91 8772 62627" required />
                </div>
              </div>
              
              <div className={styles.row}>
                <div className={styles.inputGroup}>
                  <label>Date</label>
                  <input type="text" placeholder="dd-mm-yyyy" required />
                </div>
                <div className={styles.inputGroup}>
                  <label>Time</label>
                  <input type="text" placeholder="--:--" required />
                </div>
                <div className={styles.inputGroup}>
                  <label>Number of Seats</label>
                  <input type="number" placeholder="10" required />
                </div>
              </div>
              
              <button type="submit" className={styles.submitBtn}>
                Confirm My Reservation <ArrowUpRight size={18} style={{ display: 'inline', marginLeft: '8px' }} />
              </button>
            </form>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className={styles.imageSection}
          >
            <img src="https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=2070&auto=format&fit=crop" alt="Table Setting" />
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className={styles.infoGrid}
        >
          <div className={styles.infoCard}>
            <h3>Address</h3>
            <p>7th Arrondissement Paris, France</p>
          </div>
          <div className={styles.infoCard}>
            <h3>Weekdays</h3>
            <p>9:00AM - 10:00PM</p>
          </div>
          <div className={styles.infoCard}>
            <h3>Weekends</h3>
            <p>9:00AM - 12:00PM</p>
          </div>
          <div className={styles.infoCard}>
            <h3>Contact</h3>
            <p>(626) 282-1022</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
