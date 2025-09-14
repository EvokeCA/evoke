import ServiceHeader from "../components/service-header/ServiceHeader";
import CaseStudy from "../components/case-study/CaseStudy";
import ServiceDescription from "../components/service-description/ServiceDescription";

export default function ArtDirection() {
  return (
    <>
      <ServiceHeader
        title="Digital Solutions"
        description="Evoke delivers tailored digital solutions across a range of platforms—from simple WordPress blogs to fast, SEO-optimised websites built with React. Digital marketing support includes the creation of engaging newsletters designed to connect with audiences and build lasting customer relationships. Using automated marketing platforms like MailChimp, campaigns are crafted to be targeted, personalised, and effective."
      />
      <CaseStudy
        title="Sample Projects"
        description="Digital Projects"
        images={[
          {
            src: "/assets/services/digital-solutions/digital-solutions-1.png",
            alt: "Art direction",
          },
          {
            src: "/assets/services/digital-solutions/digital-solutions-2.png",
            alt: "Art direction",
          },
          {
            src: "/assets/services/digital-solutions/digital-solutions-3.png",
            alt: "Art direction",
          },
          {
            src: "/assets/services/digital-solutions/digital-solutions-4.png",
            alt: "Art direction",
          },
        ]}
      />

      <ServiceDescription title="Our Service">
        <div>
          <p>
            <strong>Torvac Solutions - Website</strong>
            <br />
            Art Direction, Copy writing, Production and Optimisation
          </p>
          <p>
            <strong>Fire Systems Products - Gas Suppression Website</strong>
            <br />
            Art Direction, Copy writing, Production and Optimisation
          </p>
          <p>
            <strong>GoPro - Digital Event Schedule</strong>
            <br />
            Art Direction and Production
          </p>
          <p>
            <strong>
              Torvac and Fire Systems Products – MailChimp Campaigns
            </strong>
            <br />
            Art direction and Production
          </p>
        </div>
        <div>
          <p>
            <strong>Items produced:</strong>
          </p>
          <ul>
            <li>Websites</li>
            <li>MailChimp Newsletter and Automated Marketing</li>
            <li>Interactive PDF schedules</li>
          </ul>
        </div>
      </ServiceDescription>
    </>
  );
}
