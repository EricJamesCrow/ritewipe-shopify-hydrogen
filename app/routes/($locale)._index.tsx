import {defer, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {useLoaderData, type MetaFunction} from '@remix-run/react';
import {fetchInstaFeed, InstaFeed} from '~/components/Instagram';
import {seoPayload} from '~/lib/seo.server';
import BetterForYou from '~/components/BetterForYou';
import TitleContentSection from '~/components/TitleContentSection';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  if (!data?.sanityContent) {
    return undefined;
  }

  const preloadImages = [
    ...data.sanityContent.data.home.hero.media.map(
      (media: any) => media.asset.url,
    ),
  ].filter((url) => url && !url.endsWith('.mp4'));

  const preloadLinks = preloadImages.map((url) => ({
    tagName: 'link',
    rel: 'preload',
    as: 'image',
    href: url,
  }));

  return [...preloadLinks];
};

export async function loader({
  context: {env, withCache, storefront, sanity},
}: LoaderFunctionArgs) {
  const query = `
    {
      "home": *[_type == "home"][0]{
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
  const params = {id: 'home'};
  const sanityContent = await sanity.loadQuery(query, params);

  const {INSTAGRAM_ACCESS_TOKEN: access_token, INSTAGRAM_USER_ID: id} = env;

  const instaPosts = await withCache(
    'insta-feed',
    storefront.CacheLong(),
    async () => {
      return fetchInstaFeed(id, access_token);
    },
  );

  const seo = seoPayload.home();

  return defer({instaPosts, seo, sanityContent});
}

export default function Homepage() {
  const {instaPosts, sanityContent} = useLoaderData<typeof loader>();
  const hero = sanityContent.data.home.hero;
  return (
    <div className="bg-white">
      <main>
        <BetterForYou />
        
        <TitleContentSection>
          <p>
            Disinfectant wipes are formulated to kill bacteria and inactivate viruses, but they rely on aggressive agents such as alcohols, chlorides, and hydrogen peroxide to achieve this effect. When these chemicals penetrate the crevices of dental handpieces, they damage delicate internal components, leading to rust and corrosion. Because handpieces are subsequently sterilized, an additional disinfection step is unnecessary and against CDC guidelines; what they require instead is thorough <strong>cleaning</strong> prior to autoclaving. A specialized cleaner like RiteWipe ensures handpieces are properly cleaned before autoclaving, all without the risk of corrosive chemical exposure.
          </p>
        </TitleContentSection>

        <InstaFeed posts={instaPosts} />
      </main>
    </div>
  );
}
