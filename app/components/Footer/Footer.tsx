import TransitionLink from "../TransitionLink/TransitionLink";
import styles from "./Footer.module.scss";

export default function Footer() {
  return (
    <div className={styles.footer}>
      <div className={styles.inner}>
        <TransitionLink href="/impressum" className={styles.link}>
          Impressum
        </TransitionLink>
        <div>
          <p className={styles.copyright}>
            &copy; 2025 Evoke Creative Agency UG (haftungsbeschränkt){" "}
          </p>
        </div>
      </div>
    </div>
  );
}
