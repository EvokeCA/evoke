import ActionBar from "@/app/components/ActionBar/ActionBar";
import styles from "./layout.module.scss";

import { PropsWithChildren } from "react";

export default function ServiceLayout({ children }: PropsWithChildren) {
  return (
    <>
      <div className={styles.page}>{children}</div>
      <ActionBar
        title="Got a project in mind?"
        buttonText="Talk to us"
        link="/contact"
      />
    </>
  );
}
