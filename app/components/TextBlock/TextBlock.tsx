import { ReactNode } from "react";
import styles from "./TextBlock.module.scss";

type Props = {
  children: ReactNode;
};

export default function TextBlock({ children }: Props) {
  return (
    <div className={styles.root}>
      <div className={styles.inner}>{children}</div>
    </div>
  );
}
