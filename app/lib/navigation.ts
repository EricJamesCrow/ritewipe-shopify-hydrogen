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
          id: 'instructions-for-use',
          name: 'Instructions For Use',
          items: [
            {
              name: 'RiteWipe Quick Guide',
              href: 'https://ritewipe.com/wp-content/uploads/2024/12/RiteWipe-Quick-Guide-REV-1.8.pdf',
            },
            {
              name: 'RiteWipe IFU Full Version',
              href: 'https://ritewipe.com/wp-content/uploads/2024/07/RiteWipe-IFU-Full-Version.pdf',
            },
          ],
        },
        {
          id: 'safety-data-sheet',
          name: 'Safety Data Sheet',
          items: [
            {
              name: 'RiteWipe SDS English',
              href: 'https://ritewipe.com/wp-content/uploads/2024/12/RiteWipe-Quick-Guide-REV-1.8.pdf',
            },
            {
              name: 'RiteWipe SDS French-Canadian',
              href: 'https://ritewipe.com/wp-content/uploads/2024/07/RiteWipe-IFU-Full-Version.pdf',
            },
            {
              name: 'RiteWipe SDS Spanish',
              href: 'https://ritewipe.com/wp-content/uploads/2024/07/RiteWipe-IFU-Full-Version.pdf',
            },
          ],
        },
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
