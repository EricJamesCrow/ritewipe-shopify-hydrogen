import {type MetaFunction} from '@remix-run/react';
import TitleContentSection from '~/components/TitleContentSection';
import TwoColumnSection from '~/components/TwoColumnSection';
import Spacer from '~/components/Spacer';

export const meta: MetaFunction = () => {
  return [
    {title: 'Contact RiteWipe - Get In Touch'},
    {
      name: 'description',
      content: 'Contact RiteWipe for questions about handpiece cleaning, order assistance, or to request free samples. We\'re here to help your dental practice.',
    },
  ];
};

export default function Contact() {
  return (
    <div className="bg-white">
      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-b from-blue-600 to-pink-500 text-white py-16 lg:py-24">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-helvetica mb-6">
                Contact Us
              </h1>
              <p className="text-xl md:text-2xl font-light font-montserrat">
                We're here to help you protect your practice the Rite Way
              </p>
            </div>
          </div>
        </section>

        <Spacer height={20} />

        {/* Contact Information */}
        <TitleContentSection title="Get In Touch">
          <p className="text-center mb-12">
            Our team of dental industry experts is ready to assist you with product 
            information, ordering, or any questions about handpiece maintenance and compliance.
          </p>
        </TitleContentSection>

        {/* Contact Methods */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="grid md:grid-cols-3 gap-8 mb-16">
                
                {/* Phone */}
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">Phone Support</h3>
                  <p className="text-gray-600 mb-4">
                    Speak directly with our dental experts
                  </p>
                  <a 
                    href="tel:1-877-947-3123" 
                    className="text-blue-600 font-semibold text-lg hover:text-blue-800"
                  >
                    1-877-WIPE-123
                  </a>
                  <p className="text-sm text-gray-500 mt-2">
                    Monday - Friday, 8 AM - 6 PM EST
                  </p>
                </div>

                {/* Email */}
                <div className="text-center">
                  <div className="w-16 h-16 bg-pink-500 rounded-full mx-auto mb-6 flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">Email Support</h3>
                  <p className="text-gray-600 mb-4">
                    Send us your questions anytime
                  </p>
                  <a 
                    href="mailto:support@ritewipe.com" 
                    className="text-pink-600 font-semibold text-lg hover:text-pink-800"
                  >
                    support@ritewipe.com
                  </a>
                  <p className="text-sm text-gray-500 mt-2">
                    Response within 24 hours
                  </p>
                </div>

                {/* Live Chat */}
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">Live Chat</h3>
                  <p className="text-gray-600 mb-4">
                    Get instant answers to your questions
                  </p>
                  <button className="text-green-600 font-semibold text-lg hover:text-green-800">
                    Start Chat
                  </button>
                  <p className="text-sm text-gray-500 mt-2">
                    Available during business hours
                  </p>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* Contact Forms */}
        <TwoColumnSection
          leftColumn={
            <div className="bg-white border border-gray-200 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">General Inquiry</h3>
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700 mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      id="firstName"
                      name="firstName"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      id="lastName"
                      name="lastName"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label htmlFor="practiceType" className="block text-sm font-medium text-gray-700 mb-2">
                    Practice Type
                  </label>
                  <select
                    id="practiceType"
                    name="practiceType"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Select practice type</option>
                    <option value="general">General Dentistry</option>
                    <option value="specialist">Specialist Practice</option>
                    <option value="clinic">Dental Clinic</option>
                    <option value="hospital">Hospital Dentistry</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    placeholder="Tell us how we can help you..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-3 px-6 rounded-md hover:bg-blue-700 transition-colors font-semibold"
                >
                  Send Message
                </button>
              </form>
            </div>
          }
          rightColumn={
            <div className="bg-gradient-to-br from-pink-50 to-blue-50 border border-pink-200 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Request Free Samples</h3>
              <p className="text-gray-600 mb-6">
                Experience the RiteWipe difference in your practice. Request your free sample 
                package today and see why dental professionals are making the switch.
              </p>
              
              <form className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="sampleFirstName" className="block text-sm font-medium text-gray-700 mb-2">
                      First Name *
                    </label>
                    <input
                      type="text"
                      id="sampleFirstName"
                      name="sampleFirstName"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                    />
                  </div>
                  <div>
                    <label htmlFor="sampleLastName" className="block text-sm font-medium text-gray-700 mb-2">
                      Last Name *
                    </label>
                    <input
                      type="text"
                      id="sampleLastName"
                      name="sampleLastName"
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="sampleEmail" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="sampleEmail"
                    name="sampleEmail"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />
                </div>

                <div>
                  <label htmlFor="practiceName" className="block text-sm font-medium text-gray-700 mb-2">
                    Practice Name *
                  </label>
                  <input
                    type="text"
                    id="practiceName"
                    name="practiceName"
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />
                </div>

                <div>
                  <label htmlFor="sampleAddress" className="block text-sm font-medium text-gray-700 mb-2">
                    Mailing Address *
                  </label>
                  <textarea
                    id="sampleAddress"
                    name="sampleAddress"
                    rows={3}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                    placeholder="Street address, city, state, zip code"
                  ></textarea>
                </div>

                <div>
                  <label htmlFor="handpieceCount" className="block text-sm font-medium text-gray-700 mb-2">
                    Number of Handpieces
                  </label>
                  <select
                    id="handpieceCount"
                    name="handpieceCount"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-pink-500"
                  >
                    <option value="">Select range</option>
                    <option value="1-5">1-5 handpieces</option>
                    <option value="6-15">6-15 handpieces</option>
                    <option value="16-30">16-30 handpieces</option>
                    <option value="30+">30+ handpieces</option>
                  </select>
                </div>

                <div className="flex items-start">
                  <input
                    type="checkbox"
                    id="newsletter"
                    name="newsletter"
                    className="mt-1 mr-3"
                  />
                  <label htmlFor="newsletter" className="text-sm text-gray-600">
                    I would like to receive educational materials and updates about dental 
                    handpiece maintenance best practices.
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-pink-500 to-blue-600 text-white py-3 px-6 rounded-md hover:from-pink-600 hover:to-blue-700 transition-colors font-semibold"
                >
                  Request Free Samples
                </button>
              </form>

              <div className="mt-6 p-4 bg-white rounded-md border border-gray-200">
                <h4 className="font-semibold text-gray-800 mb-2">Your Sample Package Includes:</h4>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• 10 RiteWipe cleaning wipes</li>
                  <li>• Detailed usage instructions</li>
                  <li>• Educational materials</li>
                  <li>• Special pricing offer</li>
                </ul>
              </div>
            </div>
          }
          className="py-16"
        />

        {/* Office Information */}
        <section className="bg-gray-50 py-16">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
                Our Office
              </h2>
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">RiteWipe LLC</h3>
                  <div className="space-y-3 text-gray-600">
                    <p className="flex items-start">
                      <svg className="w-5 h-5 text-blue-600 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <span>
                        123 Innovation Drive<br />
                        Suite 456<br />
                        Medical Technology Park<br />
                        Orlando, FL 32801
                      </span>
                    </p>
                    <p className="flex items-center">
                      <svg className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                      <span>1-877-WIPE-123 (1-877-947-3123)</span>
                    </p>
                    <p className="flex items-center">
                      <svg className="w-5 h-5 text-blue-600 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <span>info@ritewipe.com</span>
                    </p>
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-4">Business Hours</h3>
                  <div className="space-y-2 text-gray-600">
                    <div className="flex justify-between">
                      <span>Monday - Friday:</span>
                      <span>8:00 AM - 6:00 PM EST</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Saturday:</span>
                      <span>9:00 AM - 2:00 PM EST</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Sunday:</span>
                      <span>Closed</span>
                    </div>
                  </div>
                  <div className="mt-6">
                    <h4 className="text-lg font-semibold text-gray-800 mb-2">After Hours Support</h4>
                    <p className="text-gray-600 text-sm">
                      For urgent inquiries, please email us at 
                      <a href="mailto:urgent@ritewipe.com" className="text-blue-600 hover:text-blue-800 ml-1">
                        urgent@ritewipe.com
                      </a>. 
                      We monitor this inbox 24/7 and will respond to critical issues within 2 hours.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Spacer height={30} />
      </main>
    </div>
  );
}