import {defer, type LoaderFunctionArgs} from '@shopify/remix-oxygen';
import {type MetaFunction} from '@remix-run/react';
import {seoPayload} from '~/lib/seo.server';
import Spacer from '~/components/Spacer';
import FAQAccordion from '~/components/FAQAccordion';

export const meta: MetaFunction<typeof loader> = ({data}) => {
  return [];
};

export async function loader({
  context: {env, withCache, storefront, sanity},
}: LoaderFunctionArgs) {
  const seo = seoPayload.page({
    page: {
      title: 'FAQ',
      seo: {
        title: 'FAQ | RiteWipe',
        description:
          'Frequently asked questions about RiteWipe handpiece cleaning wipes. Learn how to use, dispose, and get the most out of your RiteWipe products.',
      },
    },
    url: '/faq',
  });

  return defer({seo});
}

const faqData = [
  {
    question: 'How do I use RiteWipe handpiece wipes?',
    answer: `After handpiece use, remove the rotary instrument from the handpiece using safe methods and discard into an appropriate sharps container.
• Remove the handpiece from the coupling or dental tubing.
• Open the RiteWipe cap and seal to remove the wipe.
• Close the seal, then the cap on the RiteWipe pouch to ensure wipe integrity and cleanliness.
• With the RiteWipe "Blue Dot Technology" facing towards the handpiece surface, wipe the handpiece in a rotational direction around the handpiece, touching all surfaces, starting at the head and moving towards the bottom.

Rotate the handpiece within the wipe several times until debris and bioburden are no longer visible, paying close attention to the fiber optic lens area (if present), water port(s) area, and uneven surfaces.`,
  },
  {
    question: 'What is the shelf life of the RiteWipe product?',
    answer: '2 years',
  },
  {
    question: 'Can I use the RiteWipe product on equipment and other parts of the operatory?',
    answer: 'RiteWipe handpiece wipes are a cleaner, NOT a disinfectant. RiteWipe can be used to clean other operatory equipment and items that are to be sterilized between patients. Equipment and items that are NOT intended to be sterilized between patients are to be disinfected with a proper EPA-registered Hospital disinfectant per the device instructions for use (IFU).',
  },
  {
    question: 'Is the RiteWipe product an enzymatic cleaner?',
    answer: 'No. Enzymatic cleaners are excellent for static and hinged surgical instruments, but are NOT indicated for dynamic instruments like handpieces, because of the corrosive nature of enzymatic cleaners.',
  },
  {
    question: 'Why do I need to rinse off the handpiece after RiteWipe use?',
    answer: 'Per CDC guidelines, "[a]fter cleaning, instruments should be rinsed with water to remove chemical or detergent residue."',
  },
  {
    question: 'What is the purpose of the Blue Dots?',
    answer: `• The dots assist in the mechanical removal of stubborn levels of bioburden and debris.
• The dots also identify the type of wipe RiteWipe is – a handpiece cleaning wipe and NOT as a disinfectant surface wipe.`,
  },
  {
    question: 'Do we have to use wipes?',
    answer: 'Wipes are routinely used within the dental environment; they eliminate the spread of microorganisms that pump sprays and aerosols can disperse.',
  },
  {
    question: 'What does the wipe remove?',
    answer: `RiteWipe cleans away more than 99.99% of blood and bacteria prior to sterilization.*

*Corynebacterium striatum, Streptococcus mutans, Haemophilus influenzae. Scientific data on file.`,
  },
  {
    question: 'What does "alcohol-free" mean?',
    answer: 'Alcohol-free refers to being free of simple alcohols, like ethanol and isopropyl alcohol that are volatile and typically used in disinfectants which can damage the internal components.',
  },
  {
    question: 'Can we use RiteWipe on all handpieces?',
    answer: 'RiteWipe has been specifically designed to be safe and effective for all handpiece types and materials.',
  },
  {
    question: 'Does this replace the sterilizer?',
    answer: 'No! RiteWipe effectively cleans the handpiece or instrument in preparation for a successful sterilization cycle.',
  },
  {
    question: 'How often do we use wipes?',
    answer: 'Use RiteWipes to clean the handpieces after every use until there is no visible debris – click here for instructions for use.',
  },
  {
    question: 'How do I dispose of the wipes?',
    answer: `USA: The soiled RiteWipe product can usually be disposed of in the general medical waste per CDC guidance "The majority of soiled items in dental offices are general medical waste and thus can be disposed of with ordinary waste. Examples include used gloves, masks, gowns, lightly soiled gauze or cotton rolls, and environmental barriers (e.g., plastic sheets or bags) used to cover equipment during treatment." CDC Guidelines for Infection Control in Dental Health-Care Settings — 2003; Page 27 If the wipe is saturated in blood or saliva, dispose of wipe in the regulated medical waste (Biohazard) receptacle. CANADA: Consult the regulated medical waste requirements of your local regulatory office.`,
  },
  {
    question: 'Is this a disinfectant?',
    answer: 'No! NOT INTENDED AS A SURFACE DISINFECTANT. RiteWipe handpiece wipes do NOT contain disinfectants that kill pathogenic microorganisms. RiteWipes are for the removal of debris and contamination, whether organic or inorganic, from sensitive dental instruments prior to sterilization per CDC guidance. Such handpieces and instruments are harmed by using harsher chemicals such as chloride or alcohol-containing products. RiteWipes remove more than 99.99% of blood and bacteria* for excellent pre-sterilization cleaning.',
  },
  {
    question: 'Does RiteWipe meet CDC requirements?',
    answer: 'Yes! The CDC states "Cleaning should precede all disinfection and sterilization processes; it should involve removal of debris as well as organic and inorganic contamination."',
  },
  {
    question: 'How many times can the wipe be used?',
    answer: 'RiteWipes are intended for single use only. If used more than once bacteria and blood may be deposited onto the next device.',
  },
  {
    question: 'Are RiteWipes safe?',
    answer: 'Yes! The RiteWipe formulation is water-based, alcohol-free, chloride free, and considered safe for use as directed by a certified toxicologist.',
  },
  {
    question: 'Where do I purchase RiteWipes?',
    answer: 'From your authorized dental distributor.',
  },
  {
    question: 'How do I get assistance on my handpiece infection prevention and maintenance processes?',
    answer: `Join our RiteWipe Community – Contact Us to get the latest information on the maintenance and infection-control process.

• 1-877-WIPE-123 (1-877-947-3123)`,
  },
];

export default function FAQ() {
  return (
    <div className="bg-white">
      <Spacer height={30} />

      {/* FAQ HEADER */}
      <section className="w-full">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl font-light font-montserrat text-ritewipe-primary uppercase">
              Frequently Asked Questions
            </h1>
          </div>
        </div>
      </section>

      <Spacer height={40} />

      {/* FAQ ACCORDION */}
      <section className="w-full">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <FAQAccordion items={faqData} />
          </div>
        </div>
      </section>

      <Spacer height={60} />
    </div>
  );
}
