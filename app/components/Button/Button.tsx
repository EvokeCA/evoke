"use client";
import { ReactNode } from "react";
import { motion } from "framer-motion";
import ArrowRight from "../Icons/ArrowRight";
import styles from "./Button.module.scss";

type Props = {
  children: ReactNode;
};

const buttonVariants = {
  initial: {
    x: 0,
    y: 0,
  },
  hover: {
    x: -12,
    y: -12,
  },
  clicked: {
    x: -10,
    y: -10,
  },
};

const innerVariants = {
  initial: {
    x: 0,
    y: 0,
  },
  hover: {
    x: 12,
    y: 12,
  },
  clicked: {
    x: 10,
    y: 10,
  },
};

export default function Button({ children }: Props) {
  return (
    <motion.button
      className={styles.button}
      initial="initial"
      whileHover="hover"
      whileTap="clicked"
      variants={buttonVariants}
    >
      <span>{children}</span>
      <ArrowRight width={36} />
      <motion.div className={styles.wrapper} variants={innerVariants} />
    </motion.button>
  );
}
