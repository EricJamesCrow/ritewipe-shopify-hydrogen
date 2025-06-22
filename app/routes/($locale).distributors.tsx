import {defer, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {useLoaderData, type MetaFunction} from '@remix-run/react';
import {seoPayload} from '~/lib/seo.server';
import Spacer from '~/components/Spacer';
import Button from '~/components/Button';

const dealers = [
  {
    name: 'Patterson Dental',
    image:
      'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/patterson-dental-logo.webp',
    url: 'https://www.pattersondental.com/Supplies/ItemDetail/071502152',
  },
  {
    name: 'Benco Dental',
    image:
      'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/Benco-Dental-Logo.webp',
    url: 'https://shop.benco.com/Product/6663-345/ritewipe-the-handpiece-wipe-with-blue-dot-technolo',
  },
  {
    name: 'Henry Schein',
    image:
      'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/henry-schein.svg',
    url: 'https://www.henryschein.com/us-en/dental/p/handpieces/cleaners-lubricants/ritewipe-the-handpiece-wipe/1475173',
  },
  {
    name: 'Atlanta Dental',
    image:
      'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/atlanta-dental.svg',
    url: 'https://atlantadental.com/dental-supplies/product/5505121100',
  },
  {
    name: 'Burkhart Dental',
    image:
      'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/BurkhartDentalSupply-920x460-1.png',
    url: 'https://toolkit.burkhartdental.com/#/?vendorids%5B0%5D=7055',
  },
  {
    name: 'Midwest Dental',
    image:
      'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/midwest-dental-logo.svg',
    url: 'https://midwestdental.com/rite-wipe-handpiece-cleaning-wipe-pouch',
  },
  {
    name: 'Darby Dental',
    image: 'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/Darby.svg',
    url: 'https://www.darbydental.com/categories/Cleaning-and-Care/Wipes/RiteWipe-Handpiece-Wipes/5258503',
  },
  {
    name: 'DHP Supply',
    image:
      'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/DHP-Logo.png',
    url: 'https://www.dhpsupply.com/item/280-121100/RiteWipe-Handpiece-Cleaning/',
  },
  {
    name: 'Dental City',
    image:
      'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/Dental-City-Logo.png',
    url: 'https://www.dentalcity.com/product/22322/ritewipe-handpiece-cleaning-wipes',
  },
  {
    name: 'DC Dental',
    image:
      'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/dcdental_logo.png',
    url: 'https://www.dcdental.com/RiteWipe-Handpiece-Wipe-121100_2?quantity=1',
  },
  {
    name: 'Goetze Dental',
    image:
      'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/Goetze-Dental-logo.png',
    url: 'https://shop.goetzedental.com/ritewipe-the-handpiece-wipe-5x7-rw-121100-100pk',
  },
  {
    name: 'Safco Dental Supply',
    image:
      'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/safco-logo-final.png',
    url: 'https://www.safcodental.com/catalog/handpieces/handpiece-lubricants/ritewipe-handpiece-wipe',
  },
  {
    name: 'Crazy Dental Prices',
    image:
      'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/CDPlogo-1.png?v=1750423537',
    url: 'https://www.crazydentalprices.com/RiteWipe-Handpiece-Wipe-121100_2',
  },
  {
    name: 'PureLife',
    image:
      'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/purelife-logo.jpg',
    url: 'https://www.purelifedental.com/product/ritewipe-llc/ritewipe-handpiece-wipes.html',
  },
  {
    name: 'Nashville Dental',
    image:
      'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/ndi-logo.png',
    url: 'https://shop.nashvilledental.com/default.aspx?page=item%20detail&itemcode=5887-121100',
  },
  {
    name: 'Optimus Dental',
    image:
      'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/optimus-dental.webp',
    url: 'https://optimusdentalsupply.com/handpieces/ritewipe-handpiece-wipes-pre-sterilization-removes-99-99-of-blood-and-bacteria-5x7-100-pk/',
  },
];

export const meta: MetaFunction<typeof loader> = ({data}) => {
  // Create preload links for all dealer images
  const imagePreloads = dealers.map((dealer) => ({
    tagName: 'link' as const,
    rel: 'preload',
    as: 'image',
    href: dealer.image,
    type: dealer.image.endsWith('.webp')
      ? 'image/webp'
      : dealer.image.endsWith('.svg')
      ? 'image/svg+xml'
      : dealer.image.endsWith('.png')
      ? 'image/png'
      : 'image/jpeg',
  }));

  return imagePreloads;
};

export async function loader({
  context: {env, withCache, storefront},
}: LoaderFunctionArgs) {
  const seo = seoPayload.purchaseOptions();

  return defer({seo});
}

interface PartnerCardProps {
  name: string;
  image: string;
  url: string;
}

function PartnerCard({name, image, url}: PartnerCardProps) {
  const handleClick = () => {
    // Push event to dataLayer for Google Tag Manager
    if (typeof window !== 'undefined' && window.dataLayer) {
      window.dataLayer.push({
        event: 'dealer_clicked',
        dealer_name: name,
        dealer_url: url,
      });
      console.log('Dealer Click Event Sent:', {
        dealer_name: name,
        dealer_url: url,
      });
    }
  };

  return (
    <div className="rounded-[10px] border border-[#CBD5E1] bg-white w-full max-w-[450px] h-[240px] flex flex-col justify-between items-center py-5">
      <div className="w-full max-w-[300px] h-[100px] flex justify-center items-center mb-2.5 px-10">
        <img
          src={image}
          alt={name}
          className="max-w-full max-h-full object-contain"
        />
      </div>
      <Button
        variant="primary"
        size="small"
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className="rounded-md bg-[#0047AB] text-white py-2.5 px-5 text-base text-center hover:bg-[#003580] transition-colors duration-200 font-helvetica"
      >
        Purchase Now
      </Button>
    </div>
  );
}

export default function PurchaseOptions() {
  // const {sanityContent} = useLoaderData<typeof loader>();

  return (
    <div className="bg-white">
      <div className="container mx-auto px-4 py-12 max-w-7xl">
        <h1 className="text-4xl font-light font-montserrat text-ritewipe-primary text-center mb-12">
          Purchase RiteWipe from Our Authorized Partners
        </h1>

        <div className="flex justify-center items-center">
          <div className="grid gap-10 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 justify-center w-full">
            {dealers.map((dealer) => (
              <div key={dealer.name} className="flex justify-center">
                <PartnerCard
                  name={dealer.name}
                  image={dealer.image}
                  url={dealer.url}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      <Spacer height={60} />

      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex justify-center">
          <img
            src="https://cdn.shopify.com/s/files/1/0934/3519/9809/files/Carton-Large-3840_90.webp"
            alt="RiteWipe Product Box"
            className="max-w-[680px] h-auto"
          />
        </div>
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-600 font-helvetica">
            <strong>Item #121100:</strong> 100 wipes per pouch, 5" x 7" wipe
            size, 12 pouches per carton, 2 year shelf life
          </p>
        </div>
      </div>

      <Spacer height={60} />
    </div>
  );
}
