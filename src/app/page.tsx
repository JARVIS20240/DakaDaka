"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import styles from "./page.module.css";

export default function Home() {
  const parallaxRef = useRef(null);
  const heroRef = useRef(null);

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const { scrollYProgress: ambianceProgress } = useScroll({
    target: parallaxRef,
    offset: ["start end", "end start"]
  });

  const heroImageScale = useTransform(heroProgress, [0, 1], [1, 1.2]);
  const y1 = useTransform(ambianceProgress, [0, 1], [0, -150]);
  const y2 = useTransform(ambianceProgress, [0, 1], [0, 150]);

  const [activeMenuImage, setActiveMenuImage] = useState("https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=2036&auto=format&fit=crop");

  const menuCategories = [
    { 
      name: "Khachapuri & Breads", 
      desc: "Experience our signature cheese-filled breads, baked fresh in our traditional ovens.",
      link: "khachapuri",
      image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=2036&auto=format&fit=crop" 
    },
    { 
      name: "Khinkali Dumplings", 
      desc: "Authentic Georgian soup dumplings, a must-try from our sharing menu.",
      link: "khinkali",
      image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?q=80&w=2070&auto=format&fit=crop" 
    },
    { 
      name: "Open-Fire Mains", 
      desc: "Shareable plates featuring slow-cooked meats and vibrant Georgian spices.",
      link: "mains",
      image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?q=80&w=2132&auto=format&fit=crop" 
    },
    { 
      name: "Georgian Wine", 
      desc: "Explore our curated selection of exceptional natural wines from the birthplace of winemaking.",
      link: "drinks",
      image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop" 
    }
  ];

  return (
    <div className={styles.main}>
      {/* 50/50 Split Hero Section */}
      <section className={styles.hero} ref={heroRef}>
        <div className={styles.heroLeft}>
          <div className={styles.floatingImages}>
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className={styles.floatImg1}
            >
              <img src="/images/dish-1.jpeg" alt="Dish 1" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className={styles.floatImg2}
            >
              <img src="/images/dish-2.jpeg" alt="Dish 2" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className={styles.floatImg3}
            >
              <img src="/images/dish-3.jpeg" alt="Dish 3" />
            </motion.div>
          </div>

          <div className={styles.heroContent}>
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.2 }}
              className={styles.heroTitle}
            >
              Straight From <br />
              The Hearth
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4 }}
              className={styles.heroSubtitle}
            >
              A contemporary Georgian dining experience in Mayfair, London. Shareable plates, open-fire cooking, and exceptional natural wines.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className={styles.heroActions}
            >
              <Link href="/reservation" className={styles.btnSolid}>
                Book A Table <ArrowUpRight size={18} />
              </Link>
              <Link href="/menu" className={styles.btnOutline}>
                Explore Menu <ArrowUpRight size={18} />
              </Link>
            </motion.div>
          </div>
        </div>

        <div className={styles.heroRight}>
          <motion.div style={{ scale: heroImageScale }} className={styles.heroRightImgWrapper}>
            <img
              src="/images/hombg.png"
              alt="Restaurant Interior"
              className={styles.heroRightImage}
            />
            <div className={styles.heroRightOverlay}></div>
          </motion.div>
        </div>
      </section>

      {/* Ambiance Parallax Section */}
      <section className={styles.ambiance} ref={parallaxRef}>
        <div className="container">
          <div className={styles.ambianceGrid}>
            <div className={styles.ambianceText}>
              <motion.h2
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className={styles.sectionTitle}
              >
                The <span className="gold-text">Ambiance</span>
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className={styles.sectionDesc}
              >
                Step into a world where modern elegance meets timeless sophistication.
                Our space is designed to elevate your dining experience, providing the perfect
                backdrop for unforgettable moments.
              </motion.p>
              <Link href="/about" className={styles.btnOutline}>Discover Our Story</Link>
            </div>

            <div className={styles.parallaxImages}>
              <motion.div style={{ y: y1 }} className={styles.imgWrapper1}>
                <img src="https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=1974&auto=format&fit=crop" alt="Ambiance 1" />
              </motion.div>
              <motion.div style={{ y: y2 }} className={styles.imgWrapper2}>
                <img src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=2070&auto=format&fit=crop" alt="Ambiance 2" />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Menu Preview Section */}
      <section className={styles.menuPreview}>
        <div className="container">
          <div className={styles.menuPreviewGrid}>
            <div className={styles.menuCategories}>
              <h2 className={styles.sectionTitle}>Our <span className="gold-text">Menu</span></h2>
              <p className={styles.menuSubDesc}>Where every bite tells a story crafted with intention, steeped in heritage, and designed to leave a lasting impression</p>
              <ul className={styles.categoryList}>
                {menuCategories.map((cat, index) => (
                  <motion.li
                    key={cat.name}
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    onMouseEnter={() => setActiveMenuImage(cat.image)}
                    className={styles.categoryItem}
                  >
                    <Link href={`/menu#${cat.link}`} className={styles.categoryLink}>
                      <div className={styles.categoryHeader}>
                        <h4 className={styles.categoryName}>{cat.name}</h4>
                        <div className={styles.iconContainer}>
                          <ArrowUpRight className={styles.defaultIcon} size={24} />
                          <ArrowRight className={styles.hoverIcon} size={24} />
                        </div>
                      </div>
                      <p className={styles.categoryDesc}>{cat.desc}</p>
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <div style={{ marginTop: '40px' }}>
                <Link href="/menu" className={styles.btnExplore}>
                  Explore Menu 
                  <span className={styles.exploreIconWrapper}>
                    <ArrowUpRight size={18} />
                  </span>
                </Link>
              </div>
            </div>

            <div className={styles.menuImageContainer}>
              <motion.img
                key={activeMenuImage}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6 }}
                src={activeMenuImage}
                alt="Menu Category"
                className={styles.dynamicImage}
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
