import {defer, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {useLoaderData, type MetaFunction} from '@remix-run/react';
import {seoPayload} from '~/lib/seo.server';
import Spacer from '~/components/Spacer';
import PartnerCard from '~/components/PartnerCard';
import {dealers} from '~/data/dealers';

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
  const seo = seoPayload.distributors();

  return defer({seo});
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
