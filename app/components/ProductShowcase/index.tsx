import {useState, useEffect} from 'react';
import {motion, AnimatePresence} from 'framer-motion';

interface ProductFeature {
  icon: string;
  title: string;
  description: string;
}

const features: ProductFeature[] = [
  {
    icon: '🦠',
    title: 'CDC Compliant',
    description:
      'Follows CDC guidelines for handpiece maintenance - cleaning, not disinfecting',
  },
  {
    icon: '🛡️',
    title: 'Protects Equipment',
    description: 'Reduces repair costs by 65% and extends handpiece lifespan',
  },
  {
    icon: '🌿',
    title: 'pH Neutral Formula',
    description: 'No harsh chemicals, alcohols, or corrosive agents',
  },
  {
    icon: '✨',
    title: 'Fresh & Clean',
    description: 'Pleasant scent with no sticky residue or strong odors',
  },
];

export default function ProductShowcase() {
  const [activeFeature, setActiveFeature] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!isHovered) {
      const interval = setInterval(() => {
        setActiveFeature((prev) => (prev + 1) % features.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [isHovered]);

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-pink-50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{opacity: 0, y: 20}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.6}}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Why RiteWipe is Different
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            The only handpiece cleaning wipe designed specifically for dental
            professionals
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Product Display */}
          <motion.div
            className="relative"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <div className="relative aspect-square max-w-md mx-auto">
              {/* Animated background circles */}
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400 to-pink-400 opacity-20"
                animate={{
                  scale: [1, 1.1, 1],
                  rotate: [0, 180, 360],
                }}
                transition={{
                  duration: 20,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />
              <motion.div
                className="absolute inset-4 rounded-full bg-gradient-to-r from-pink-400 to-blue-400 opacity-20"
                animate={{
                  scale: [1.1, 1, 1.1],
                  rotate: [360, 180, 0],
                }}
                transition={{
                  duration: 15,
                  repeat: Infinity,
                  ease: 'linear',
                }}
              />

              {/* Product Image */}
              <motion.div
                className="relative z-10 w-full h-full flex items-center justify-center"
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              >
                <img
                  src="https://cdn.shopify.com/s/files/1/0934/3519/9809/files/RiteWipe-Pouch-Hand-desktop-sleeved.webp"
                  alt="RiteWipe Product"
                  className="w-3/4 h-3/4 object-contain drop-shadow-2xl"
                />
              </motion.div>

              {/* Feature indicators */}
              <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
                {features.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveFeature(index)}
                    className={`w-2 h-2 rounded-full transition-all duration-300 ${
                      index === activeFeature
                        ? 'bg-blue-600 w-8'
                        : 'bg-gray-300 hover:bg-gray-400'
                    }`}
                    aria-label={`View feature ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Features Display */}
          <div className="space-y-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeFeature}
                initial={{opacity: 0, x: 20}}
                animate={{opacity: 1, x: 0}}
                exit={{opacity: 0, x: -20}}
                transition={{duration: 0.5}}
                className="bg-white rounded-lg shadow-lg p-8"
              >
                <div className="text-4xl mb-4">
                  {features[activeFeature].icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">
                  {features[activeFeature].title}
                </h3>
                <p className="text-gray-600 text-lg">
                  {features[activeFeature].description}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Static feature list */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {features.map((feature, index) => (
                <motion.button
                  key={index}
                  onClick={() => setActiveFeature(index)}
                  className={`text-left p-4 rounded-lg transition-all duration-300 ${
                    index === activeFeature
                      ? 'bg-blue-100 border-2 border-blue-500'
                      : 'bg-gray-50 border-2 border-transparent hover:bg-gray-100'
                  }`}
                  whileHover={{scale: 1.02}}
                  whileTap={{scale: 0.98}}
                >
                  <div className="text-2xl mb-1">{feature.icon}</div>
                  <div className="font-semibold text-sm">{feature.title}</div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <motion.div
          initial={{opacity: 0, y: 20}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.6, delay: 0.4}}
          className="text-center mt-16"
        >
          <a
            href="/products/ritewipe"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-pink-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            Shop RiteWipe Now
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
        </motion.div>
      </div>
    </section>
  );
}
