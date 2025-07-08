import {defer, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {useLoaderData, type MetaFunction} from '@remix-run/react';
import {seoPayload} from '~/lib/seo.server';
import Spacer from '~/components/Spacer';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  return [];
};

export async function loader({
  context: {env, withCache, storefront},
}: LoaderFunctionArgs) {
  const seo = seoPayload.resources();

  return defer({seo});
}

export default function Resources() {
  return (
    <div className="bg-white">
      <Spacer height={30} />

      {/* Video Section */}
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="relative aspect-video w-full">
          <iframe
            title="vimeo-player"
            src="https://player.vimeo.com/video/1025479650?h=d0d8b12596"
            allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
            className="absolute top-0 left-0 w-full h-full"
            frameBorder="0"
          />
        </div>
      </div>

      <Spacer height={30} />

      {/* Instructions For Use */}
      <div className="container mx-auto px-4 max-w-6xl">
        <h3 className="text-4xl font-light font-montserrat text-ritewipe-primary uppercase mb-6">
          INSTRUCTIONS FOR USE
        </h3>
        <ul className="space-y-2 list-none">
          <li className="flex items-start">
            <span className="text-ritewipe-accent-1 mr-2">•</span>
            <a
              href="https://cdn.shopify.com/s/files/1/0934/3519/9809/files/RiteWipe-Quick-Guide-REV-1.8.pdf"
              target="_blank"
              rel="noopener"
              className="text-ritewipe-accent-1 hover:underline"
            >
              RiteWipe Quick Guide
            </a>
          </li>
          <li className="flex items-start">
            <span className="text-ritewipe-accent-1 mr-2">•</span>
            <a
              href="https://cdn.shopify.com/s/files/1/0934/3519/9809/files/RiteWipe-IFU-Full-Version.pdf"
              target="_blank"
              rel="noopener"
              className="text-ritewipe-accent-1 hover:underline"
            >
              RiteWipe IFU Full Version
            </a>
          </li>
        </ul>
      </div>

      <Spacer height={30} />

      {/* Safety Data Sheet */}
      <div className="container mx-auto px-4 max-w-6xl">
        <h3 className="text-4xl font-light font-montserrat text-ritewipe-primary uppercase mb-6">
          SAFETY DATA SHEET
        </h3>
        <ul className="space-y-2 list-none">
          <li className="flex items-start">
            <span className="text-ritewipe-accent-1 mr-2">•</span>
            <a
              href="https://cdn.shopify.com/s/files/1/0934/3519/9809/files/SDS-English.pdf"
              target="_blank"
              rel="noopener"
              className="text-ritewipe-accent-1 hover:underline"
            >
              RiteWipe SDS English
            </a>
          </li>
          <li className="flex items-start">
            <span className="text-ritewipe-accent-1 mr-2">•</span>
            <a
              href="https://cdn.shopify.com/s/files/1/0934/3519/9809/files/RiteWipe-SDS-French-Canadian.pdf"
              target="_blank"
              rel="noopener"
              className="text-ritewipe-accent-1 hover:underline"
            >
              RiteWipe SDS French-Canadian
            </a>
          </li>
          <li className="flex items-start">
            <span className="text-ritewipe-accent-1 mr-2">•</span>
            <a
              href="https://cdn.shopify.com/s/files/1/0934/3519/9809/files/SDS-Spanish.pdf?v=175057148"
              target="_blank"
              rel="noopener"
              className="text-ritewipe-accent-1 hover:underline"
            >
              RiteWipe SDS Spanish
            </a>
          </li>
        </ul>
      </div>

      <Spacer height={30} />

      {/* Third-Party Studies */}
      <div className="container mx-auto px-4 max-w-6xl">
        <h3 className="text-4xl font-light font-montserrat text-ritewipe-primary uppercase mb-6">
          THIRD-PARTY STUDIES
        </h3>
        <ul className="space-y-2 list-none">
          <li className="flex items-start">
            <span className="text-ritewipe-accent-1 mr-2">•</span>
            <div>
              <a
                href="https://cdn.shopify.com/s/files/1/0934/3519/9809/files/Non-Clinical_Bench_Performance_Compatibility_of_RiteWipe_with_Dental_Handpieces.pdf?v=1751926770"
                target="_blank"
                rel="noopener"
                className="text-ritewipe-accent-1 hover:underline"
              >
                Handpiece Compatibility Study:
              </a>{' '}
              This study evaluates the compatability of RiteWipe™ cleaning wipes
              with dental handpieces.
            </div>
          </li>
          <li className="flex items-start">
            <span className="text-ritewipe-accent-1 mr-2">•</span>
            <div>
              <a
                href="https://cdn.shopify.com/s/files/1/0934/3519/9809/files/Non-Clinical_Bench_Performance_Efficacy_Testing_Summary.pdf?v=1751926769"
                className="text-ritewipe-accent-1 hover:underline"
              >
                Cleaning Efficacy Summary:
              </a>{' '}
              This study evaluates the efficacy of RiteWipe™ cleaning wipes in
              preparing dental handpieces for sterilization.
            </div>
          </li>
          <li className="flex items-start">
            <span className="text-ritewipe-primary mr-2">•</span>
            <div>
              <a
                href="https://cdn.shopify.com/s/files/1/0934/3519/9809/files/Non_Clinical_Bench_Performance_Toxicology_Summary.pdf?v=1751926769"
                className="text-ritewipe-accent-1 hover:underline"
              >
                Toxicology and Safety Study:
              </a>{' '}
              This study evaluates the safety profile of RiteWipe™.
            </div>
          </li>
        </ul>
      </div>

      <Spacer height={30} />

      {/* Compliance Resources */}
      <div className="container mx-auto px-4 max-w-6xl">
        <h3 className="text-4xl font-light font-montserrat text-ritewipe-primary uppercase mb-6">
          COMPLIANCE RESOURCES
        </h3>
        <ul className="space-y-4 list-none">
          <li className="flex items-start">
            <span className="text-ritewipe-accent-1 mr-2">•</span>
            <div>
              <a
                href="https://www.aami.org/standards/featured-standards/aami-st98"
                target="_blank"
                rel="noopener"
                className="text-ritewipe-accent-1 hover:underline"
              >
                AAMI ST98:
              </a>{' '}
              Cleaning validation of health care products—Requirements for
              development and validation of a cleaning process for medical
              devices.
            </div>
          </li>
          <li className="flex items-start">
            <span className="text-ritewipe-accent-1 mr-2">•</span>
            <div>
              <a
                href="https://blog.ansi.org/aami-tir12-2020-r2023-medical-device-manufacturers/"
                target="_blank"
                rel="noopener"
                className="text-ritewipe-accent-1 hover:underline"
              >
                AAMI TIR12:
              </a>{' '}
              2020/(R)2023; Designing, Testing, And Labeling Medical Devices
              Intended For Processing By Health Care Facilities: A Guide For
              Device Manufacturers.
            </div>
          </li>
          <li className="flex items-start">
            <span className="text-ritewipe-accent-1 mr-2">•</span>
            <div>
              <a
                href="https://stacks.cdc.gov/view/cdc/40077"
                target="_blank"
                rel="noopener"
                className="text-ritewipe-accent-1 hover:underline"
              >
                CDC Guidelines:
              </a>
              <br />
              <span className="text-ritewipe-accent-1">•</span> "Cleaning to
              remove debris and organic contamination from instruments should
              always occur before disinfection or sterilization."{' '}
              <strong>CDC Summary, page 14</strong>
              <br />
              <span className="text-ritewipe-accent-1">•</span> "If blood,
              saliva, and other contamination are not removed, these materials
              can shield microorganisms and potentially compromise the
              disinfection or sterilization process."{' '}
              <strong>CDC Summary, Pages 14-15s</strong>
            </div>
          </li>
          <li className="flex items-start">
            <span className="text-ritewipe-accent-1 mr-2">•</span>
            <div>
              <a
                href="https://cdn.shopify.com/s/files/1/0934/3519/9809/files/cdc-best-practices-for-dental-handpieces.pdf"
                target="_blank"
                rel="noopener"
                className="text-ritewipe-accent-1 hover:underline"
              >
                CDC Best Practices for Dental Handpieces:
              </a>{' '}
              Best practices for cleaning and sterilizing dental handpieces to
              prevent cross-contamination.
            </div>
          </li>
          <li className="flex items-start">
            <span className="text-ritewipe-accent-1 mr-2">•</span>
            <div>
              <a
                href="https://www.youtube.com/watch?v=68MBFYMjTe4"
                target="_blank"
                rel="noopener"
                className="text-ritewipe-accent-1 hover:underline"
              >
                OSAP (Now ADS) If Saliva Were Red:
              </a>{' '}
              Highlights the common dental infection control and safety flaws,
              the cross-contamination DHCP would see if saliva were red, and how
              controlling contamination by using personal barrier protection,
              safe work practices, and effective infection control products,
              reduces the risk of exposure.
            </div>
          </li>
          <li className="flex items-start">
            <span className="text-ritewipe-accent-1 mr-2">•</span>
            <div>
              <a
                href="https://drive.google.com/file/d/1UXm7bKYU0_XL3mkk2TQxIgtl2JAvVfyQ/view?usp=sharing"
                target="_blank"
                rel="noopener"
                className="text-ritewipe-accent-1 hover:underline"
              >
                OSAP (Now ADS) Instrument Cleaning Checklist
              </a>
              : Identifies recommended steps and procedures for chairside
              instrument cleaning and decontamination/cleaning areas.
            </div>
          </li>
        </ul>
      </div>

      <Spacer height={30} />
    </div>
  );
}
