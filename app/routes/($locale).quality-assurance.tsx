import {defer, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {type MetaFunction} from '@remix-run/react';
import {seoPayload} from '~/lib/seo.server';
import TwoColumnSection from '~/components/TwoColumnSection';
import Spacer from '~/components/Spacer';
import ADSComponent from '~/components/ADSComponent';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  return [];
};

export async function loader({
  context: {env, withCache, storefront, sanity},
}: LoaderFunctionArgs) {
  const seo = seoPayload.page({
    page: {
      title: 'Quality Assurance',
      seo: {
        title: 'Quality Assurance | RiteWipe',
        description:
          "Learn about RiteWipe's state-of-the-art manufacturing processes and quality assurance standards for handpiece cleaning wipes.",
      },
    },
    url: '/quality-assurance',
  });

  return defer({seo});
}

export default function QualityAssurance() {
  return (
    <div className="bg-white">
      <Spacer height={30} />

      {/* MANUFACTURING EXCELLENCE SECTION */}
      <section className="w-full">
        <div className="container mx-auto px-4">
          <div className="max-w-[1020px] mx-auto text-center">
            <h1 className="text-4xl font-light font-montserrat text-ritewipe-primary uppercase">
              We utilize state-of-the-art manufacturing processes and equipment
              to produce our handpiece cleaning wipes.
            </h1>
          </div>
        </div>
      </section>

      <Spacer height={40} />

      {/* MANUFACTURING FACILITY IMAGE */}
      <section className="w-full">
        <div className="container mx-auto px-4">
          <div className="max-w-[640px] mx-auto text-center">
            <img
              src="https://ritewipe.com/wp-content/uploads/2024/07/1615880652113840.jpg"
              alt="Manufacturing facility"
              width={640}
              height={360}
              className="w-full h-auto"
            />
          </div>
        </div>
      </section>

      <Spacer height={60} />

      {/* MANUFACTURING IMAGE AND INFO SECTION */}
      <TwoColumnSection
        leftColumn={
          <img
            src="https://ritewipe.com/wp-content/uploads/2024/07/1638261016610932.jpg"
            alt="RiteWipe Manufacturing Facility Cleanroom"
            className="w-full h-auto rounded-lg"
          />
        }
        rightColumn={
          <div className="text-gray-800 leading-relaxed">
            <p className="mb-6">
              RiteWipe is manufactured with world-class quality in a
              state-of-the-art, ISO-certified, FDA-approved facility—equipped
              with FDA medical-grade equipment, biopharma-designed mixing tanks,
              Class 100k cleanrooms, and cutting-edge automated production
              lines. This advanced setup sets a new benchmark for excellence in
              dental instrument care. RiteWipe's manufacturing process carries a
              comprehensive range of certifications, including ISO 9001, ISO
              13485, ISO 14001, ISO 22716, FDA, and EPA. Furthermore, our
              products undergo rigorous testing that exceeds industry standards
              and are crafted using a proprietary formulation derived from the
              highest quality biopharmaceutical raw materials. As a core tenet
              of our commitment to continuous improvement, we deliver
              meticulously engineered products that meet the highest standards,
              with zero tolerance for mediocrity.
            </p>

            <p className="mb-6">
              RiteWipe handpiece cleaning wipes are the <strong>only</strong>{' '}
              cleaning wipes on the market today that meet the requirements of{' '}
              <strong>all</strong> regulatory bodies who publish guidelines for
              the cleaning of dental handpieces, including the following:
            </p>

            <ul className="list-disc list-inside mb-6 space-y-2">
              <li>
                2022 ANSI National Standard ST98:{' '}
                <em>
                  Cleaning Validation of Health Care Products – Requirements for
                  Development and Validation of a Cleaning Process for Medical
                  Devices
                </em>
              </li>
              <li>
                2020 AAMI Technical Information Report:{' '}
                <em>
                  Designing, Testing, and Labeling Reusable Medical Devices for
                  Reprocessing in Health Care Facilities
                </em>
              </li>
              <li>
                2017 FDA Guidance Document:{' '}
                <em>
                  Reprocessing Medical Devices in Health Care Settings:
                  Validation Methods and Labeling
                </em>
              </li>
              <li>
                2016 CDC Guideline for Disinfection and Sterilization in
                Healthcare Facilities
              </li>
              <li>
                2021 ISO standard 17664:{' '}
                <em>Processing of Health Care Products</em>
              </li>
            </ul>
          </div>
        }
        verticalAlign="top"
      />

      <Spacer height={60} />

      {/* ADS SPONSORSHIP SECTION */}
      <ADSComponent />

      <Spacer height={30} />
    </div>
  );
}
