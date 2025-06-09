import {type MetaFunction} from '@remix-run/react';
import TitleContentSection from '~/components/TitleContentSection';
import TwoColumnSection from '~/components/TwoColumnSection';
import Spacer from '~/components/Spacer';

export const meta: MetaFunction = () => {
  return [
    {title: 'Resources - RiteWipe Educational Materials'},
    {
      name: 'description',
      content: 'Access educational resources, research studies, and best practices for dental handpiece maintenance and CDC compliance.',
    },
  ];
};

export default function Resources() {
  return (
    <div className="bg-white">
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-blue-600 to-pink-500 text-white py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-helvetica mb-6">
                Resources
              </h1>
              <p className="text-xl md:text-2xl font-light font-montserrat">
                Educational materials and research for optimal handpiece care
              </p>
            </div>
          </div>
        </section>

        <Spacer height={20} />

        {/* Educational Resources */}
        <TitleContentSection title="Educational Materials">
          <p>
            Stay informed with the latest research, best practices, and compliance 
            guidelines for dental handpiece maintenance. Our comprehensive resources 
            help dental professionals make informed decisions about equipment care 
            and practice safety.
          </p>
        </TitleContentSection>

        {/* Resource Categories */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                
                {/* Research Studies */}
                <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-lg border border-blue-100">
                  <div className="w-16 h-16 bg-blue-600 rounded-lg mx-auto mb-6 flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
                    Research Studies
                  </h3>
                  <p className="text-gray-600 mb-6 text-center">
                    Independent laboratory testing and repair analysis data supporting RiteWipe effectiveness.
                  </p>
                  <div className="space-y-3">
                    <a href="#" className="block text-blue-600 hover:text-blue-800 font-medium">
                      • Laboratory Efficacy Report
                    </a>
                    <a href="#" className="block text-blue-600 hover:text-blue-800 font-medium">
                      • Repair Frequency Analysis
                    </a>
                    <a href="#" className="block text-blue-600 hover:text-blue-800 font-medium">
                      • Chemical Exposure Study
                    </a>
                  </div>
                </div>

                {/* CDC Guidelines */}
                <div className="bg-gradient-to-br from-pink-50 to-white p-8 rounded-lg border border-pink-100">
                  <div className="w-16 h-16 bg-pink-500 rounded-lg mx-auto mb-6 flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
                    CDC Guidelines
                  </h3>
                  <p className="text-gray-600 mb-6 text-center">
                    Official CDC recommendations for dental instrument processing and compliance.
                  </p>
                  <div className="space-y-3">
                    <a href="#" className="block text-pink-600 hover:text-pink-800 font-medium">
                      • Instrument Processing Guidelines
                    </a>
                    <a href="#" className="block text-pink-600 hover:text-pink-800 font-medium">
                      • Disinfection vs. Cleaning
                    </a>
                    <a href="#" className="block text-pink-600 hover:text-pink-800 font-medium">
                      • Sterilization Best Practices
                    </a>
                  </div>
                </div>

                {/* Best Practices */}
                <div className="bg-gradient-to-br from-green-50 to-white p-8 rounded-lg border border-green-100 md:col-span-2 lg:col-span-1">
                  <div className="w-16 h-16 bg-green-600 rounded-lg mx-auto mb-6 flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
                    Best Practices
                  </h3>
                  <p className="text-gray-600 mb-6 text-center">
                    Step-by-step guides for optimal handpiece maintenance and practice protocols.
                  </p>
                  <div className="space-y-3">
                    <a href="#" className="block text-green-600 hover:text-green-800 font-medium">
                      • Handpiece Cleaning Protocol
                    </a>
                    <a href="#" className="block text-green-600 hover:text-green-800 font-medium">
                      • Staff Training Materials
                    </a>
                    <a href="#" className="block text-green-600 hover:text-green-800 font-medium">
                      • Maintenance Schedules
                    </a>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* Featured Research */}
        <TitleContentSection title="Featured Research: RiteWipe Effectiveness Study">
          <div className="bg-gray-50 p-8 rounded-lg">
            <h4 className="text-2xl font-semibold text-ritewipe-primary mb-6">
              Independent Laboratory Analysis Results
            </h4>
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 mb-2">99.99%</div>
                <p className="text-gray-700">Blood & bacteria removal rate</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-pink-500 mb-2">65%</div>
                <p className="text-gray-700">Reduction in repair costs</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 mb-2">400x</div>
                <p className="text-gray-700">Less chemical exposure</p>
              </div>
            </div>
            <p className="text-gray-700 mb-4">
              <strong>Study Overview:</strong> Two-year laboratory testing combined with 
              six months of repair-record analysis from leading U.S. repair companies 
              demonstrates RiteWipe's superior performance compared to traditional 
              disinfectant wipes.
            </p>
            <a 
              href="#" 
              className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
            >
              Download Full Report
            </a>
          </div>
        </TitleContentSection>

        {/* FAQ Section */}
        <TitleContentSection title="Frequently Asked Questions">
          <div className="space-y-6">
            <div className="border-b border-gray-200 pb-6">
              <h4 className="text-lg font-semibold text-gray-800 mb-3">
                Why can't I use disinfectant wipes on handpieces?
              </h4>
              <p className="text-gray-700">
                According to CDC guidelines, items that will be sterilized should not be 
                disinfected. Disinfectant wipes contain harsh chemicals that can corrode 
                handpiece components, leading to premature failure and costly repairs.
              </p>
            </div>
            <div className="border-b border-gray-200 pb-6">
              <h4 className="text-lg font-semibold text-gray-800 mb-3">
                How does RiteWipe achieve 99.99% cleaning efficacy?
              </h4>
              <p className="text-gray-700">
                RiteWipe combines Blue Dot Technology microscrubbers with an innovative 
                surfactant blend. The mechanical action of the blue dots breaks up bioburden 
                while the surfactant penetrates and removes debris without harsh chemicals.
              </p>
            </div>
            <div className="border-b border-gray-200 pb-6">
              <h4 className="text-lg font-semibold text-gray-800 mb-3">
                Is RiteWipe compatible with all handpiece brands?
              </h4>
              <p className="text-gray-700">
                Yes, RiteWipe's pH-neutral formula is safe for use on all dental handpiece 
                brands and models. Our testing includes compatibility verification with 
                various metals and materials used in handpiece construction.
              </p>
            </div>
            <div className="pb-6">
              <h4 className="text-lg font-semibold text-gray-800 mb-3">
                How often should I clean my handpieces with RiteWipe?
              </h4>
              <p className="text-gray-700">
                Handpieces should be cleaned with RiteWipe after each patient use, prior 
                to sterilization. This ensures optimal cleaning performance and extends 
                handpiece lifespan while maintaining CDC compliance.
              </p>
            </div>
          </div>
        </TitleContentSection>

        {/* Newsletter Signup */}
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl mx-auto text-center">
              <h3 className="text-3xl font-bold text-gray-800 mb-6">
                Stay Updated
              </h3>
              <p className="text-gray-600 mb-8">
                Subscribe to receive the latest research, guidelines, and best practices 
                for dental handpiece maintenance.
              </p>
              <form className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-blue-600 to-pink-500 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h3 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Implement Best Practices?
            </h3>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Put your knowledge into action with RiteWipe's proven handpiece 
              cleaning solution.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/purchase-options"
                className="inline-block bg-white text-blue-600 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Order RiteWipe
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