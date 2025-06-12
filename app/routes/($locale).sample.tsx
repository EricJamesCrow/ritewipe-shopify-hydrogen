import {defer, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {useLoaderData, type MetaFunction} from '@remix-run/react';
import {useEffect} from 'react';
import Spacer from '~/components/Spacer';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  return [
    {title: 'Request a Sample | RiteWipe'},
    {
      name: 'description',
      content:
        'Request a free sample of RiteWipe handpiece cleaning wipes with Blue Dot Technology.',
    },
  ];
};

export async function loader({
  context: {env, withCache, storefront, sanity},
}: LoaderFunctionArgs) {
  const seo = {
    title: 'Request a Sample | RiteWipe',
    description:
      'Request a free sample of RiteWipe handpiece cleaning wipes with Blue Dot Technology.',
  };

  return defer({seo});
}

export default function Sample() {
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
          portalId: '46127164',
          formId: 'fd586cbc-5d42-405a-b4f7-584858b98d04',
          target: '#hubspot-form-container',
          onFormSubmit: function ($form: any) {
            const formData: any = {};
            $form.serializeArray().forEach(function (field: any) {
              formData[field.name] = field.value;
            });
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({
              event: 'sample_request_submitted',
              formData: formData,
            });
            console.log('Form data pushed to dataLayer:', formData);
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
            Try RiteWipe™ Handpiece Cleaning Wipes Today!
          </h1>
          <p className="text-lg mb-8 font-bold mx-auto">
            You can request a sample of our RiteWipe handpiece cleaning wipes by
            filling out the form below. These unique wipes with Blue Dot
            Technology™ assist you with your pre-sterilization cleaning and
            prolonging the life of your handpieces. Or, if you'd like to speak
            to a handpiece cleaning expert, you can contact{' '}
            <a
              href="mailto:customersupport@ritewipe.com"
              className="text-blue-600 hover:underline"
            >
              customersupport@ritewipe.com
            </a>{' '}
            for further assistance.
          </p>
        </div>

        {/* HubSpot Form Container */}
        <div id="hubspot-form-container" className="mb-16"></div>
      </div>

      <Spacer height={60} />
    </div>
  );
}
