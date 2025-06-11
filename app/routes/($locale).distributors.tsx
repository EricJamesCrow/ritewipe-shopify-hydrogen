import {defer, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {useLoaderData, type MetaFunction} from '@remix-run/react';
import {seoPayload} from '~/lib/seo.server';
import Spacer from '~/components/Spacer';
import Button from '~/components/Button';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  return [];
};

export async function loader({
  context: {env, withCache, storefront, sanity},
}: LoaderFunctionArgs) {
  const query = `
    {
      "purchaseOptions": *[_type == "purchaseOptions"][0]{
        title,
        hero {
          title,
          description,
          link {
            reference -> {
              store {
                slug {
                  current
                }
              }
            }
          },
          media[] {
            ...,
            asset ->,
            alt
          },
          mobileImage {
            asset -> {
              url
            },
            alt
          },
        }
      }
    }
  `;
  const params = {id: 'purchaseOptions'};
  const sanityContent = await sanity.loadQuery(query, params);

  const seo = seoPayload.purchaseOptions();

  return defer({seo, sanityContent});
}

const dealers = [
  {
    name: 'Patterson Dental',
    image:
      'https://ritewipe.com/wp-content/uploads/2024/09/patterson-dental-logo.webp',
    url: 'https://www.pattersondental.com/Supplies/ItemDetail/071502152',
  },
  {
    name: 'Dental City',
    image:
      'https://ritewipe.com/wp-content/uploads/2024/09/Dental-City-Logo.png',
    url: 'https://www.dentalcity.com/product/22322/ritewipe-handpiece-cleaning-wipes',
  },
  {
    name: 'Henry Schein',
    image: 'https://ritewipe.com/wp-content/uploads/2024/09/henry-schein.svg',
    url: 'https://www.henryschein.com/us-en/dental/p/handpieces/cleaners-lubricants/ritewipe-the-handpiece-wipe/1475173',
  },
  {
    name: 'Benco Dental',
    image:
      'https://ritewipe.com/wp-content/uploads/2024/09/Benco-Dental-Logo.webp',
    url: 'https://shop.benco.com/Product/6663-345/ritewipe-the-handpiece-wipe-with-blue-dot-technolo',
  },
  {
    name: 'Burkhart Dental',
    image:
      'https://ritewipe.com/wp-content/uploads/2024/10/BurkhartDentalSupply-920x460-1.png',
    url: 'https://toolkit.burkhartdental.com/#/?vendorids%5B0%5D=7055',
  },
  {
    name: 'Midwest Dental',
    image:
      'https://ritewipe.com/wp-content/uploads/2024/11/midwest-dental-logo.svg',
    url: 'https://midwestdental.com/rite-wipe-handpiece-cleaning-wipe-pouch',
  },
  {
    name: 'Atlanta Dental',
    image: 'https://ritewipe.com/wp-content/uploads/2024/11/atlanta-dental.svg',
    url: 'https://atlantadental.com/dental-supplies/product/5505121100',
  },
  {
    name: 'Optimus Dental',
    image:
      'https://ritewipe.com/wp-content/uploads/2024/11/optimus-dental.webp',
    url: 'https://optimusdentalsupply.com/handpieces/ritewipe-handpiece-wipes-pre-sterilization-removes-99-99-of-blood-and-bacteria-5x7-100-pk/',
  },
  {
    name: 'DHP Supply',
    image:
      'https://ritewipe.com/wp-content/uploads/2024/12/DHP-Logo-Phone-Web_-Blue-@-Bottom.png',
    url: 'https://www.dhpsupply.com/item/280-121100/RiteWipe-Handpiece-Cleaning/',
  },
  {
    name: 'DC Dental',
    image: 'https://ritewipe.com/wp-content/uploads/2024/11/dcdental_logo.png',
    url: 'https://www.dcdental.com/RiteWipe-Handpiece-Wipe-121100_2?quantity=1',
  },
  {
    name: 'Goetze Dental',
    image:
      'https://ritewipe.com/wp-content/uploads/2024/11/Goetze-Dental-logo.png',
    url: 'https://shop.goetzedental.com/ritewipe-the-handpiece-wipe-5x7-rw-121100-100pk',
  },
  {
    name: 'Safco Dental Supply',
    image:
      'https://ritewipe.com/wp-content/uploads/2025/02/safco-logo-final.png',
    url: 'https://www.safcodental.com/catalog/handpieces/handpiece-lubricants/ritewipe-handpiece-wipe',
  },
  {
    name: 'Nashville Dental',
    image: 'https://ritewipe.com/wp-content/uploads/2025/02/ndi-logo.png',
    url: 'https://shop.nashvilledental.com/default.aspx?page=item%20detail&itemcode=5887-121100',
  },
  {
    name: 'PureLife',
    image: 'https://ritewipe.com/wp-content/uploads/2025/02/purelife-logo.jpg',
    url: 'https://www.purelifedental.com/product/ritewipe-llc/ritewipe-handpiece-wipes.html',
  },
  {
    name: 'Crazy Dental Prices',
    image: 'https://ritewipe.com/wp-content/uploads/2025/02/CDPlogo-1.png',
    url: 'https://www.crazydentalprices.com/RiteWipe-Handpiece-Wipe-121100_2',
  },
  {
    name: 'Darby Dental',
    image: 'https://ritewipe.com/wp-content/uploads/2025/06/Darby.svg',
    url: 'https://www.darbydental.com/categories/Cleaning-and-Care/Wipes/RiteWipe-Handpiece-Wipes/5258503',
  },
];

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
        size="medium"
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className="dealer-link w-[80%] rounded-md bg-[#0047AB] text-white py-2.5 px-5 text-base text-center hover:bg-[#003580] transition-colors duration-200 font-helvetica"
      >
        Purchase Now
      </Button>
    </div>
  );
}

export default function PurchaseOptions() {
  const {sanityContent} = useLoaderData<typeof loader>();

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
            src="https://ritewipe.com/wp-content/uploads/2024/08/Carton-Large-3840_90.webp"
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
