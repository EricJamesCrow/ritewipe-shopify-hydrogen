import {defer, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {useLoaderData, type MetaFunction} from '@remix-run/react';
import {seoPayload} from '~/lib/seo.server';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  if (!data?.sanityContent) {
    return undefined;
  }
  return [];
};

export async function loader({
  context: {env, withCache, storefront, sanity},
}: LoaderFunctionArgs) {
  const query = `
    {
      "about": *[_type == "about"][0]{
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
  const params = {id: 'about'};
  const sanityContent = await sanity.loadQuery(query, params);

  const seo = seoPayload.about();

  return defer({seo, sanityContent});
}

export default function About() {
  const {sanityContent} = useLoaderData<typeof loader>();

  return (
    <div className="bg-white">
      {/* Content will be added here */}
    </div>
  );
}
