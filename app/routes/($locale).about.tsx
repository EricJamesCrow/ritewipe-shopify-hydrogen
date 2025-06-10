import {defer, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {useLoaderData, type MetaFunction} from '@remix-run/react';
import {seoPayload} from '~/lib/seo.server';
import TitleContentSection from '~/components/TitleContentSection';
import Spacer from '~/components/Spacer';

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
      <Spacer height={30} />

      {/* Our People Section */}
      <TitleContentSection
        title="OUR PEOPLE: THE POWER BEHIND OUR PURPOSE"
        alignText="center"
        width="1020"
      >
        <p>
          At RiteWipe, our people-first philosophy is evident in everything we
          do. We believe in the power of people to drive innovation, quality,
          and meaningful change. Our diverse team—boasting over 200 years of
          combined dental expertise—embodies a steadfast commitment to
          transparency, trust, and collaboration. At RiteWipe, the cornerstone
          of our business is our people- first approach—each experience,
          innovation, and collaboration are a testament to our unwavering belief
          that the right people make all the difference, and ultimately, it's
          all about people.
        </p>
      </TitleContentSection>

      {/* Our Story Section */}
      <TitleContentSection title="OUR STORY">
        <p>
          RiteWipe emerged from over two decades of first-hand dental experience
          and mounting frustration with disinfectant use on handpieces, which is
          the leading cause of handpiece failures. Since most dental
          practitioners remain unaware of this problem and its associated costs,
          our team felt compelled to act. We developed a superior handpiece
          cleaning wipe that not only meets but exceeds industry standards,
          tackling corrosion to help practices save on repairs and maintain the
          highest levels of cleanness. Driven by real-world challenges and a
          commitment to educating dental professionals on caring for their
          handpieces The Rite Way.
        </p>
      </TitleContentSection>

      {/* Our Vision Section */}
      <TitleContentSection title="OUR VISION">
        <p>
          At RiteWipe, our vision is to empower every dental practice with a
          safe and reliable solution to the challenges of dental handpiece and
          equipment cleaning. We strive to deliver products that maximize ROI of
          your investments, reduce costs, and enhance safety and regulatory
          compliance for your staff and patients. We strive for meticulously
          crafted products meeting the highest quality standards in product
          testing and manufacturing with zero tolerance for mediocrity. At the
          heart of our mission, we prioritize the well-being of our customers,
          our RiteWipe team and families, and our community above all else.
        </p>
      </TitleContentSection>

      <Spacer height={30} />
    </div>
  );
}
