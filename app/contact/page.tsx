import Image from "next/image";
import Link from "next/link";
import TextBlock from "../components/TextBlock/TextBlock";
import styles from "./Contact.module.scss";
import ActionBar from "../components/ActionBar/ActionBar";

export default function Impressum() {
  return (
    <>
      <div>
        <Image
          src="/assets/impressum/impressum.jpg"
          alt="Impressum"
          width="1920"
          height="644"
          className={styles.hero}
        />
      </div>
      <TextBlock>
        <div className={styles.content}>
          <h4>CONTACT</h4>
          <div>
            <p>
              Evoke Creative Agency UG (haftungsbeschränkt)
              <br />
              Leopoldstr. 31
              <br />
              80802 München
            </p>
          </div>
          <div>
            <p>
              <strong>E-Mail:</strong>{" "}
              <a href="mailto:info@evokecreative.agency">
                info@evokecreative.agency
              </a>
            </p>
          </div>
          <div>
            <p>
              <strong>LinkedIn:</strong>{" "}
              <Link href="https://linkedin.com">https://linkedin.com</Link>
            </p>
          </div>
        </div>
      </TextBlock>
      <ActionBar
        title="Got a project in mind"
        buttonText="Talk to us"
        link="/contact"
      />
    </>
  );
}
