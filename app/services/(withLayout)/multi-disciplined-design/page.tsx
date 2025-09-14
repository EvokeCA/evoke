import ServiceHeader from "../components/service-header/ServiceHeader";
import CaseStudy from "../components/case-study/CaseStudy";
import ServiceDescription from "../components/service-description/ServiceDescription";

export default function ArtDirection() {
  return (
    <>
      <ServiceHeader
        title="Multi-Disciplined Design"
        description="With extensive experience across diverse design disciplines, we thrive on solving complex creative challenges. From graphic and digital design to branding, merchandise, product design, packaging, motion graphics, large format and vehicle Graphics, and branded environments—we bring a multidisciplinary lens to every project. Our versatility helps bring clarity and impact to every brand interaction."
      />
      <CaseStudy
        title="Case Study"
        description="Fire Systems Products"
        images={[
          {
            src: "/assets/services/fire-systems/fire-systems-1.png",
            alt: "Art direction",
          },
          {
            src: "/assets/services/fire-systems/fire-systems-2.png",
            alt: "Art direction",
          },
          {
            src: "/assets/services/fire-systems/fire-systems-3.png",
            alt: "Art direction",
          },
          {
            src: "/assets/services/fire-systems/fire-systems-4.png",
            alt: "Art direction",
          },
        ]}
      />

      <ServiceDescription title="Our Service">
        <div>
          <p>
            Fire System Products has been reshaping the fire protection
            industry—and Evoke has partnered with them since day one. From
            branding and visual identity to websites, campaigns, presentations,
            advertising, exhibitions, and vehicle graphics, the brand has grown
            through a unified, strategic presence across every touchpoint. This
            ongoing collaboration is built on a shared commitment to innovation,
            clarity, and bold creative execution.
          </p>
        </div>
        <div>
          <p>
            <strong>Items produced:</strong>
          </p>
          <ul>
            <li>Logo and Visual Language</li>
            <li>Exhibition Stand - Fire Australia</li>
            <li>Website and MailChimp Campaigns</li>
            <li>Vehicle Graphics</li>
          </ul>
        </div>
      </ServiceDescription>
    </>
  );
}
