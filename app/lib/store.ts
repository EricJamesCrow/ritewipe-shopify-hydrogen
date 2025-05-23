export type Store = {
  name: string;
  address: string;
  hours: string;
  phone: string;
  image: string;
  alt: string;
  mapLink: string;
};

export const stores: Store[] = [
  {
    name: 'Capitola Flagship Store',
    address: '117 Capitola Ave., Capitola, CA 95010',
    hours: 'Monday - Friday 11AM - 6PM',
    phone: '(831) 515-7330',
    image:
      'https://cdn.shopify.com/s/files/1/0715/4991/files/capitola-flagship-store.webp?v=1711648429',
    alt: 'Image of Capitola Storefront',
    mapLink: 'https://maps.app.goo.gl/scCQQgxAPjhyzakv6',
  },
  {
    name: 'Carmel Shop',
    address: 'SE Corner of Ocean Ave. & Lincoln, Carmel-by-the-Sea, CA 93921',
    hours: 'Monday - Friday 11AM - 6PM',
    phone: '(831) 293-8026',
    image:
      'https://cdn.shopify.com/s/files/1/0715/4991/files/carmel-store.webp?v=1711648429',
    alt: 'Image of Carmel Storefront',
    mapLink: 'https://maps.app.goo.gl/UgvT1hTkpPxMwGiv9',
  },
  {
    name: 'Los Gatos Shop',
    address: '11 1/2 N. Santa Cruz Ave. Los Gatos, CA 95030',
    hours: 'Monday - Friday 11AM - 6PM',
    phone: '(408) 354-2202',
    image:
      'https://cdn.shopify.com/s/files/1/0715/4991/files/los-gatos-store.webp?v=1711648428',
    alt: 'Image of Los Gatos Storefront',
    mapLink: 'https://maps.app.goo.gl/sXtQidVjsRdyC1vs9',
  },
];
