export interface Dealer {
  name: string;
  image: string;
  url: string;
  slug: string;
}

export const dealers: Dealer[] = [
  {
    name: 'Patterson Dental',
    slug: 'patterson',
    image:
      'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/patterson-dental-logo.webp',
    url: 'https://www.pattersondental.com/Supplies/ItemDetail/071502152',
  },
  {
    name: 'Benco Dental',
    slug: 'benco',
    image:
      'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/Benco-Dental-Logo.webp',
    url: 'https://shop.benco.com/Product/6663-345/ritewipe-the-handpiece-wipe-with-blue-dot-technolo',
  },
  {
    name: 'Henry Schein',
    slug: 'henry-schein',
    image:
      'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/henry-schein.svg',
    url: 'https://www.henryschein.com/us-en/dental/p/handpieces/cleaners-lubricants/ritewipe-the-handpiece-wipe/1475173',
  },
  {
    name: 'Atlanta Dental',
    slug: 'atlanta-dental',
    image:
      'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/atlanta-dental.svg',
    url: 'https://atlantadental.com/dental-supplies/product/5505121100',
  },
  {
    name: 'Burkhart Dental',
    slug: 'burkhart',
    image:
      'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/BurkhartDentalSupply-920x460-1.png',
    url: 'https://toolkit.burkhartdental.com/#/?vendorids%5B0%5D=7055',
  },
  {
    name: 'Midwest Dental',
    slug: 'midwest-dental',
    image:
      'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/midwest-dental-logo.svg',
    url: 'https://midwestdental.com/rite-wipe-handpiece-cleaning-wipe-pouch',
  },
  {
    name: 'Darby Dental',
    slug: 'darby-dental',
    image: 'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/Darby.svg',
    url: 'https://www.darbydental.com/categories/Cleaning-and-Care/Wipes/RiteWipe-Handpiece-Wipes/5258503',
  },
  {
    name: 'DHP Supply',
    slug: 'dhp-supply',
    image:
      'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/DHP-Logo.png',
    url: 'https://www.dhpsupply.com/item/280-121100/RiteWipe-Handpiece-Cleaning/',
  },
  {
    name: 'Dental City',
    slug: 'dental-city',
    image:
      'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/Dental-City-Logo.png',
    url: 'https://www.dentalcity.com/product/22322/ritewipe-handpiece-cleaning-wipes',
  },
  {
    name: 'DC Dental',
    slug: 'dc-dental',
    image:
      'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/dcdental_logo.png',
    url: 'https://www.dcdental.com/RiteWipe-Handpiece-Wipe-121100_2?quantity=1',
  },
  {
    name: 'Goetze Dental',
    slug: 'goetze-dental',
    image:
      'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/Goetze-Dental-logo.png',
    url: 'https://shop.goetzedental.com/ritewipe-the-handpiece-wipe-5x7-rw-121100-100pk',
  },
  {
    name: 'Safco Dental Supply',
    slug: 'safco-dental-supply',
    image:
      'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/safco-logo-final.png',
    url: 'https://www.safcodental.com/catalog/handpieces/handpiece-lubricants/ritewipe-handpiece-wipe',
  },
  {
    name: 'Crazy Dental Prices',
    slug: 'crazy-dental-prices',
    image:
      'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/CDPlogo-1.png?v=1750423537',
    url: 'https://www.crazydentalprices.com/RiteWipe-Handpiece-Wipe-121100_2',
  },
  {
    name: 'PureLife',
    slug: 'purelife',
    image:
      'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/purelife-logo.jpg',
    url: 'https://www.purelifedental.com/product/ritewipe-llc/ritewipe-handpiece-wipes.html',
  },
  {
    name: 'Nashville Dental',
    slug: 'nashville-dental',
    image:
      'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/ndi-logo.png',
    url: 'https://shop.nashvilledental.com/default.aspx?page=item%20detail&itemcode=5887-121100',
  },
  {
    name: 'Optimus Dental',
    slug: 'optimus-dental',
    image:
      'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/optimus-dental.webp',
    url: 'https://optimusdentalsupply.com/handpieces/ritewipe-handpiece-wipes-pre-sterilization-removes-99-99-of-blood-and-bacteria-5x7-100-pk/',
  },
];

export function getDealerBySlug(slug: string): Dealer | undefined {
  return dealers.find(dealer => dealer.slug === slug);
}
