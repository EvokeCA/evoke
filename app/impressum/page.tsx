import Image from "next/image";
import styles from "./Impressum.module.scss";
import TextBlock from "../components/TextBlock/TextBlock";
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
          <h4>Impressum</h4>
          <p>
            Evoke Creative Agency UG (haftungsbeschränkt)
            <br />
            Leopoldstr. 31 <br />
            80802 München
          </p>
          <div>
            <h5>KONTAKT</h5>
            <p>
              E-Mail:{" "}
              <a href="mailto:info@evokecreative.agency">
                info@evokecreative.agency
              </a>
            </p>
          </div>
          <div>
            <h5>REGISTERGERICHT</h5>
            <p>
              Amtsgericht München
              <br />
              HRB284063
            </p>
          </div>
          <div>
            <h5>GESCHÄFTSFÜHRER</h5>
            <p>Kieran Hurley</p>
          </div>
          <div>
            <h5>UMSATZSTEUER-ID (Ust-IdNr)</h5>
            <p>DE361648537</p>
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
