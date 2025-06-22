import {defer, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {useLoaderData, type MetaFunction} from '@remix-run/react';
import {useEffect} from 'react';
import {seoPayload} from '~/lib/seo.server';
import Spacer from '~/components/Spacer';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  const preloadImages = [
    'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/Carton-Large-3840_90.webp?v=1750570890',
  ];

  const preloadLinks = preloadImages.map((url) => ({
    tagName: 'link',
    rel: 'preload',
    as: 'image',
    href: url,
  }));

  return [
    {title: 'Launch Promotion | RiteWipe'},
    {
      name: 'description',
      content:
        'Take advantage of our special launch promotion! Buy 3 RiteWipe pouches, get 2 free.',
    },
    ...preloadLinks,
  ];
};

export async function loader({
  context: {env, withCache, storefront, sanity},
}: LoaderFunctionArgs) {
  const seo = seoPayload.promotionRedemption();
  return defer({seo});
}

export default function PromotionRedemption() {
  const {seo} = useLoaderData<typeof loader>();

  useEffect(() => {
    // Load HubSpot script
    const script = document.createElement('script');
    script.src = '//js.hsforms.net/forms/embed/v2.js';
    script.charset = 'utf-8';
    script.type = 'text/javascript';
    script.async = true;

    script.onload = () => {
      // Create form once script is loaded
      if (window.hbspt) {
        window.hbspt.forms.create({
          region: 'na1',
          portalId: '46127164',
          formId: 'c1d7b423-3208-4a5b-858d-cc32bdd6b307',
          target: '#hubspot-form-container',
          onFormSubmit: function ($form: any) {
            const formData: any = {};
            $form.serializeArray().forEach(function (field: any) {
              formData[field.name] = field.value;
            });
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({
              event: 'promotion_redemption_submitted',
              formData: formData,
            });
            console.log(
              'Promotion Redemption Form data pushed to dataLayer:',
              formData,
            );
          },
        });
      }
    };

    document.body.appendChild(script);

    // Cleanup
    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
    };
  }, []);

  return (
    <div className="bg-white">
      <Spacer height={60} />

      <div className="container mx-auto px-4 max-w-[1300px]">
        <div className="text-center mb-8 text-ritewipe-primary">
          <h1 className="text-4xl font-light font-montserrat mb-4">
            Take Advantage of Our Launch Promotion!
          </h1>
          <p className="text-lg mb-8 font-bold mx-auto">
            To introduce RiteWipe™ handpiece cleaning wipes, we are excited to
            offer a special promotion! Buy 3, get 2 free. This promotion will
            set you up for success with your pre-sterilization cleaning and
            prolonging the life of your handpieces.
          </p>
        </div>

        {/* Product Image */}
        <div className="flex justify-center mb-8">
          <img
            src="https://cdn.shopify.com/s/files/1/0934/3519/9809/files/Carton-Large-3840_90.webp?v=1750570890"
            alt="RiteWipe product packaging showcasing enhanced cleaning with Blue Dot Technology, featuring a pack of wipes and the box displaying the product logo and details."
            className="max-w-full h-auto"
            style={{maxWidth: '768px'}}
          />
        </div>

        {/* Promotion Heading */}
        <h2 className="text-4xl font-bold font-montserrat text-ritewipe-primary text-center mb-12">
          Buy 3 pouches, Get 2 pouches free!
        </h2>

        {/* HubSpot Form Container */}
        <div id="hubspot-form-container" className="mb-16"></div>
      </div>

      <Spacer height={60} />
    </div>
  );
}
