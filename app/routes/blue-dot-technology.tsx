import {type MetaFunction} from '@remix-run/react';
import TitleContentSection from '~/components/TitleContentSection';
import TwoColumnSection from '~/components/TwoColumnSection';
import Spacer from '~/components/Spacer';

export const meta: MetaFunction = () => {
  return [
    {title: 'Blue Dot Technology - RiteWipe Innovation'},
    {
      name: 'description',
      content: 'Discover RiteWipe\'s revolutionary Blue Dot Technology - precision-engineered microscrubbers that deliver safe and effective handpiece cleaning.',
    },
  ];
};

export default function BlueDotTechnology() {
  return (
    <div className="bg-white">
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-blue-600 to-pink-500 text-white py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-helvetica mb-6">
                Blue Dot Technology
              </h1>
              <p className="text-xl md:text-2xl font-light font-montserrat">
                Precision-engineered microscrubbers for superior handpiece cleaning
              </p>
            </div>
          </div>
        </section>

        <Spacer height={20} />

        {/* What is Blue Dot Technology */}
        <TitleContentSection title="What is Blue Dot Technology?">
          <p>
            Blue Dot Technology represents a breakthrough in dental handpiece cleaning. 
            Our precision-engineered blue dots serve as microscrubbers that penetrate 
            deep into handpiece grooves to break up and lift tough bioburden. These 
            innovative elements work in perfect synergy with our safe surfactant blend 
            to deliver unparalleled cleaning performance.
          </p>
          <br />
          <p>
            Unlike traditional cleaning methods that rely on harsh chemicals, Blue Dot 
            Technology achieves thorough cleaning through mechanical action combined 
            with our pH-neutral solution. This dual-action approach ensures the removal 
            of 99.99% of blood and bacteria while protecting the integrity of your 
            valuable handpieces.
          </p>
        </TitleContentSection>

        {/* How It Works */}
        <TwoColumnSection
          leftColumn={
            <div className="bg-gradient-to-br from-blue-100 to-pink-100 p-8 rounded-lg">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-blue-600 rounded-full mb-6">
                  <span className="text-white text-2xl font-bold">1</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  Microscrubber Action
                </h3>
                <p className="text-gray-700">
                  Blue dots act as precision microscrubbers, mechanically breaking 
                  up bioburden and debris in hard-to-reach crevices.
                </p>
              </div>
            </div>
          }
          rightColumn={
            <div className="bg-gradient-to-br from-pink-100 to-blue-100 p-8 rounded-lg">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-pink-500 rounded-full mb-6">
                  <span className="text-white text-2xl font-bold">2</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  Surfactant Penetration
                </h3>
                <p className="text-gray-700">
                  Our innovative surfactant blend penetrates and removes stubborn 
                  debris without the corrosive effects of disinfectants.
                </p>
              </div>
            </div>
          }
          className="py-12"
        />

        {/* Science Behind It */}
        <TitleContentSection title="The Science Behind the Innovation">
          <div className="grid lg:grid-cols-2 gap-8">
            <div>
              <h4 className="text-2xl font-semibold text-ritewipe-primary mb-4">
                Mechanical Cleaning Action
              </h4>
              <p className="mb-4">
                The blue dots in our wipes are strategically engineered to provide 
                optimal scrubbing action. Their size, density, and material composition 
                have been precisely calculated to:
              </p>
              <ul className="list-disc ml-6 space-y-2">
                <li>Penetrate deep into handpiece grooves and crevices</li>
                <li>Effectively break up biofilms and tough deposits</li>
                <li>Remove debris without scratching delicate surfaces</li>
                <li>Ensure consistent cleaning performance across all wipe areas</li>
              </ul>
            </div>
            <div>
              <h4 className="text-2xl font-semibold text-ritewipe-primary mb-4">
                pH-Neutral Chemistry
              </h4>
              <p className="mb-4">
                Our surfactant blend represents years of research into safe yet 
                effective cleaning chemistry:
              </p>
              <ul className="list-disc ml-6 space-y-2">
                <li>pH-neutral formula prevents metal corrosion</li>
                <li>Eliminates harsh alcohols, chlorides, and peroxides</li>
                <li>Reduces chemical exposure up to 400-fold</li>
                <li>Leaves no sticky residues or pungent odors</li>
              </ul>
            </div>
          </div>
        </TitleContentSection>

        {/* Benefits */}
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-light font-montserrat text-ritewipe-primary uppercase text-center mb-12">
                Blue Dot Technology Benefits
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white p-6 rounded-lg shadow-lg text-center">
                  <div className="w-16 h-16 bg-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-white text-2xl">99%</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Superior Cleaning</h3>
                  <p className="text-gray-700">
                    Removes 99.99% of blood and bacteria through dual-action cleaning
                  </p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-lg text-center">
                  <div className="w-16 h-16 bg-pink-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-white text-2xl">65%</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Reduced Repairs</h3>
                  <p className="text-gray-700">
                    Decreases annual repair frequency and costs by more than 65%
                  </p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-lg text-center">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-pink-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <span className="text-white text-xl">pH7</span>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Equipment Safe</h3>
                  <p className="text-gray-700">
                    pH-neutral formula protects handpiece integrity and extends lifespan
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testing & Validation */}
        <TitleContentSection title="Rigorous Testing & Validation">
          <p>
            Blue Dot Technology underwent extensive testing to ensure its effectiveness 
            and safety. Our comprehensive validation process included:
          </p>
          <br />
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-xl font-semibold text-ritewipe-primary mb-3">
                Laboratory Testing
              </h4>
              <ul className="list-disc ml-6 space-y-2">
                <li>Two years of intensive laboratory analysis</li>
                <li>Efficacy testing against blood and bacterial contamination</li>
                <li>Material compatibility studies with various handpiece metals</li>
                <li>pH stability and chemical composition validation</li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-semibold text-ritewipe-primary mb-3">
                Real-World Analysis
              </h4>
              <ul className="list-disc ml-6 space-y-2">
                <li>Six months of repair-record analysis from leading U.S. repair companies</li>
                <li>Comparative studies with traditional disinfectant wipes</li>
                <li>Field testing in active dental practices</li>
                <li>Long-term handpiece performance monitoring</li>
              </ul>
            </div>
          </div>
        </TitleContentSection>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-blue-600 to-pink-500 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h3 className="text-3xl md:text-4xl font-bold mb-6">
              Experience Blue Dot Technology
            </h3>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Join the revolution in handpiece cleaning. Discover how Blue Dot 
              Technology can protect your investments and improve your practice operations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/purchase-options"
                className="inline-block bg-white text-blue-600 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Order Now
              </a>
              <a
                href="/contact"
                className="inline-block border-2 border-white text-white font-semibold py-3 px-8 rounded-lg hover:bg-white hover:text-blue-600 transition-colors"
              >
                Request Samples
              </a>
            </div>
          </div>
        </section>

        <Spacer height={30} />
      </main>
    </div>
  );
}