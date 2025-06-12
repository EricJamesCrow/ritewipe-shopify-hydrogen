import {defer, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {useLoaderData, type MetaFunction} from '@remix-run/react';
import {seoPayload} from '~/lib/seo.server';
import {useEffect} from 'react';
import Spacer from '~/components/Spacer';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  return [];
};

export async function loader({
  context: {env, withCache, storefront, sanity},
}: LoaderFunctionArgs) {
  const query = `
    {
      "contact": *[_type == "contact"][0]{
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
  const params = {id: 'contact'};
  const sanityContent = await sanity.loadQuery(query, params);

  const seo = seoPayload.contact();

  return defer({seo, sanityContent});
}



export default function Contact() {
  const {sanityContent} = useLoaderData<typeof loader>();
  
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
          formId: '80547891-07d7-4173-9508-9850aa976df7',
          target: '#hubspot-form-container',
          onFormSubmit: function($form: any) {
            const formData: any = {};
            $form.serializeArray().forEach(function(field: any) {
              formData[field.name] = field.value;
            });
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push({
              event: 'contact_us_submitted',
              formData: formData
            });
            console.log('Contact Us Form data pushed to dataLayer:', formData);
          }
        });
      }
    };
    
    document.body.appendChild(script);
    
    // Cleanup
    return () => {
      document.body.removeChild(script);
    };
  }, []);
  
  return (
    <div className="bg-white">
      <Spacer height={60} />
      
      {/* Form Section */}
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-light font-montserrat text-ritewipe-primary mb-4">
            Discover the future of handpiece cleaning with RiteWipe's Blue Dot Technology.
          </h1>
          <p className="text-lg mb-4">
            Fill out the form or contact us via phone or email for more information.
          </p>
          <p className="mb-2">
            Email: <a href="mailto:customersupport@ritewipe.com" className="text-blue-600 hover:underline">customersupport@ritewipe.com</a>
          </p>
          <p className="mb-8">
            Phone: <a href="tel:1-877-947-3123" className="text-blue-600 hover:underline">1-877-WIPE-123 (1-877-947-3123)</a>
          </p>
        </div>
        
        {/* HubSpot Form Container */}
        <div id="hubspot-form-container" className="mb-16"></div>
      </div>
      
      <Spacer height={60} />
    </div>
  );
}