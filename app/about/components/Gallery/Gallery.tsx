"use client";
import Image from "next/image";
import styles from "./Gallery.module.scss";
import { motion } from "framer-motion"; // Use "framer-motion", not "motion/react"

const images = Array.from({ length: 18 }, (_, i) => `image${i + 1}`);

const containerVariants = {
  hidden: {
    opacity: 1,
  },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1, // Delay each child's animation
      delayChildren: 0.3, // Delay before animation starts
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 100, scale: 0.2 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5 },
  },
  exit: { opacity: 0, y: 50, transition: { duration: 0.3 } },
};

export default function Gallery() {
  return (
    <motion.div
      className={styles.gallery}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      exit="hidden"
      viewport={{ once: true, amount: 0.2 }}
    >
      {images.map((image, index) => (
        <motion.div
          key={index}
          className={styles.galleryImageWrapper}
          variants={itemVariants}
        >
          <Image
            src={`/assets/about/gallery/${image}.jpg`}
            alt="gallery"
            width={320}
            height={320}
            className={styles.galleryImage}
          />
        </motion.div>
      ))}
    </motion.div>
  );
}
