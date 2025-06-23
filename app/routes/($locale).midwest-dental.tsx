import {defer, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {useLoaderData, type MetaFunction} from '@remix-run/react';
import {seoPayload} from '~/lib/seo.server';
import TitleContentSection from '~/components/TitleContentSection';
import OnlySafeSolution from '~/components/OnlySafeSolution';
import Spacer from '~/components/Spacer';
import PartnerCard from '~/components/PartnerCard';
import {getDealerBySlug} from '~/data/dealers';

const dealer = getDealerBySlug('midwest-dental')!;

export const meta: MetaFunction<typeof loader> = ({data}) => {
  return [
    {title: `Video - ${dealer.name} | RiteWipe`},
    {
      name: 'description',
      content: `Watch our video and purchase RiteWipe handpiece cleaning wipes through ${dealer.name}`,
    },
  ];
};

export async function loader({
  context: {env, withCache, storefront},
  request,
}: LoaderFunctionArgs) {
  // Query the shop data from Storefront API
  const {shop} = await storefront.query(SHOP_QUERY, {
    cache: storefront.CacheLong(),
  });

  const seo = seoPayload.root({shop, url: request.url});
  return defer({seo});
}

export default function MidwestDentalVideoPage() {
  return (
    <div className="bg-white">
      <Spacer height={60} />

      {/* Video Section */}
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="relative aspect-video w-full mb-8">
          <iframe
            title="RiteWipe Product Video"
            src="https://player.vimeo.com/video/1025479650?h=d0d8b12596"
            allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
            className="absolute top-0 left-0 w-full h-full"
            frameBorder="0"
          />
        </div>

        {/* Partner Card */}
        <div className="flex justify-center mb-16">
          <PartnerCard
            name={dealer.name}
            image={dealer.image}
            url={dealer.url}
          />
        </div>
      </div>

      {/* Components from Home Page (except BetterForYou) */}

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

      <Spacer height={60} />
    </div>
  );
}

const SHOP_QUERY = `#graphql
  fragment Shop on Shop {
    id
    name
    description
    primaryDomain {
      url
    }
  }
  query Shop {
    shop {
      ...Shop
    }
  }
` as const;
