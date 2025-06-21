import type {THeader} from './header';

export const navigationData: THeader = {
  pages: [
    {name: 'Why RiteWipe', href: 'why-ritewipe'},
    {name: 'Resources', href: 'resources'},
    {name: 'Distributors', href: 'distributors'},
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
          id: 'handpiece-care',
          name: 'Handpiece Care',
          items: [
            {name: 'The Handpiece Wipe', href: 'the-handpiece-wipe'},
            {name: 'Handpiece Lubricants', href: 'handpiece-lubricants'},
            {name: 'Maintenance Kits', href: 'maintenance-kits'},
          ],
        },
        {
          id: 'surface-disinfection',
          name: 'Surface Disinfection',
          items: [
            {name: 'Surface Wipes', href: 'surface-wipes'},
            {name: 'Spray Disinfectants', href: 'spray-disinfectants'},
            {name: 'EPA Registered Products', href: 'epa-registered'},
          ],
        },
        {
          id: 'infection-control',
          name: 'Infection Control',
          items: [
            {name: 'Barrier Protection', href: 'barrier-protection'},
            {name: 'Personal Protective Equipment', href: 'ppe'},
            {name: 'Sterilization Products', href: 'sterilization'},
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
    {
      id: 'solutions',
      name: 'Solutions',
      sections: [
        {
          id: 'by-industry',
          name: 'By Industry',
          items: [
            {name: 'Dental Practices', href: 'dental-practices'},
            {name: 'Medical Facilities', href: 'medical-facilities'},
            {name: 'Veterinary Clinics', href: 'veterinary-clinics'},
            {name: 'Laboratories', href: 'laboratories'},
          ],
        },
        {
          id: 'by-need',
          name: 'By Need',
          items: [
            {name: 'Equipment Maintenance', href: 'equipment-maintenance'},
            {name: 'Compliance Solutions', href: 'compliance-solutions'},
            {name: 'Cost Optimization', href: 'cost-optimization'},
            {name: 'Workflow Efficiency', href: 'workflow-efficiency'},
          ],
        },
        {
          id: 'programs',
          name: 'Programs',
          items: [
            {name: 'Auto-Ship Program', href: 'auto-ship'},
            {name: 'Volume Discounts', href: 'volume-discounts'},
            {name: 'Professional Training', href: 'training'},
            {name: 'ROI Calculator', href: 'roi-calculator'},
          ],
        },
      ],
      featured: [
        {
          name: 'Dental Practice Solutions',
          href: 'dental-solutions',
          imageSrc:
            'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/dental-solutions-featured.jpg',
          imageAlt: 'Complete infection control solutions for dental practices',
        },
        {
          name: 'Auto-Ship Program',
          href: 'auto-ship',
          imageSrc:
            'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/auto-ship-featured.jpg',
          imageAlt: 'Save time and money with auto-ship subscriptions',
        },
      ],
    },
  ],
};
