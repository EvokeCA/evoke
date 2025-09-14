import ServiceHeader from "../components/service-header/ServiceHeader";
import CaseStudy from "../components/case-study/CaseStudy";
import ServiceDescription from "../components/service-description/ServiceDescription";

export default function ArtDirection() {
  return (
    <>
      <ServiceHeader
        title="Project Management + Realisation"
        description="Evoke provides expert guidance in planning, coordinating, and executing projects involving printed materials and branded merchandise. With a proven track record across diverse initiatives, services include research, material sourcing, timeline and budget management, procurement, and vendor coordination. Every project is delivered with precision—on time, on budget, and tailored to meet specific brand and business needs."
      />
      <CaseStudy
        title="Sample Projects"
        description="Various Project Management and Realisation Projects"
        images={[
          {
            src: "/assets/services/project-management/project-management-1.png",
            alt: "Art direction",
          },
          {
            src: "/assets/services/project-management/project-management-2.png",
            alt: "Art direction",
          },
          {
            src: "/assets/services/project-management/project-management-3.png",
            alt: "Art direction",
          },
          {
            src: "/assets/services/project-management/project-management-4.png",
            alt: "Art direction",
          },
        ]}
      />

      <ServiceDescription title="Our Service">
        <div>
          <p>
            Evoke leads the end-to-end delivery of diverse, design-driven
            projects—turning ideas into tangible outcomes. From custom team wear
            and branded merchandise to sustainably produced corporate awards and
            trophies, we bring concepts to life through thoughtful design
            collaboration, ethical sourcing, and global delivery. Our expertise
            also extends to sourcing unique printed materials—like custom
            kitchen benchtops — for immersive branded events. Whether
            you&apos;re launching a new brand or elevating an existing one, we
            support every step, from logo creation and product development to
            bespoke packaging that tells your story.
          </p>
        </div>
        <div>
          <p>
            <strong>Items produced:</strong>
          </p>
          <ul>
            <li>Motocross Jersey and Hockey Jersey</li>
            <li>
              Resin and Reclaimed wooden trophy. Includes recycled paper
              packaging
            </li>
            <li>Biodegradable benchtop branding for Swiss chocolate classes</li>
            <li>Logo, product development and realisation</li>
          </ul>
        </div>
      </ServiceDescription>
    </>
  );
}
