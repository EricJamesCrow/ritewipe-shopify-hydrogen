import {defer, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {useLoaderData, type MetaFunction} from '@remix-run/react';
import {useEffect} from 'react';
import {seoPayload} from '~/lib/seo.server';
import Spacer from '~/components/Spacer';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  return [
    {title: 'Join Our Mailing List | RiteWipe'},
    {
      name: 'description',
      content:
        'Sign up for the RiteWipe newsletter to receive exclusive updates on dental care innovations, special offers, and product news.',
    },
  ];
};

export async function loader({
  context: {env, withCache, storefront, sanity},
}: LoaderFunctionArgs) {
  const seo = seoPayload.mailingList();
  return defer({seo});
}

export default function MailingList() {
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
          formId: 'd50a61f8-fddb-4e7f-8d62-beeecd0ba978',
          target: '#hubspot-form-container',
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

      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-light font-montserrat text-ritewipe-primary mb-4">
            Join Our RiteWipe Circle!
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            Sign up to receive exclusive updates on the latest innovations in dental care, special offers, and product news.
          </p>
        </div>

        {/* HubSpot Form Container */}
        <div id="hubspot-form-container" className="mb-16"></div>
      </div>

      <Spacer height={60} />
    </div>
  );
}
