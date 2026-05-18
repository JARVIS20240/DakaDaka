"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import styles from "./page.module.css";
import PreFooterCTA from "@/components/PreFooterCTA";

const timelineData = [
  { year: "2019", title: "A Vision Born in Mayfair", desc: "DakaDaka started with a passion for bringing authentic Georgian flavors to London, honoring ancient culinary traditions.", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1974&auto=format&fit=crop" },
  { year: "2021", title: "Mastering the Khinkali", desc: "Our chefs perfected the art of the traditional dumpling, earning rave reviews and a loyal following.", image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1974&auto=format&fit=crop" },
  { year: "2023", title: "A Candlelit Atmosphere", desc: "We redesigned our ambiance to offer the perfect romantic setting with great service and buzzing energy.", image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop" },
  { year: "2025", title: "The Best of Georgia", desc: "Now a 4.5-star destination, we continue to serve exquisite Khachapuri and exceptional natural wines.", image: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=2070&auto=format&fit=crop" }
];

const teamData = [
  { name: "Levan Kapanadze", role: "Executive Chef", image: "https://images.unsplash.com/photo-1583394838336-acd977736f90?q=80&w=1984&auto=format&fit=crop" },
  { name: "Nino Gelbakhiani", role: "Head of Pastry & Breads", image: "https://images.unsplash.com/photo-1577219491135-ce391730fb2c?q=80&w=1977&auto=format&fit=crop" },
  { name: "Tornike Abashidze", role: "Sommelier", image: "https://images.unsplash.com/photo-1566554273541-37a9ca77b91f?q=80&w=1974&auto=format&fit=crop" }
];

const highlightsData = [
  { title: "Authentic Cuisine", desc: "Generous portions of incredibly delicious traditional Georgian dishes." },
  { title: "Exceptional Wines", desc: "An exclusive collection of rare and fine Georgian natural wines." },
  { title: "Romantic Ambiance", desc: "A charming, candlelit atmosphere perfect for memorable dinners." },
  { title: "Top-Rated Service", desc: "A 4.5-star experience with friendly, professional staff in a buzzing space." }
];

export default function AboutPage() {
  const timelineRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start center", "end center"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div className={styles.aboutPage}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className={styles.heroContent}
        >
          <div className={styles.titleWrapper}>
            <span className={styles.divider}></span>
            <h1 className={styles.heroTitle}>Our Story: A Legacy Reimagined</h1>
            <span className={styles.divider}></span>
          </div>
          <p className={styles.heroSubtitle}>
            "A journey of passion, heritage, and timeless artistry written one plate at a time."
          </p>
        </motion.div>
      </section>

      {/* Timeline Section */}
      <section className={styles.timelineSection} ref={timelineRef}>
        <div className="container">
          <div className={styles.timelineContainer}>
            <motion.div className={styles.lineIndicator} style={{ height: lineHeight }}></motion.div>
            
            {timelineData.map((item, index) => (
              <div key={item.year} className={styles.timelineItem}>
                <motion.div 
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className={styles.timelineImageCol}
                >
                  <img src={item.image} alt={item.title} className={styles.timelineImg} />
                </motion.div>
                
                <div className={styles.timelineCenterCol}>
                  <div className={styles.yearDot}></div>
                </div>

                <motion.div 
                  initial={{ opacity: 0, x: 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className={styles.timelineTextCol}
                >
                  <div className={styles.yearText}>{item.year}</div>
                  <h3 className={styles.timelineItemTitle}>{item.title}</h3>
                  <p className={styles.timelineItemDesc}>{item.desc}</p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className={styles.highlightsSection}>
        <div className={styles.highlightBanner}>
          <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2070&auto=format&fit=crop" alt="Restaurant Highlights" />
          <div className={styles.highlightOverlay}>
            <div className={styles.titleWrapper}>
              <span className={styles.divider}></span>
              <h2>Our Restaurant Highlights</h2>
              <span className={styles.divider}></span>
            </div>
          </div>
        </div>
        <div className="container">
          <div className={styles.highlightsGrid}>
            {highlightsData.map((highlight, idx) => (
              <motion.div 
                key={highlight.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={styles.highlightCard}
              >
                <h4>{highlight.title}</h4>
                <p>{highlight.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className={styles.teamSection}>
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className={styles.teamHeader}
          >
            <div className={styles.titleWrapper}>
              <span className={styles.divider}></span>
              <h2 className={styles.sectionTitle}>The Architects Of Taste</h2>
              <span className={styles.divider}></span>
            </div>
          </motion.div>

          <div className={styles.teamGrid}>
            {teamData.map((member, idx) => (
              <motion.div 
                key={member.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
                className={styles.teamCard}
              >
                <div className={styles.imageWrapper}>
                  <img src={member.image} alt={member.name} className={styles.teamImage} />
                </div>
                <div className={styles.teamInfo}>
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <PreFooterCTA />
    </div>
  );
}
