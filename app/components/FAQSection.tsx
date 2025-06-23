import {useState} from 'react';
import {motion, AnimatePresence} from 'framer-motion';

interface FAQItem {
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    question: 'Why shouldn\'t I use disinfectant wipes on handpieces?',
    answer:
      'Disinfectant wipes contain harsh chemicals like alcohols, chlorides, and hydrogen peroxide that penetrate handpiece crevices and cause rust, corrosion, and premature failure. The CDC specifically advises against using disinfectants on handpieces before sterilization. RiteWipe provides the proper cleaning without damaging chemicals.',
  },
  {
    question: 'How is RiteWipe different from regular cleaning wipes?',
    answer:
      'RiteWipe is the first and only handpiece cleaning wipe specifically designed for dental equipment. It features a pH-neutral formula without harsh chemicals, follows CDC guidelines, and has been proven to reduce repair costs by 65%. Unlike disinfectant wipes, it won\'t damage your expensive equipment.',
  },
  {
    question: 'Is RiteWipe CDC compliant?',
    answer:
      'Yes! RiteWipe is 100% CDC compliant. The CDC guidelines specify that handpieces should be cleaned (not disinfected) before sterilization. RiteWipe provides thorough cleaning without the corrosive chemicals found in disinfectants, making it the perfect pre-sterilization solution.',
  },
  {
    question: 'How much can I save by switching to RiteWipe?',
    answer:
      'Based on extensive testing and repair record analysis from leading U.S. repair companies, practices using RiteWipe see an average 65% reduction in handpiece repair frequency and costs. For a typical practice, this can mean thousands of dollars in savings annually.',
  },
  {
    question: 'What makes RiteWipe safe for my staff?',
    answer:
      'RiteWipe\'s pH-neutral formula eliminates harsh chemicals, pungent odors, and sticky residues. It reduces chemical exposure up to 400-fold compared to disinfectant wipes, creating a safer work environment for your team while maintaining effective cleaning.',
  },
  {
    question: 'How do I use RiteWipe in my practice?',
    answer:
      'Simply wipe down your handpieces with RiteWipe after each use and before sterilization. The pre-moistened wipes remove debris and bioburden without leaving residue. No rinsing required - just wipe, then proceed with your normal sterilization process.',
  },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{opacity: 0, y: 20}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.6}}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-lg text-gray-600">
            Everything you need to know about protecting your handpieces
          </p>
        </motion.div>

        <div className="space-y-4">
          {faqItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{opacity: 0, y: 20}}
              animate={{opacity: 1, y: 0}}
              transition={{duration: 0.5, delay: index * 0.1}}
              className="border border-gray-200 rounded-lg overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 text-left bg-white hover:bg-gray-50 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-inset"
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-gray-900 pr-4">
                    {item.question}
                  </h3>
                  <motion.div
                    animate={{rotate: openIndex === index ? 180 : 0}}
                    transition={{duration: 0.3}}
                    className="flex-shrink-0"
                  >
                    <svg
                      className="w-5 h-5 text-gray-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </motion.div>
                </div>
              </button>

              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    id={`faq-answer-${index}`}
                    initial={{height: 0, opacity: 0}}
                    animate={{height: 'auto', opacity: 1}}
                    exit={{height: 0, opacity: 0}}
                    transition={{duration: 0.3, ease: 'easeInOut'}}
                    className="overflow-hidden"
                  >
                    <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
                      <p className="text-gray-700 leading-relaxed">
                        {item.answer}
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{opacity: 0, y: 20}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.6, delay: 0.6}}
          className="mt-12 text-center bg-gradient-to-r from-blue-50 to-pink-50 rounded-2xl p-8"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Still have questions?
          </h3>
          <p className="text-gray-600 mb-6">
            Our team is here to help you make the switch to better handpiece
            care
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3 bg-white text-blue-600 font-semibold rounded-full shadow-md hover:shadow-lg transition-all duration-300 border border-blue-100"
            >
              Contact Support
            </a>
            <a
              href="/products/ritewipe"
              className="inline-flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600 to-pink-600 text-white font-semibold rounded-full shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              Shop RiteWipe
              <svg
                className="ml-2 w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
