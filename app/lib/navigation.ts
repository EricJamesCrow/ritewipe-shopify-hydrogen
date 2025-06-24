import type {THeader} from './header';

export const navigationData: THeader = {
  pages: [
    {name: 'Why RiteWipe', href: 'why-ritewipe'},
    {name: 'Distributors', href: 'distributors'},
    {name: 'Purchase Now', href: 'products/the-handpiece-wipe'},
  ],
  // Resources
  //  - Resources
  // - Quality Assurance
  // - News
  // - FAQ
  // - Request a Sample
  categories: [
    {
      id: 'resources',
      name: 'Resources',
      sections: [
        {
          id: 'featured',
          name: 'Featured',
          items: [
            {name: 'Resource Center', href: 'resources'},
            {name: 'ROI Calculator', href: 'roi'},
            {name: 'Quality Assurance', href: 'quality-assurance'},
            // {name: 'News', href: 'blogs/news'},
            {name: 'FAQ', href: 'faq'},
            {name: 'Request a Sample', href: 'sample'},
          ],
        },
        // {
        //   id: 'infection-control',
        //   name: 'Infection Control',
        //   items: [
        //     {name: 'Barrier Protection', href: 'barrier-protection'},
        //     {name: 'Personal Protective Equipment', href: 'ppe'},
        //     {name: 'Sterilization Products', href: 'sterilization'},
        //   ],
        // },
        // {
        //   id: 'promotions',
        //   name: 'Promotions',
        //   items: [
        //     {name: 'Promotion Redemptions', href: 'promotion-redemption'},
        //   ],
        // },
      ],
      featured: [
        {
          name: 'The Handpiece Wipe',
          href: 'the-handpiece-wipe',
          imageSrc:
            'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/handpiece-wipe-featured.jpg',
          imageAlt:
            'Professional handpiece cleaning wipes for dental equipment',
        },
        {
          name: 'Surface Disinfection Bundle',
          href: 'surface-bundle',
          imageSrc:
            'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/surface-bundle-featured.jpg',
          imageAlt: 'Complete surface disinfection solution bundle',
        },
      ],
    },
  ],
};
