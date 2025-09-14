"use client";
import { motion } from "motion/react";
import styles from "./RevealText.module.scss";

type Props = {
  children: string;
  duration?: number;
  speed?: number;
};

export default function RevealText({
  children,
  duration = 0.25,
  speed = 0.025,
}: Props) {
  return (
    <motion.div initial="initial" whileHover="hovered" className={styles.root}>
      <div>
        {children?.split("").map((char, index) => (
          <motion.span
            className={styles.inlineBlock}
            key={index}
            variants={{
              initial: { y: 0 },
              hovered: { y: "-100%" },
            }}
            transition={{
              duration,
              ease: "easeInOut",
              delay: speed * index,
            }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </div>

      <div className={styles.secondLine}>
        {children?.split("").map((char, index) => (
          <motion.span
            className={styles.inlineBlock}
            key={index}
            variants={{
              initial: { y: "100%" },
              hovered: { y: 0 },
            }}
            transition={{
              duration,
              ease: "easeInOut",
              delay: speed * index,
            }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}
