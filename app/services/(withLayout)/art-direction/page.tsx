import ServiceHeader from "../components/service-header/ServiceHeader";
import CaseStudy from "../components/case-study/CaseStudy";
import ServiceDescription from "../components/service-description/ServiceDescription";

export default function ArtDirection() {
  return (
    <>
      <ServiceHeader
        title="Art Direction"
        description="Evoke co-ordinate and lead the creative process from ideation and concept through to final production. Making decisions about colour, typography, layout, and other aesthetic elements is our expertise. Working individually or collaboratively we ensure that the visual elements of projects, such as advertising, marketing campaigns, and branding align with the overall artistic vision and brand objectives."
      />
      <CaseStudy
        title="Case Study"
        description="GoPro MotoGP Aragon 2024"
        images={[
          {
            src: "/assets/services/gopro-motogp-aragon-2024/gopro-motogp-aragon-2024-1.png",
            alt: "Art direction",
          },
          {
            src: "/assets/services/gopro-motogp-aragon-2024/gopro-motogp-aragon-2024-2.png",
            alt: "Art direction",
          },
          {
            src: "/assets/services/gopro-motogp-aragon-2024/gopro-motogp-aragon-2024-3.png",
            alt: "Art direction",
          },
          {
            src: "/assets/services/gopro-motogp-aragon-2024/gopro-motogp-aragon-2024-4.png",
            alt: "Art direction",
          },
        ]}
      />

      <ServiceDescription title="Our Service">
        <div>
          <p>
            The brief was twofold: to align the event’s visual identity with
            GoPro’s updated corporate style, and to develop a look and feel that
            celebrated the cultural richness of the Aragón region.
          </p>
          <p>
            Inspired by the intricate, Moorish-influenced Mudéjar
            architecture—most notably seen in the Basilica of Nuestra Señora del
            Pilar in Zaragoza—we designed a bold tile pattern that became the
            foundation of the event branding.
          </p>
          <p>
            The color palette was carefully crafted to reflect both GoPro’s
            brand and the vibrancy of Aragón. We introduced the tagline
            ¡Bienvenidos!—Spanish for “Welcome!”—adding a typographic twist that
            honors authentic Spanish punctuation while standing out to an
            international audience.
          </p>
        </div>
        <div>
          <p>
            <strong>Items produced:</strong>
          </p>
          <ul>
            <li>MotoGP VIP Guest Lounge Brand Fit-out</li>
            <li>Branding of Track-side VIP viewing platform</li>
            <li>Restaurant and VIP Lounge Menus</li>
            <li>Guests Welcome and Experience Pack</li>
            <li>Invitation and Save the Date</li>
            <li>Follow-up MailChimp newsletter graphics</li>
          </ul>
        </div>
      </ServiceDescription>
    </>
  );
}
