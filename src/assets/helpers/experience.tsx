import type { Job } from '@/types';
import experienceGistAppsLogoImg from '@/assets/img/gist/gist-apps-logo.jpeg';
import experienceGistTemplate1Img from '@/assets/img/gist/gist-template-1.jpg';
import experienceGistTemplate2Img from '@/assets/img/gist/gist-template-2.jpg';
import experienceGistOrderingImg from '@/assets/img/gist/gist-ordering.jpg';
import experienceGistFlowImg from '@/assets/img/gist/gist-flow.jpeg';
import experienceGistCartImg from '@/assets/img/gist/gist-cart.jpg';
import experienceGistRulesImg from '@/assets/img/gist/gist-rules.jpg';

const experience: Job[] = [
  {
    company: 'Gist Applications',
    logo: experienceGistAppsLogoImg,
    link: 'https://gist-apps.com/',
    location: 'Victoria, BC, Canada',
    color: '#202e37',
    darkColor: '#1fbfa3', // teal from the Gist logo, readable on the dark background
    roles: [
      {
        title: 'Full-Stack Developer',
        start: 'Sept 2022',
        end: 'Present',
      },
    ],
    summary: `
      B2B e-commerce SaaS startup in the Shopify ecosystem that helps thousands of businesses sell better online. 
    `,
    responsibilities: [
      'Build customer-facing storefront widgets in React and TypeScript, used by over 4,000 Shopify merchants and millions of their customers, with accessible, responsive design that works across many storefront themes',
      "Develop merchant admin dashboards following Shopify's design system, including self-serve setup for non-technical merchants, and own features from spec to production",
      'Create and document reusable UI components in Storybook, covered by unit tests written with Jest',
      "Implement backend features, mostly in PHP and Symfony with some Node.js, that integrate with the Shopify GraphQL and REST Admin APIs to give merchants features Shopify doesn't offer natively",
      'Model data and persist merchant and storefront data with Doctrine ORM and SQL',
      'Deploy and maintain services on AWS and Cloudflare Workers, and debug production issues from backend logs',
    ],
    tags: [
      {
        text: 'React',
        icon: <i className='devicon-react-original'></i>,
      },
      {
        text: 'TypeScript',
        icon: <i className='devicon-typescript-plain'></i>,
      },
      {
        text: 'JavaScript',
        icon: <i className='devicon-javascript-plain'></i>,
      },
      {
        text: 'PHP',
        icon: <i className='devicon-php-plain'></i>,
      },
      {
        text: 'Symfony',
        icon: <i className='devicon-symfony-original'></i>,
      },
      {
        text: 'Doctrine ORM',
        icon: <i className='devicon-doctrine-plain'></i>,
      },
      {
        text: 'SQL',
        icon: <i className='devicon-azuresqldatabase-plain'></i>,
      },
      {
        text: 'GraphQL',
        icon: <i className='devicon-graphql-plain'></i>,
      },
      {
        text: 'Node.js',
        icon: <i className='devicon-nodejs-plain'></i>,
      },
      {
        text: 'AWS',
        icon: <i className='devicon-amazonwebservices-plain'></i>,
      },
      {
        text: 'Cloudflare',
        icon: <i className='devicon-cloudflare-plain'></i>,
      },
      {
        text: 'Storybook',
        icon: <i className='devicon-storybook-plain'></i>,
      },
      {
        text: 'Jest',
        icon: <i className='devicon-jest-plain'></i>,
      },
      {
        text: 'Claude',
        icon: <i className='devicon-claude-plain'></i>,
      },
      {
        text: 'Copilot',
        icon: <i className='devicon-githubcopilot-plain'></i>,
      },
    ],
    highlights: [
      {
        title: 'Template Builder',
        summary: `
          A schema-based, highly customizable template builder for the configuration of app features that includes an intuitive user interface. Implemented as a standalone npm package.
        `,
        impact: [
          "Drag and drop feature 'blocks' with near-infinite nesting of blocks and a live preview of resulting configuration",
          'Schema-based configuration allows for high flexibility and reusability across multiple apps and features',
          'Example use cases: Email templates, customer-facing forms, order invoice PDF templates',
        ],
        tags: [
          {
            text: 'React',
            icon: <i className='devicon-react-original'></i>,
          },
          {
            text: 'TypeScript',
            icon: <i className='devicon-typescript-plain'></i>
          },
          {
            text: 'Storybook',
            icon: <i className='devicon-storybook-plain'></i>,
          },
          {
            text: 'npm',
            icon: <i className='devicon-npm-original-wordmark'></i>,
          },
        ],
        images: [
          {
            src: experienceGistTemplate1Img,
            alt: 'Template builder editing a textarea field on a checkout form, beside a live order summary preview',
            caption: 'Checkout form fields editor',
          },
          {
            src: experienceGistTemplate2Img,
            alt: 'Template builder with a nested tree of rows, columns and blocks beside a live packing slip preview',
            caption: 'Packing slip template',
          },
        ],
      },
      {
        title: 'Bulk Spreadsheet Order System',
        summary: `
          A spreadsheet-based order creation system that allows merchants or their customers to efficiently create a large number of orders at the same time.
        `,
        impact: [
          'High-value feature for both merchants who save time and for our company, as merchants are charged per order created',
          'Loads real time merchant shipping rates and customization features to ensure that created orders are consistent with merchant requirements and store settings',
          'Features geographic validation, row virtualization, and safe copy/paste JSON handling',
        ],
        tags: [
          {
            text: 'React',
            icon: <i className='devicon-react-original'></i>,
          },
          {
            text: 'TypeScript',
            icon: <i className='devicon-typescript-plain'></i>
          },
          {
            text: 'PHP',
            icon: <i className='devicon-php-plain'></i>,
          },
          {
            text: 'Symfony',
            icon: <i className='devicon-symfony-original'></i>,
          },
        ],
        images: [
          {
            src: experienceGistOrderingImg,
            alt: 'Spreadsheet for creating a multi-address order, with products, gift messages and a shipping address on each row',
            caption: 'Multi-address order spreadsheet',
          },
        ],
      },
      {
        title: 'User Interfaces',
        summary: `
          A few examples of customer- and merchant-facing user interfaces implemented across different features and applications.
        `,
        impact: [
          'Bundle builder flow chart UI',
          'Multiple address cart layout',
          'Rules configuration interface',
        ],
        tags: [
          {
            text: 'React',
            icon: <i className='devicon-react-original'></i>,
          },
          {
            text: 'JavaScript',
            icon: <i className='devicon-javascript-plain'></i>,
          },
          {
            text: 'TypeScript',
            icon: <i className='devicon-typescript-plain'></i>,
          },
          {
            text: 'GraphQL',
            icon: <i className='devicon-graphql-plain'></i>,
          },
        ],
        images: [
          {
            src: experienceGistFlowImg,
            alt: 'Bundle builder flow chart of product, form, condition and collection steps branching on true or false',
            caption: 'Bundle builder flow chart',
          },
          {
            src: experienceGistCartImg,
            alt: 'Cart shipping two products to different saved addresses',
            caption: 'Multiple address cart',
          },
          {
            src: experienceGistRulesImg,
            alt: 'Rule editor that hides the Standard delivery method when the delivery-method attribute equals express',
            caption: 'Rules configuration',
          },
        ],
      },
    ],
  },
];

export { experience };
