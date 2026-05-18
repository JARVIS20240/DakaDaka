"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import styles from "./page.module.css";
import PreFooterCTA from "@/components/PreFooterCTA";

const blogPosts = [
  {
    id: 1,
    title: "Rare, Fine Wine: Inside Our Exclusive Collection Of Wine",
    date: "25 April 2025",
    readTime: "7 Min Read",
    image: "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 2,
    title: "Beneath The Surface: A Deep Dive Into Seafood Experience",
    date: "18 April 2025",
    readTime: "5 Min Read",
    image: "https://images.unsplash.com/photo-1595858661618-97193dc58728?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Burnt Sugar & Flame: The Art of Tableside Dessert",
    date: "10 April 2025",
    readTime: "4 Min Read",
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?q=80&w=1964&auto=format&fit=crop",
  },
  {
    id: 4,
    title: "Spices & Silhouettes: Mastering the Indian Palette",
    date: "2 April 2025",
    readTime: "8 Min Read",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?q=80&w=2036&auto=format&fit=crop",
  },
  {
    id: 5,
    title: "Exploring the Elegance of Rare Japanese Cuisine",
    date: "28 March 2025",
    readTime: "6 Min Read",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=2070&auto=format&fit=crop",
  },
  {
    id: 6,
    title: "Smoke & Seduction: Creating Signature Cocktails",
    date: "15 March 2025",
    readTime: "5 Min Read",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=2070&auto=format&fit=crop",
  }
];

export default function BlogPage() {
  return (
    <div className={styles.blogPage}>
      {/* Hero */}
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
            <h1>Blog & Article</h1>
            <span className={styles.divider}></span>
          </div>
          <p className={styles.heroSubtitle}>
            "Discover the stories behind every plate, every pour, & every perfect evening."
          </p>
        </motion.div>
      </div>

      <div className={styles.gridSection}>
        <div className="container">
          <div className={styles.grid}>
            {blogPosts.map((post, index) => (
              <motion.article 
                key={post.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: (index % 2) * 0.2 }}
                className={styles.postCard}
              >
                <Link href={`#`} className={styles.postLink}>
                  <div className={styles.cardHeader}>
                    <div className={styles.postMeta}>
                      <span>{post.date}</span>
                      <span className={styles.dot}>•</span>
                      <span>{post.readTime}</span>
                    </div>
                    <div className={styles.arrowIcon}>
                      <ArrowUpRight size={24} />
                    </div>
                  </div>
                  
                  <h2 className={styles.postTitle}>{post.title}</h2>
                  
                  <div className={styles.imageWrapper}>
                    <img src={post.image} alt={post.title} className={styles.postImage} />
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
      
      <PreFooterCTA />
    </div>
  );
}
