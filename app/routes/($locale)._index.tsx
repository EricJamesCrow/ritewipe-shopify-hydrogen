import {defer, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {useLoaderData, type MetaFunction} from '@remix-run/react';
// import {fetchInstaFeed, InstaFeed} from '~/components/Instagram';
import {seoPayload} from '~/lib/seo.server';
import BetterForYou from '~/components/BetterForYou';
import TitleContentSection from '~/components/TitleContentSection';
import OnlySafeSolution from '~/components/OnlySafeSolution';
import Spacer from '~/components/Spacer';
import ProductShowcase from '~/components/ProductShowcase';
import TestimonialsCarousel from '~/components/TestimonialsCarousel';
import FAQSection from '~/components/FAQSection';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  // if (!data?.sanityContent) {
  //   return undefined;
  // }

  // const preloadImages = [
  //   ...data.sanityContent.data.home.hero.media.map(
  //     (media: any) => media.asset.url,
  //   ),
  // ].filter((url) => url && !url.endsWith('.mp4'));

  const preloadImages = [
    // BetterForYou component images
    'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/Mobile-Mockup-2-sleeved.webp',
    'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/Tablet-Mockup-2-sleeved.webp',
    'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/RiteWipe-Pouch-Hand-desktop-sleeved.webp',
    'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/RiteWipe-Pouch-Hand-desktop-xl-sleeved.webp',
    // OnlySafeSolution component image
    'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/RiteWipe-Handpiece-Images-3840_90.webp',
  ];

  const preloadLinks = preloadImages.map((url) => ({
    tagName: 'link',
    rel: 'preload',
    as: 'image',
    href: url,
  }));

  return [...preloadLinks];
};

export async function loader({
  context: {env, withCache, storefront},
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
  // const params = {id: 'home'};
  // const sanityContent = await sanity.loadQuery(query, params);

  // const {INSTAGRAM_ACCESS_TOKEN: access_token, INSTaAGRAM_USER_ID: id} = env;

  // const instaPosts = await withCache(
  //   'insta-feed',
  //   storefront.CacheLong(),
  //   async () => {
  //     return fetchInstaFeed(id, access_token);
  //   },
  // );

  const seo = seoPayload.home();
  return defer({seo});
  // return defer({instaPosts, seo, sanityContent});
}

export default function Homepage() {
  // const {instaPosts, sanityContent} = useLoaderData<typeof loader>();
  return (
    <div className="bg-white">
      <BetterForYou />

      <TitleContentSection title="KILL GERMS, NOT YOUR HANDPIECES">
        <p>
          Disinfectant wipes are formulated to kill bacteria and inactivate
          viruses, but they rely on aggressive agents such as alcohols,
          chlorides, and hydrogen peroxide to achieve this effect. When these
          chemicals penetrate the crevices of dental handpieces, they damage
          delicate internal components, leading to rust and corrosion. Because
          handpieces are subsequently sterilized, an additional disinfection
          step is unnecessary and against CDC guidelines; what they require
          instead is thorough <strong>cleaning</strong> prior to autoclaving. A
          specialized cleaner like RiteWipe ensures handpieces are properly
          cleaned before autoclaving, all without the risk of corrosive chemical
          exposure.
        </p>
      </TitleContentSection>

      <OnlySafeSolution />

      <ProductShowcase />

      <TestimonialsCarousel />

      <TitleContentSection title="PROTECT YOUR INVESTMENTS THE RITE WAY">
        <p>
          According to the ADA, handpieces generate more than 70% of dental
          practice's revenue, yet less than 25% are properly maintained.
          Disinfectant use is the leading cause of handpiece failure, with rust
          and corrosion from disinfectants responsible for up to 70% of repairs.
          RiteWipe is the first—and only—regulatory-compliant handpiece cleaning
          wipe. Two years of laboratory testing, together with six months of
          repair-record analysis from leading U.S. repair companies, show it can
          reduce annual repair frequency and costs by more than 65%.
        </p>
        <br />
        <p>
          Equally important, RiteWipe protects your staff and patients: its
          pH-neutral formula eliminates harsh chemicals, pungent odors, and
          sticky residues, replacing them with a fresh scent while reducing
          chemical exposure up to 400-fold compared with disinfectant wipes.
          Choose RiteWipe to keep your handpieces running longer and smoother,
          safeguard your team's health, and start taking care of your practice
          the Rite Way.
        </p>
      </TitleContentSection>

      <FAQSection />

      <Spacer height={60} />

      {/* <InstaFeed posts={instaPosts} /> */}
    </div>
  );
}
