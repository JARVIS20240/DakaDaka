"use client";

import { motion } from "framer-motion";
import styles from "../legal.module.css";

export default function PrivacyPolicyPage() {
  return (
    <div className={styles.legalPage}>
      <div className={styles.hero}>
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Privacy <span className="gold-text">Policy</span>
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
          
          <h2>1. Information We Collect</h2>
          <p>We collect information you provide directly to us, such as when you make a reservation, sign up for our newsletter, or communicate with us. This may include your name, email address, phone number, and dietary preferences.</p>
          
          <h2>2. How We Use Your Information</h2>
          <p>We use the information we collect to process your reservations, provide personalized service, send you updates and marketing communications (if you have opted in), and improve our website and services.</p>
          
          <h2>3. Data Sharing and Disclosure</h2>
          <p>We do not sell your personal information. We may share your information with third-party service providers who perform services on our behalf, such as payment processing and reservation management, under strict confidentiality agreements.</p>
          
          <h2>4. Cookies and Tracking Technologies</h2>
          <p>Our website uses cookies and similar tracking technologies to analyze trends, administer the website, track users' movements around the website, and gather demographic information about our user base as a whole.</p>
          
          <h2>5. Data Security</h2>
          <p>We implement reasonable security measures to protect the personal information we collect. However, no security system is impenetrable, and we cannot guarantee the security of our systems 100%.</p>
          
          <h2>6. Your Rights</h2>
          <p>You have the right to access, correct, or delete your personal information. If you wish to exercise these rights or have any privacy-related questions, please contact us at privacy@dakadaka.london.</p>
        </motion.div>
      </div>
    </div>
  );
}
