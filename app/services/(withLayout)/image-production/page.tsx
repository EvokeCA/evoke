import ServiceHeader from "../components/service-header/ServiceHeader";
import CaseStudy from "../components/case-study/CaseStudy";
import ServiceDescription from "../components/service-description/ServiceDescription";

export default function ArtDirection() {
  return (
    <>
      <ServiceHeader
        title="Image Production"
        description="Evoke provides comprehensive image production services customised to meet our clients' specific needs, whether for social media, educational content, campaigns, or other purposes. Our offerings include direction, research, photography, post-production colour correction, and retouching. We also offer concept development, videography, editing, and motion graphics. We work collaboratively with specialists to ensure every project is aligned with our vision and objectives."
      />
      <CaseStudy
        title="Sample Projects"
        description="Image Production Projects"
        images={[
          {
            src: "/assets/services/image-production/image-production-1.png",
            alt: "Art direction",
          },
          {
            src: "/assets/services/image-production/image-production-2.png",
            alt: "Art direction",
          },
          {
            src: "/assets/services/image-production/image-production-3.png",
            alt: "Art direction",
          },
          {
            src: "/assets/services/image-production/image-production-4.png",
            alt: "Art direction",
          },
        ]}
      />

      <ServiceDescription title="Our Service">
        <div>
          <p>
            <strong>AKI - Image Production</strong>
            <br />
            Image Retouching
          </p>
          <p>
            <strong>AKI - Sports Photography</strong>
            <br />
            Event Photography
          </p>
          <p>
            <strong>GoPro - Product Launch</strong>
            <br />
            Lower Third Motion Graphics
          </p>
          <p>
            <strong>SimScale - Gallery</strong>
            <br />
            Team Portraits
          </p>
        </div>
        <div>
          <p>
            <strong>Items produced:</strong>
          </p>
          <ul>
            <li>Photography and Retouching</li>
            <li>Motion Graphics</li>
          </ul>
        </div>
      </ServiceDescription>
    </>
  );
}
