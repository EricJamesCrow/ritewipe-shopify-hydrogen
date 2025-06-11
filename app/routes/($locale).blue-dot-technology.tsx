import {defer, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {useLoaderData, type MetaFunction} from '@remix-run/react';
import {seoPayload} from '~/lib/seo.server';
import TitleContentSection from '~/components/TitleContentSection';
import TwoColumnSection from '~/components/TwoColumnSection';
import Spacer from '~/components/Spacer';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  return [];
};

export async function loader({
  context: {env, withCache, storefront, sanity},
}: LoaderFunctionArgs) {
  const query = `
    {
      "blueDotTechnology": *[_type == "blueDotTechnology"][0]{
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
  const params = {id: 'blueDotTechnology'};
  const sanityContent = await sanity.loadQuery(query, params);

  const seo = seoPayload.blueDotTechnology();

  return defer({seo, sanityContent});
}

export default function BlueDotTechnology() {
  const {sanityContent} = useLoaderData<typeof loader>();

  return (
    <div className="bg-white">
      <Spacer height={30} />

      {/* THE MARVEL OF DENTAL HANDPIECES - TwoColumnSection */}
      <TwoColumnSection
        leftColumn={
          <div>
            <h2 className="text-4xl font-light font-montserrat text-ritewipe-primary uppercase mb-6">
              THE MARVEL OF DENTAL HANDPIECES
            </h2>
            <p className="text-gray-800 leading-relaxed">
              Dental handpieces are engineering marvels. Their turbines spin
              over 400,000 RPM with manufacturing tolerances as tight as 0.5
              microns—making them 25 times faster than an F-15 fighter jet
              engine. Handpieces also generate over 70% of a dental office's
              revenue, making them a critical instrument and investment. Given
              this delicate precision, even minor corrosion to internal
              components can drastically reduce performance; in fact, up to 70%
              of failures stem from rust and corrosion.
            </p>
          </div>
        }
        rightColumn={
          <img
            src="https://ritewipe.com/wp-content/uploads/2025/03/Highspeed-Cutaway.jpg"
            alt="Dental handpiece cutaway showing internal components"
            className="w-full h-auto"
          />
        }
        verticalAlign="center"
      />

      <Spacer height={60} />

      {/* DISINFECTION IS KILLING YOUR HANDPIECES - TwoColumnSection */}
      <TwoColumnSection
        leftColumn={
          <img
            src="https://ritewipe.com/wp-content/uploads/2025/05/handpiece-photos-bdt-050925-flipped.png"
            alt="Before and after photos showing handpiece corrosion"
            className="w-full h-auto rounded-2xl"
          />
        }
        rightColumn={
          <div>
            <h2 className="text-4xl font-light font-montserrat text-ritewipe-primary uppercase mb-6">
              DISINFECTION IS KILLING YOUR HANDPIECES, NOT JUST GERMS
            </h2>
            <p className="text-gray-800 leading-relaxed">
              Disinfectant wipes are designed to eliminate bacteria and
              deactivate viruses on surfaces. They contain potent chemicals—such
              as alcohols, chlorides, and hydrogen peroxide—that are highly
              effective at killing contaminants. However, when used on
              handpieces, these harsh chemicals seep into the openings and
              damage the internal components causing rust and corrosion. Since
              handpieces undergo sterilization via an autoclave and do not
              require disinfection, using disinfectant wipes can actually
              compromise the sterilization process. This is why the CDC and
              other regulatory agencies prohibit using disinfectants on
              handpieces. That's why dental practices need a gentle and safe
              handpiece cleaner to properly prepare handpieces for
              sterilization.
            </p>
          </div>
        }
        verticalAlign="center"
      />

      <Spacer height={60} />

      {/* INTRODUCING BLUE DOT TECHNOLOGY - TwoColumnSection */}
      <TwoColumnSection
        leftColumn={
          <div>
            <h2 className="text-4xl font-light font-montserrat text-ritewipe-primary uppercase mb-6">
              INTRODUCING BLUE DOT TECHNOLOGY
            </h2>
            <p className="text-gray-800 leading-relaxed">
              Blue Dot Technology was created to deliver a safe dual-action
              cleaning solution. Precision-engineered blue dots serve as
              microscrubbers, penetrating deep into handpiece grooves to break
              up and lift tough bioburden. They work in synergy with our
              innovative safe surfactant blend, which penetrates and removes
              stubborn debris—all without the corrosive effects of
              disinfectants. This pH neutral solution protects the integrity of
              your equipment while ensuring thorough cleaning.
            </p>
          </div>
        }
        rightColumn={
          <img
            src="https://ritewipe.com/wp-content/uploads/2024/08/blue-dots-01.webp"
            alt="Blue Dot Technology microscrubbers pattern"
            className="w-full h-auto rounded-2xl"
          />
        }
        verticalAlign="center"
      />

      <Spacer height={60} />

      {/* WHY RITEWIPE? - TitleContentSection */}
      <TitleContentSection title="WHY RITEWIPE?" alignText="center" width="840">
        <p className="mb-6">
          Treat your handpieces the Rite Way and enjoy these benefits:
        </p>

        <ul className="space-y-4 text-left">
          <li>
            <strong>Cost Savings & Reduced Repairs</strong>
            <br />
            By avoiding harsh chemicals that corrode delicate handpieces,
            RiteWipe reduces repair frequency and costs by over 65%*.
          </li>

          <li>
            <strong>Enhanced Safety</strong>
            <br />
            Our wipes are up to 400 times safer than disinfectants*, and 40
            times safer than soap* reducing unnecessary exposure to harsh
            chemicals for patients and staff.
          </li>

          <li>
            <strong>Regulatory Compliance</strong>
            <br />
            RiteWipe is the ONLY regulatory compliant handpiece cleaning wipe in
            the world.
          </li>
        </ul>

        <p className="mt-6">
          Elevate your practice with RiteWipe—the only solution for dental
          practices who prioritize patient safety, cost efficiency, and doing
          things Rite.
        </p>
      </TitleContentSection>

      <Spacer height={60} />

      {/* Skipping: Purchase Now button - standalone button without suitable component */}
      {/* Skipping: Footer disclaimer text - small print that doesn't fit component patterns */}
      {/* Note: LEARN MORE section is handled by MainCTA component in Layout */}

      <Spacer height={30} />
    </div>
  );
}
