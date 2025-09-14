import styles from "./ServiceHeader.module.scss";

type Props = {
  title: string;
  description: string;
};

export default function ServiceHeader({ title, description }: Props) {
  return (
    <div className={styles.root}>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
    </div>
  );
}
