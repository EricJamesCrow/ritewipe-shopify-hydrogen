import {type MetaFunction} from '@remix-run/react';
import TitleContentSection from '~/components/TitleContentSection';
import Spacer from '~/components/Spacer';

export const meta: MetaFunction = () => {
  return [
    {title: 'About RiteWipe - The Handpiece Wipe'},
    {
      name: 'description',
      content: 'Learn about RiteWipe, the revolutionary handpiece cleaning solution that protects your dental instruments while ensuring CDC compliance.',
    },
  ];
};

export default function About() {
  return (
    <div className="bg-white">
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-blue-600 to-pink-500 text-white py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-helvetica mb-6">
                About RiteWipe
              </h1>
              <p className="text-xl md:text-2xl font-light font-montserrat">
                The first and only regulatory-compliant handpiece cleaning wipe
              </p>
            </div>
          </div>
        </section>

        <Spacer height={20} />

        {/* Company Story */}
        <TitleContentSection title="Our Story">
          <p>
            RiteWipe was born from a simple yet critical observation: dental practices 
            were unknowingly damaging their most valuable instruments while trying to 
            maintain proper hygiene standards. Traditional disinfectant wipes, while 
            effective against pathogens, were causing premature failure of expensive 
            dental handpieces through corrosive chemical exposure.
          </p>
          <br />
          <p>
            Our team of engineers and dental professionals recognized that CDC guidelines 
            actually prohibit disinfection of items that will be sterilized, yet the 
            industry lacked a proper cleaning solution designed specifically for 
            handpiece maintenance. This gap in the market inspired us to develop the 
            first regulatory-compliant handpiece cleaning wipe.
          </p>
        </TitleContentSection>

        {/* Mission & Vision */}
        <TitleContentSection title="Our Mission">
          <p>
            To revolutionize dental practice maintenance by providing safe, effective, 
            and compliant cleaning solutions that protect both equipment investments 
            and staff health. We believe that proper instrument care shouldn't require 
            choosing between cleanliness and equipment longevity.
          </p>
        </TitleContentSection>

        {/* Innovation */}
        <TitleContentSection title="Innovation & Research">
          <p>
            RiteWipe represents two years of intensive laboratory testing and six months 
            of repair-record analysis from leading U.S. repair companies. Our proprietary 
            Blue Dot Technology combines precision-engineered microscrubbers with an 
            innovative surfactant blend to deliver unparalleled cleaning performance 
            without the corrosive effects of traditional disinfectants.
          </p>
          <br />
          <p>
            The result? A pH-neutral solution that can reduce annual handpiece repair 
            frequency and costs by more than 65% while ensuring thorough cleaning of 
            99.99% of blood and bacteria. Our formula eliminates harsh chemicals, 
            pungent odors, and sticky residues, reducing chemical exposure up to 
            400-fold compared with disinfectant wipes.
          </p>
        </TitleContentSection>

        {/* Team Values */}
        <TitleContentSection title="Our Values">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-xl font-semibold text-ritewipe-primary mb-3">
                Compliance First
              </h4>
              <p>
                We prioritize regulatory compliance and CDC guidelines in everything 
                we do, ensuring dental practices can maintain the highest standards 
                of care.
              </p>
            </div>
            <div>
              <h4 className="text-xl font-semibold text-ritewipe-primary mb-3">
                Evidence-Based Solutions
              </h4>
              <p>
                Every product we develop is backed by rigorous testing and real-world 
                data to ensure measurable improvements in practice operations.
              </p>
            </div>
            <div>
              <h4 className="text-xl font-semibold text-ritewipe-primary mb-3">
                Staff Safety
              </h4>
              <p>
                We believe protecting dental professionals from harmful chemical 
                exposure is just as important as protecting the equipment they use.
              </p>
            </div>
            <div>
              <h4 className="text-xl font-semibold text-ritewipe-primary mb-3">
                Equipment Protection
              </h4>
              <p>
                We understand that handpieces represent significant investments and 
                are essential to practice revenue generation.
              </p>
            </div>
          </div>
        </TitleContentSection>

        {/* Contact CTA */}
        <section className="bg-gradient-to-r from-blue-600 to-pink-500 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h3 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Protect Your Practice?
            </h3>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Join thousands of dental professionals who have made the switch to 
              RiteWipe and are protecting their investments the Rite Way.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/purchase-options"
                className="inline-block bg-white text-blue-600 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Shop Now
              </a>
              <a
                href="/contact"
                className="inline-block border-2 border-white text-white font-semibold py-3 px-8 rounded-lg hover:bg-white hover:text-blue-600 transition-colors"
              >
                Contact Us
              </a>
            </div>
          </div>
        </section>

        <Spacer height={30} />
      </main>
    </div>
  );
}