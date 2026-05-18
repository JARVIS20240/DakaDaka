"use client";

import { motion } from "framer-motion";
import styles from "../legal.module.css";

export default function TermsPage() {
  return (
    <div className={styles.legalPage}>
      <div className={styles.hero}>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Terms & <span className="gold-text">Conditions</span>
        </motion.h1>
      </div>

      <div className="container">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className={styles.content}
        >
          <p className={styles.lastUpdated}>Last Updated: May 18, 2026</p>
          
          <h2>1. Introduction</h2>
          <p>Welcome to DakaDaka. By accessing our website and using our reservation services, you agree to comply with and be bound by the following terms and conditions of use. Please read these terms carefully before using our website.</p>
          
          <h2>2. Reservations and Cancellations</h2>
          <p>Reservations are subject to availability. We require a valid credit card to secure bookings for parties of 6 or more. Cancellations must be made at least 24 hours in advance to avoid a cancellation fee of $50 per person.</p>
          
          <h2>3. Dietary Requirements</h2>
          <p>We strive to accommodate dietary requirements and allergies. Please inform us of any severe allergies at the time of booking. While we take precautions, we cannot guarantee that any dish is completely free of allergens.</p>
          
          <h2>4. Dress Code</h2>
          <p>Our dress code is smart casual. We kindly ask guests to refrain from wearing sportswear, beachwear, or excessively casual attire to maintain the dining atmosphere for all guests.</p>
          
          <h2>5. Intellectual Property</h2>
          <p>All content included on this site, such as text, graphics, logos, images, and software, is the property of DakaDaka or its content suppliers and protected by international copyright laws.</p>
          
          <h2>6. Contact Us</h2>
          <p>If you have any questions about these Terms & Conditions, please contact us at legal@dakadaka.london.</p>
        </motion.div>
      </div>
    </div>
  );
}
