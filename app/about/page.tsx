import Image from "next/image";
import styles from "./About.module.scss";
import TextBlock from "../components/TextBlock/TextBlock";
import ActionBar from "../components/ActionBar/ActionBar";
import ClientsBar from "./components/ClientsBar/ClientsBar";
import Gallery from "./components/Gallery/Gallery";

export default function About() {
  return (
    <>
      <div className={styles.hero}>
        <Image
          src="/assets/about/about.jpg"
          width="1920"
          height="644"
          alt="About"
        />
        <TextBlock>
          <p>
            <strong>EVOKE Creative Agency</strong> is dedicated to creating
            meaningful connections between people and brands. We move with
            purpose and offer a comprehensive suite of creative services
            designed to help businesses navigate their brand challenges with
            confidence.
            <br />
            <br />
            Our expertise includes Brand Strategy and Identity, Graphic and Web
            Design, Spatial Design, Packaging, Advertising, Marketing,
            Experiential, and Print Media. Founded in the principles of design,
            we are detail-oriented, research-driven, and committed to delivering
            optimal outcomes for our clients.
            <br />
            <br />
            We embrace flexible collaboration, tailoring our team and resources
            to meet the unique needs of each project. Our adaptability and
            strong project management ensure clear communication, seamless
            execution, and fast turnarounds. Balancing creativity and strategy,
            we craft solutions that not only elevate your brand but also drive
            meaningful engagement.
            <br />
            <br />
            Whether you&#39;re a startup making a bold entrance or an
            established brand looking for a fresh perspective, we bring
            innovative ideas, expert execution, and enthusiasm to every project.
            Contact us to learn more.
          </p>
        </TextBlock>
        <ClientsBar />
        <Gallery />
        <ActionBar
          buttonText="Talk to us"
          title="Got a project in mind?"
          link="/contact"
        />
      </div>
    </>
  );
}
