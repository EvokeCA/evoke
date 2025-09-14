import Link from "next/link";
import styles from "./MobileMenu.module.scss";
import { motion } from "motion/react";
import { Dispatch, SetStateAction } from "react";

type Props = {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
};

const linkVariants = {
  closed: {
    x: -100,
    opacity: 0,
  },
  open: {
    x: 0,
    opacity: 1,
  },
};

export default function MobileMenu({ open, setOpen }: Props) {
  return (
    <motion.div
      className={styles.overlay}
      variants={{
        closed: {
          clipPath: "circle(0% at calc(100% - 20px) 24px)",
          transition: {
            staggerChildren: 0.1,
            staggerDirection: -1,
            delay: 0.4,
          },
        },
        open: {
          clipPath: "circle(150% at calc(100% - 20px) 24px)",
          transition: {
            staggerChildren: 0.1,
          },
        },
      }}
      animate={open ? "open" : "closed"}
    >
      <motion.div variants={linkVariants}>
        <Link className={styles.link} href="/" onClick={() => setOpen(false)}>
          Home
        </Link>
      </motion.div>
      <motion.div variants={linkVariants}>
        <Link
          className={styles.link}
          href="/about"
          onClick={() => setOpen(false)}
        >
          About
        </Link>
      </motion.div>
      <motion.div variants={linkVariants}>
        <Link
          className={styles.link}
          href="/services"
          onClick={() => setOpen(false)}
        >
          Services
        </Link>
      </motion.div>
      <motion.div variants={linkVariants}>
        <Link
          className={styles.link}
          href="/contact"
          onClick={() => setOpen(false)}
        >
          Contact
        </Link>
      </motion.div>
    </motion.div>
  );
}
