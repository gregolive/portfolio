import { Code, AnimatedSection } from '@/components/styled/Styled';
import SocialLinks from '@/components/links/Links';

const Bio = () => {
  const bioText = `
    I started coding almost 10 years ago, and since 2022 I've been building e-commerce SaaS apps in the Shopify ecosystem.
    My focus is frontend: the React and TypeScript storefront widgets and merchant dashboards used by over 4,000 Shopify merchants,
    with PHP, Symfony, and Node.js on the backend. I'm curious, love improving my skills, and enjoy the creative side of building tools people actually use.
    I'm always happy to connect and share ideas!
  `;

  return (
    <AnimatedSection id='bio' className='bio'>
      <div className='section-description'>
        <Code className='h2' content={<h2>Hello world!</h2>} />
        <Code className='p' content={<p>{bioText}</p>} />
      </div>
      <SocialLinks email={true} />
    </AnimatedSection>
  );
};

export default Bio;
