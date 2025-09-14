import Button from "../Button/Button";
import TransitionLink from "../TransitionLink/TransitionLink";
import styles from "./ActionBar.module.scss";

type Props = {
  title: string;
  buttonText: string;
  link: string;
};

export default function ActionBar({ title, buttonText, link }: Props) {
  return (
    <div className={styles.root}>
      <div className={styles.inner}>
        <h3 className={styles.title}>{title}</h3>
        <TransitionLink href={link}>
          <Button>{buttonText}</Button>
        </TransitionLink>
      </div>
    </div>
  );
}
