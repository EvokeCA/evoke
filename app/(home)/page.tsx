import ActionBar from "../components/ActionBar/ActionBar";
import Block from "../components/Block/Block";
import BlockLayout from "../components/BlockLayout/BlockLayout";
import TextBlock from "../components/TextBlock/TextBlock";
import HeroVideo from "./components/HeroVideo/HeroVideo";

export default function Home() {
  return (
    <div>
      <HeroVideo />
      <TextBlock>
        <p>
          To <strong>EVOKE</strong> is to bring forth a particular feeling,
          memory, reaction, or response, often through some form of stimulus
          such as words, images, sounds, and experiences. It’s about eliciting a
          response or creating a sense of something, whether it’s an emotion, a
          thought, or a sensation. As a creative agency it is our mission to
          create meaningful connections between people and brands.
        </p>
      </TextBlock>
      <ActionBar
        title="Move with purpose"
        buttonText="Get started"
        link="/contact"
      />
      <BlockLayout>
        <Block
          title="Art Direction"
          image="/assets/home/art-direction.jpg"
          descriptionTitle="Art Direction"
          descriptionText="We co-ordinate and lead the creative process from ideation and concept through to the production phase. Making decisions about colour, typography, layout, and other aesthetic elements is our expertise.Working individually or collaboratively we ensure that the visual elements of projects, such as advertising, marketing campaigns, branding or graphic design, align with the overall artistic vision and brand objectives."
          descriptionPosition="bottomRight"
          href="/services/art-direction"
          tint="#797D62"
        />
        <Block
          title="Multi-Disciplined Design"
          image="/assets/home/multi-disciplined.jpg"
          descriptionTitle="Multi-Disciplined Design"
          descriptionText="As designers with extensive experience across various design fields, we are equipped to tackle a wide range of creative challenges. Our expertise spans Graphic Design, Web UX/UI Design, Branding, Merchandise, Product Design, Packaging, Motion Graphics, Large Format and Vehicle Graphics, as well as Spatial Design. This versatility allows us to bring a holistic approach to problem-solving, ensuring consistent messaging and a unified vision across all touchpoints."
          descriptionPosition="bottomRight"
          href="/services/multi-disciplined-design"
          tint="#D08C60"
        />
        <Block
          title="Project Management + Realisation"
          image="/assets/home/project-management.jpg"
          descriptionTitle="Project Management + Realisation"
          descriptionText="We offer expert consultation and oversight in the planning, coordination, and execution of projects involving printed materials and branded merchandise. With experience on a wide range of diverse projects, we are skilled in conducting research, sourcing materials, managing timelines, procurement, budgets, vendor relationships, and resources. Our approach ensures the timely delivery of high-quality products, tailored to meet your specific needs."
          descriptionPosition="bottomLeft"
          href="/services/project-management"
          tint="#9B9B7A"
        />
        <Block
          title="Campaigns"
          image="/assets/home/advertising.jpg"
          descriptionTitle="Advertising + Marketing Campaigns"
          descriptionText="We work closely with clients to provide innovative concept ideation and development. As experienced researchers, we are deeply committed to understanding our clients' goals and delivering detailed, tailored solutions. We support campaigns through strategic branding, graphic design, content creation, digital  and large format advertising, and copywriting. By listening and understanding our clients' needs, we craft original, thoughtful work that drives results."
          descriptionPosition="topRight"
          href="/services/advertising"
          tint="#997B66"
        />
        <Block
          title="Digital Solutions"
          image="/assets/home/digital-image.jpg"
          descriptionTitle="Digital Solutions"
          descriptionText="We create tailored web-based solutions across various platforms, from straightforward WordPress blogs to fast, SEO-optimised React websites. Additionally, we enhance our clients' digital marketing efforts with newsletters. Using MailChimp's easy-to-use interface and comprehensive analytics, we empower our clients to effectively reach their audience, increase engagement, and build lasting customer relationships through targeted, personalised email campaigns."
          descriptionPosition="topRight"
          href="/services/digital-solutions"
          tint="#F1DCA7"
        />
        <Block
          title="Image Production"
          image="/assets/home/video-production.jpg"
          descriptionTitle="Photo + VideoProduction"
          descriptionText="We provide comprehensive photo and video services customised to meet our clients' specific needs, whether for social media, educational content, campaigns, or other purposes. Our offerings include direction, research, photography, post-production colour correction, and retouching. We also offer concept development, videography, editing, and motion graphics. We work collaboratively with specialists to ensure every project is aligned with our vision and objectives."
          descriptionPosition="topLeft"
          href="/services/image-production"
          tint="#B59E8A"
        />
      </BlockLayout>
      <ActionBar
        title="Got a project in mind"
        buttonText="Talk to us"
        link="/contact"
      />
    </div>
  );
}
