import Image from "next/image";
import styles from "./CaseStudy.module.scss";

type Props = {
  title: string;
  description: string;
  images: {
    src: string;
    alt: string;
  }[];
};

export default function CaseStudy({ title, description, images }: Props) {
  return (
    <div className={styles.root}>
      <div>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
      </div>
      <div className={styles.gallery}>
        {images.map((image, index) => (
          <div key={index} className={styles.image}>
            <Image src={image.src} alt={image.alt} width={865} height={865} />
          </div>
        ))}
      </div>
    </div>
  );
}
