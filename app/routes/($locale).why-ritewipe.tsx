import {defer, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {type MetaFunction} from '@remix-run/react';
import {seoPayload} from '~/lib/seo.server';
import TitleContentSection from '~/components/TitleContentSection';
import TwoColumnSection from '~/components/TwoColumnSection';
import Spacer from '~/components/Spacer';
import Button from '~/components/Button';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  const preloadImages = [
    'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/Highspeed-Cutaway.jpg',
    'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/handpiece-photos-comparison.png',
    'https://cdn.shopify.com/s/files/1/0934/3519/9809/files/blue-dots.webp',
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
  context: {env, withCache, storefront, sanity},
}: LoaderFunctionArgs) {
  const seo = seoPayload.whyRitewipe();

  return defer({seo});
}

export default function BlueDotTechnology() {
  return (
    <div className="bg-white">
      <Spacer height={30} />

      {/* WHY RITEWIPE? - TitleContentSection */}
      <TitleContentSection title="WHY RITEWIPE" alignText="left">
        <p className="mb-6">
          Treat your handpieces the Rite Way and enjoy these benefits:
        </p>

        <ul
          className="space-y-4 text-left"
          style={{listStyleType: 'disc', paddingLeft: '1.5rem'}}
        >
          <li className="marker:text-ritewipe-primary">
            <b>Cost Savings & Reduced Repairs</b>
            <br />
            By avoiding harsh chemicals that corrode delicate handpieces,
            RiteWipe reduces repair frequency and costs by over 65% annually*.
          </li>
          <li className="marker:text-ritewipe-primary">
            <b>Enhanced Safety</b>
            <br />
            Our wipes are over 100 times safer than disinfectants*, and over 50
            times safer than soap* reducing unnecessary exposure to harsh
            chemicals for patients and staff.
          </li>
          <li className="marker:text-ritewipe-primary">
            <b>Regulatory Compliance</b>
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

      {/* THE MARVEL OF DENTAL HANDPIECES - TwoColumnSection */}
      <TwoColumnSection
        className="text-center lg:text-start"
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
            src="https://cdn.shopify.com/s/files/1/0934/3519/9809/files/Highspeed-Cutaway.jpg"
            alt="Dental handpiece cutaway showing internal components"
            className="w-full h-auto"
          />
        }
        verticalAlign="center"
      />

      <Spacer height={60} />
      {/* DISINFECTION IS KILLING YOUR HANDPIECES - TwoColumnSection */}
      <TwoColumnSection
        className="text-center lg:hidden"
        leftColumn={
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
        rightColumn={
          <img
            src="https://cdn.shopify.com/s/files/1/0934/3519/9809/files/handpiece-photos-comparison.png"
            alt="Before and after photos showing handpiece corrosion"
            className="w-full h-auto rounded-2xl"
          />
        }
        verticalAlign="center"
      />

      {/* DISINFECTION IS KILLING YOUR HANDPIECES - TwoColumnSection */}
      <TwoColumnSection
        className="hidden lg:block"
        leftColumn={
          <img
            src="https://cdn.shopify.com/s/files/1/0934/3519/9809/files/handpiece-photos-comparison.png"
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
            src="https://cdn.shopify.com/s/files/1/0934/3519/9809/files/blue-dots.webp"
            alt="Blue Dot Technology microscrubbers pattern"
            className="w-full h-auto rounded-2xl"
          />
        }
        verticalAlign="center"
      />

      <Spacer height={60} />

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

      <Spacer height={60} />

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

      <Spacer height={60} />

      {/* Purchase Now Button */}
      <section className="w-full">
        <div className="container mx-auto px-4 text-center">
          <Button
            variant="primary"
            size="large"
            href="/products/the-handpiece-wipe"
          >
            Purchase Now
          </Button>
        </div>
      </section>

      <Spacer height={60} />
    </div>
  );
}
