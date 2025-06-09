import {defer, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {useLoaderData, type MetaFunction} from '@remix-run/react';
import {seoPayload} from '~/lib/seo.server';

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
  
  return (
    <div className="bg-white">
      {/* Content will be added here */}
    </div>
  );
}