import { ReactNode } from "react";
import styles from "./ServiceDescription.module.scss";

type Props = {
  title: string;
  children: ReactNode;
};

export default function ServiceDescription({ title, children }: Props) {
  return (
    <div>
      <h4 className={styles.title}>{title}</h4>
      <div className={styles.body}>{children}</div>
    </div>
  );
}
