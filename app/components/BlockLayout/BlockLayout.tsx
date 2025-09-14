import { AnimatePresence } from "motion/react";
import { ReactNode } from "react";
import styles from "./BlockLayout.module.scss";

type Props = {
  children: ReactNode;
};

export default function BlockLayout({ children }: Props) {
  return (
    <AnimatePresence>
      <div className={styles.layout}>{children}</div>
    </AnimatePresence>
  );
}
