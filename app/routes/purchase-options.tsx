import {type MetaFunction} from '@remix-run/react';
import TitleContentSection from '~/components/TitleContentSection';
import TwoColumnSection from '~/components/TwoColumnSection';
import Spacer from '~/components/Spacer';

export const meta: MetaFunction = () => {
  return [
    {title: 'Purchase Options - Order RiteWipe Online'},
    {
      name: 'description',
      content: 'Order RiteWipe handpiece cleaning wipes online. Choose from various package sizes and subscription options for your dental practice.',
    },
  ];
};

export default function PurchaseOptions() {
  return (
    <div className="bg-white">
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-blue-600 to-pink-500 text-white py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-helvetica mb-6">
                Purchase Options
              </h1>
              <p className="text-xl md:text-2xl font-light font-montserrat">
                Choose the perfect RiteWipe solution for your dental practice
              </p>
            </div>
          </div>
        </section>

        <Spacer height={20} />

        {/* Product Options */}
        <TitleContentSection title="RiteWipe Package Options">
          <p className="text-center mb-12">
            Select from our range of package sizes designed to meet the needs of practices 
            of all sizes. All packages include our revolutionary Blue Dot Technology wipes.
          </p>
        </TitleContentSection>

        {/* Pricing Cards */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                
                {/* Starter Pack */}
                <div className="bg-white border-2 border-gray-200 rounded-lg p-8 text-center hover:border-blue-500 transition-colors">
                  <div className="mb-6">
                    <img 
                      src="https://ritewipe.com/wp-content/uploads/2024/08/RiteWipe-Handpiece-Images-3840_90.webp"
                      alt="RiteWipe Starter Pack"
                      className="w-full max-w-xs mx-auto"
                    />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Starter Pack</h3>
                  <div className="text-4xl font-bold text-blue-600 mb-2">$89</div>
                  <p className="text-gray-600 mb-6">100 wipes (5" x 7")</p>
                  <ul className="text-left space-y-2 mb-8">
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                      Perfect for small practices
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                      Blue Dot Technology
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                      pH-neutral formula
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                      CDC compliant
                    </li>
                  </ul>
                  <button className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                    Order Now
                  </button>
                </div>

                {/* Professional Pack - Most Popular */}
                <div className="bg-white border-2 border-pink-500 rounded-lg p-8 text-center relative">
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-pink-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                  <div className="mb-6 mt-4">
                    <img 
                      src="https://ritewipe.com/wp-content/uploads/2024/08/RiteWipe-Handpiece-Images-3840_90.webp"
                      alt="RiteWipe Professional Pack"
                      className="w-full max-w-xs mx-auto"
                    />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Professional Pack</h3>
                  <div className="text-4xl font-bold text-pink-500 mb-2">$249</div>
                  <p className="text-gray-600 mb-2">300 wipes (5" x 7")</p>
                  <p className="text-green-600 font-semibold mb-6">Save 20%</p>
                  <ul className="text-left space-y-2 mb-8">
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-pink-500 rounded-full mr-3"></span>
                      Ideal for busy practices
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-pink-500 rounded-full mr-3"></span>
                      Best value per wipe
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-pink-500 rounded-full mr-3"></span>
                      Free shipping included
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-pink-500 rounded-full mr-3"></span>
                      Priority customer support
                    </li>
                  </ul>
                  <button className="w-full bg-pink-500 text-white py-3 px-6 rounded-lg hover:bg-pink-600 transition-colors font-semibold">
                    Order Now
                  </button>
                </div>

                {/* Enterprise Pack */}
                <div className="bg-white border-2 border-gray-200 rounded-lg p-8 text-center hover:border-purple-500 transition-colors">
                  <div className="mb-6">
                    <img 
                      src="https://ritewipe.com/wp-content/uploads/2024/08/RiteWipe-Handpiece-Images-3840_90.webp"
                      alt="RiteWipe Enterprise Pack"
                      className="w-full max-w-xs mx-auto"
                    />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Enterprise Pack</h3>
                  <div className="text-4xl font-bold text-purple-600 mb-2">$599</div>
                  <p className="text-gray-600 mb-2">800 wipes (5" x 7")</p>
                  <p className="text-green-600 font-semibold mb-6">Save 30%</p>
                  <ul className="text-left space-y-2 mb-8">
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-purple-600 rounded-full mr-3"></span>
                      Large practices & clinics
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-purple-600 rounded-full mr-3"></span>
                      Maximum savings
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-purple-600 rounded-full mr-3"></span>
                      Dedicated account manager
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-purple-600 rounded-full mr-3"></span>
                      Flexible billing options
                    </li>
                  </ul>
                  <button className="w-full bg-purple-600 text-white py-3 px-6 rounded-lg hover:bg-purple-700 transition-colors font-semibold">
                    Order Now
                  </button>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* Subscription Options */}
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-light font-montserrat text-ritewipe-primary uppercase mb-8">
                Subscription Plans
              </h2>
              <p className="text-gray-700 mb-12">
                Never run out of RiteWipe with our convenient subscription service. 
                Enjoy automatic deliveries and additional savings.
              </p>
              
              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-lg shadow-lg">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Monthly Delivery</h3>
                  <div className="text-3xl font-bold text-blue-600 mb-4">Additional 10% Off</div>
                  <ul className="text-left space-y-3 mb-6">
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                      Automatic monthly deliveries
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                      Skip or cancel anytime
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                      Priority shipping
                    </li>
                  </ul>
                  <button className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition-colors font-semibold">
                    Subscribe Monthly
                  </button>
                </div>
                
                <div className="bg-white p-8 rounded-lg shadow-lg">
                  <h3 className="text-2xl font-bold text-gray-800 mb-4">Quarterly Delivery</h3>
                  <div className="text-3xl font-bold text-green-600 mb-4">Additional 15% Off</div>
                  <ul className="text-left space-y-3 mb-6">
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-green-600 rounded-full mr-3"></span>
                      Deliveries every 3 months
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-green-600 rounded-full mr-3"></span>
                      Maximum savings
                    </li>
                    <li className="flex items-center">
                      <span className="w-2 h-2 bg-green-600 rounded-full mr-3"></span>
                      Free expedited shipping
                    </li>
                  </ul>
                  <button className="w-full bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition-colors font-semibold">
                    Subscribe Quarterly
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Free Samples */}
        <TwoColumnSection
          leftColumn={
            <div className="bg-gradient-to-br from-blue-50 to-pink-50 p-8 rounded-lg text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-600 to-pink-500 rounded-full mx-auto mb-6 flex items-center justify-center">
                <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">Try Before You Buy</h3>
              <p className="text-gray-600 mb-6">
                Request free samples to experience the RiteWipe difference in your practice.
              </p>
              <button className="bg-gradient-to-r from-blue-600 to-pink-500 text-white px-8 py-3 rounded-lg hover:from-blue-700 hover:to-pink-600 transition-colors font-semibold">
                Request Free Samples
              </button>
            </div>
          }
          rightColumn={
            <div className="pl-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Sample Package Includes:</h3>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <span className="w-6 h-6 bg-blue-600 rounded-full flex-shrink-0 mr-4 mt-1 flex items-center justify-center">
                    <span className="text-white text-sm">✓</span>
                  </span>
                  <div>
                    <strong>10 RiteWipe cleaning wipes</strong>
                    <p className="text-gray-600">Enough for multiple handpiece cleanings</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="w-6 h-6 bg-blue-600 rounded-full flex-shrink-0 mr-4 mt-1 flex items-center justify-center">
                    <span className="text-white text-sm">✓</span>
                  </span>
                  <div>
                    <strong>Detailed usage instructions</strong>
                    <p className="text-gray-600">Step-by-step cleaning protocol</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="w-6 h-6 bg-blue-600 rounded-full flex-shrink-0 mr-4 mt-1 flex items-center justify-center">
                    <span className="text-white text-sm">✓</span>
                  </span>
                  <div>
                    <strong>Educational materials</strong>
                    <p className="text-gray-600">Research data and best practices</p>
                  </div>
                </li>
                <li className="flex items-start">
                  <span className="w-6 h-6 bg-blue-600 rounded-full flex-shrink-0 mr-4 mt-1 flex items-center justify-center">
                    <span className="text-white text-sm">✓</span>
                  </span>
                  <div>
                    <strong>Special pricing offer</strong>
                    <p className="text-gray-600">Exclusive discount for first-time orders</p>
                  </div>
                </li>
              </ul>
            </div>
          }
          className="py-16"
        />

        {/* Shipping & Support */}
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
                Shipping & Support
              </h2>
              <div className="grid md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Fast Shipping</h3>
                  <p className="text-gray-600">
                    Free shipping on orders over $200. Standard delivery 3-5 business days.
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-pink-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M12 12h.01" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Expert Support</h3>
                  <p className="text-gray-600">
                    Dedicated customer support team with dental industry expertise.
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-600 rounded-full mx-auto mb-4 flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">Satisfaction Guarantee</h3>
                  <p className="text-gray-600">
                    30-day money-back guarantee. If you're not satisfied, we'll refund your purchase.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Sales */}
        <section className="bg-gradient-to-r from-blue-600 to-pink-500 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <h3 className="text-3xl md:text-4xl font-bold mb-6">
              Need Help Choosing?
            </h3>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Our dental industry experts are here to help you select the perfect 
              RiteWipe solution for your practice needs.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:1-877-947-3123"
                className="inline-block bg-white text-blue-600 font-semibold py-3 px-8 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Call: 1-877-WIPE-123
              </a>
              <a
                href="/contact"
                className="inline-block border-2 border-white text-white font-semibold py-3 px-8 rounded-lg hover:bg-white hover:text-blue-600 transition-colors"
              >
                Contact Sales Team
              </a>
            </div>
          </div>
        </section>

        <Spacer height={30} />
      </main>
    </div>
  );
}