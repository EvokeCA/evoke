import ServiceHeader from "../components/service-header/ServiceHeader";
import CaseStudy from "../components/case-study/CaseStudy";
import ServiceDescription from "../components/service-description/ServiceDescription";

export default function ArtDirection() {
  return (
    <>
      <ServiceHeader
        title="Campaigns"
        description="Evoke collaborates closely with clients to spark innovative ideas and guide concept development. With a strong foundation in research and strategy, each project begins with a deep understanding of client goals. From branding and graphic design to content creation, digital campaigns, large-format advertising, and copywriting, every deliverable is tailored to resonate and perform. Through thoughtful listening and creative precision, we craft original work that drives meaningful results."
      />
      <CaseStudy
        title="Sample Projects"
        description="Advertising + Marketing Campaign Projects"
        images={[
          {
            src: "/assets/services/advertising/advertising-1.png",
            alt: "Art direction",
          },
          {
            src: "/assets/services/advertising/advertising-2.png",
            alt: "Art direction",
          },
          {
            src: "/assets/services/advertising/advertising-3.png",
            alt: "Art direction",
          },
          {
            src: "/assets/services/advertising/advertising-4.png",
            alt: "Art direction",
          },
        ]}
      />

      <ServiceDescription title="Our Service">
        <div>
          <p>
            <strong>Solar Edge - Print Display Advertising</strong>
            <br />
            Art Direction, Copy writing and Production
          </p>
          <p>
            <strong>GoPro - Print Display Advertising</strong>
            <br />
            Art Direction and production
          </p>
          <p>
            <strong>GoPro - Out of Home Advertising</strong>
            <br />
            Art Direction and Production. Tram wrap by IGP Decaux
          </p>
          <p>
            <strong>OMNI BAR - Banner + Social Media Advertising</strong>
            <br />
            Concept, Art direction and Production
          </p>
        </div>
        <div>
          <p>
            <strong>Items produced:</strong>
          </p>
          <ul>
            <li>Display Advertising</li>
            <li>Public transport Vehicle Wrap</li>
            <li>Digital Media Advertising campaign</li>
          </ul>
        </div>
      </ServiceDescription>
    </>
  );
}
