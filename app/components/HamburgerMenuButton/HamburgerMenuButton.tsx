"use client";
import { motion } from "motion/react";
import { Dispatch, SetStateAction } from "react";
import styles from "./HamburgerMenuButton.module.scss";

type Props = {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
};

export default function HamburgerMenuButton({ open, setOpen }: Props) {
  const handleOnClick = () => {
    setOpen(!open);
  };
  return (
    <motion.button
      onClick={handleOnClick}
      animate={open ? "open" : "closed"}
      className={styles.button}
    >
      <svg width="23" height="23" viewBox="0 0 23 23">
        <motion.path
          strokeWidth="3"
          stroke="#000"
          strokeLinecap="round"
          variants={{
            closed: { d: "M 2 2.5 L 20 2.5" },
            open: { d: "M 3 16.4 L 17 2.5" },
          }}
        />
        <motion.path
          strokeWidth="3"
          stroke="#000"
          strokeLinecap="round"
          d="M 2 9.423 L 20 9.423"
          variants={{
            closed: { opacity: 1 },
            open: { opacity: 0 },
          }}
        />
        <motion.path
          strokeWidth="3"
          stroke="#000"
          strokeLinecap="round"
          variants={{
            closed: { d: "M 2 16.346 L 20 16.346" },
            open: { d: "M 3 2.5 L 17 16.346" },
          }}
        />
      </svg>
    </motion.button>
  );
}
