"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import styles from "./page.module.css";
import PreFooterCTA from "@/components/PreFooterCTA";

// Menu Data based on DakaDaka Georgian Restaurant
const menuData = [
  {
    id: "starters",
    category: "Starters & Salads",
    items: [
      { name: "Pkhali Assortment", desc: "Traditional walnut-stuffed spinach, beetroot, and leek", price: "£14", tag: "V" },
      { name: "Badrijani Nigvzit", desc: "Fried eggplant rolls stuffed with seasoned walnut paste", price: "£12", tag: "Popular" },
      { name: "Georgian Salad", desc: "Tomato, cucumber, fresh herbs, and walnut dressing", price: "£10", tag: "V" }
    ]
  },
  {
    id: "khachapuri",
    category: "Khachapuri",
    items: [
      { name: "Khachapuri Imeruli", desc: "Classic circular cheese bread with mixed Georgian cheese", price: "£16", tag: "Popular" },
      { name: "Khachapuri Adjaruli", desc: "Boat-shaped bread with cheese, butter, and a runny egg yolk", price: "£18", tag: "Signature" },
      { name: "Khachapuri Megruli", desc: "Extra cheese on top, baked until golden brown", price: "£19", tag: null }
    ]
  },
  {
    id: "khinkali",
    category: "Khinkali",
    items: [
      { name: "Traditional Beef & Pork Khinkali", desc: "Hand-folded soup dumplings filled with spiced meat and herbs (3 pcs)", price: "£15", tag: "Signature" },
      { name: "Mushroom Khinkali", desc: "Dumplings filled with wild mushrooms and fresh herbs (3 pcs)", price: "£14", tag: "V" },
      { name: "Cheese Khinkali", desc: "Dumplings filled with traditional Georgian cheese (3 pcs)", price: "£14", tag: "V" }
    ]
  },
  {
    id: "mains",
    category: "Main Courses",
    items: [
      { name: "Chkmeruli", desc: "Crispy roasted chicken served in a rich, sizzling garlic and cream sauce", price: "£24", tag: "Signature" },
      { name: "Mtsvadi (Pork Skewers)", desc: "Georgian-style pork shashlik marinated in pomegranate juice, cooked over an open fire", price: "£26", tag: null },
      { name: "Lobio in Clay Pot", desc: "Slow-cooked spiced red beans served with pickled vegetables", price: "£18", tag: "V" }
    ]
  },
  {
    id: "dessert",
    category: "Desserts",
    items: [
      { name: "Medovik", desc: "Multi-layered Russian-Georgian honey cake with sour cream frosting", price: "£10", tag: "Popular" },
      { name: "Pelamushi", desc: "Traditional chilled grape pudding topped with walnuts", price: "£9", tag: "V" },
      { name: "Churchkhela", desc: "Walnuts dipped in thickened grape juice, served sliced", price: "£8", tag: "V" }
    ]
  },
  {
    id: "drinks",
    category: "Drinks",
    items: [
      { name: "Saperavi (Red Wine)", desc: "Bold, dry, unfiltered natural red wine from the Kakheti region", price: "£12 / £45", tag: "Signature" },
      { name: "Rkatsiteli (Amber Wine)", desc: "Traditional Qvevri-aged skin-contact amber wine", price: "£11 / £42", tag: null },
      { name: "Tarragon Lemonade", desc: "Iconic Georgian green tarragon soda, sweet and refreshing", price: "£6", tag: null }
    ]
  }
];

export default function MenuPage() {
  const [activeSection, setActiveSection] = useState("starters");

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section[id]");
      let current = "starters";

      sections.forEach((section) => {
        const sectionTop = (section as HTMLElement).offsetTop;
        if (window.scrollY >= sectionTop - 200) {
          current = section.getAttribute("id") || "starters";
        }
      });
      setActiveSection(current);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 100,
        behavior: "smooth"
      });
    }
  };

  return (
    <div className={styles.menuPage}>
      {/* Menu Hero */}
      <div className={styles.menuHero}>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className={styles.titleWrapper}
        >
          <span className={styles.divider}></span>
          <h1>Our Menu</h1>
          <span className={styles.divider}></span>
        </motion.div>
      </div>

      <div className={styles.container}>
        {/* Sticky Sidebar */}
        <aside className={styles.sidebar}>
          <nav className={styles.menuNav}>
            {menuData.map((category) => (
              <button
                key={category.id}
                onClick={() => scrollToSection(category.id)}
                className={activeSection === category.id ? styles.activeLink : ""}
              >
                {category.category}
              </button>
            ))}
          </nav>
        </aside>

        {/* Menu Content */}
        <div className={styles.content}>
          {menuData.map((section, index) => (
            <section id={section.id} key={section.id} className={styles.menuSection}>
              <motion.h2 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={styles.sectionTitle}
              >
                {section.category}
              </motion.h2>
              
              <div className={styles.itemsGrid}>
                {section.items.map((item, itemIdx) => (
                  <motion.div 
                    key={item.name}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: itemIdx * 0.1 }}
                    className={styles.menuItem}
                  >
                    <div className={styles.itemHeader}>
                      <div className={styles.titleWithLeader}>
                        <h3 className={styles.itemName}>
                          {item.name}
                          {item.tag && <span className={styles.itemTag}>{item.tag}</span>}
                        </h3>
                        <div className={styles.leader}></div>
                      </div>
                      <span className={styles.itemPrice}>{item.price}</span>
                    </div>
                    <p className={styles.itemDesc}>{item.desc}</p>
                  </motion.div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
      
      <PreFooterCTA />
    </div>
  );
}
