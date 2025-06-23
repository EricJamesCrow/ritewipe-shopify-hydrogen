import {useState, useEffect} from 'react';
import {motion, AnimatePresence} from 'framer-motion';

interface Testimonial {
  id: number;
  name: string;
  title: string;
  company: string;
  content: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: 'Dr. Sarah Johnson',
    title: 'Lead Dentist',
    company: 'Bright Smile Dental',
    content:
      'RiteWipe has completely transformed how we maintain our handpieces. We\'ve seen a 70% reduction in repair costs since switching from disinfectant wipes.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Michael Chen',
    title: 'Practice Manager',
    company: 'Premier Dental Care',
    content:
      'Finally, a product that follows CDC guidelines! Our staff loves the fresh scent and how easy it is to use. No more harsh chemical smells in our operatories.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Dr. Emily Rodriguez',
    title: 'Orthodontist',
    company: 'SmilePerfect Orthodontics',
    content:
      'The pH-neutral formula gives me peace of mind. Our expensive handpieces are lasting longer, and my team appreciates working with a safer product.',
    rating: 5,
  },
  {
    id: 4,
    name: 'James Thompson',
    title: 'Dental Hygienist',
    company: 'Family Dental Associates',
    content:
      'As someone who uses handpieces all day, I\'m thrilled to have RiteWipe. No sticky residue, no strong odors, just clean equipment ready for sterilization.',
    rating: 5,
  },
];

export default function TestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const handleNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setIsAutoPlaying(false);
    setCurrentIndex(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length,
    );
  };

  const handleDotClick = (index: number) => {
    setIsAutoPlaying(false);
    setCurrentIndex(index);
  };

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{opacity: 0, y: 20}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.6}}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            What Dental Professionals Say
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join thousands of practices that have made the switch to RiteWipe
          </p>
        </motion.div>

        <div className="relative">
          {/* Testimonial Container */}
          <div className="relative overflow-hidden rounded-2xl bg-white shadow-xl p-8 sm:p-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{opacity: 0, x: 100}}
                animate={{opacity: 1, x: 0}}
                exit={{opacity: 0, x: -100}}
                transition={{duration: 0.5, ease: 'easeInOut'}}
                className="text-center"
                onMouseEnter={() => setIsAutoPlaying(false)}
                onMouseLeave={() => setIsAutoPlaying(true)}
              >
                {/* Rating Stars */}
                <div className="flex justify-center mb-6">
                  {[...Array(testimonials[currentIndex].rating)].map(
                    (_, index) => (
                      <motion.svg
                        key={index}
                        initial={{opacity: 0, scale: 0}}
                        animate={{opacity: 1, scale: 1}}
                        transition={{delay: index * 0.1}}
                        className="w-6 h-6 text-yellow-400 fill-current"
                        viewBox="0 0 20 20"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </motion.svg>
                    ),
                  )}
                </div>

                {/* Quote */}
                <blockquote className="text-xl sm:text-2xl text-gray-700 mb-8 italic">
                  "{testimonials[currentIndex].content}"
                </blockquote>

                {/* Author Info */}
                <div>
                  <p className="text-lg font-semibold text-gray-900">
                    {testimonials[currentIndex].name}
                  </p>
                  <p className="text-gray-600">
                    {testimonials[currentIndex].title},{' '}
                    {testimonials[currentIndex].company}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Arrows */}
            <button
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
              aria-label="Previous testimonial"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>
            <button
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-white text-gray-800 p-2 rounded-full shadow-lg transition-all duration-200 hover:scale-110"
              aria-label="Next testimonial"
            >
              <svg
                className="w-6 h-6"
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
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => handleDotClick(index)}
                className={`transition-all duration-300 ${
                  index === currentIndex
                    ? 'w-8 h-2 bg-blue-600 rounded-full'
                    : 'w-2 h-2 bg-gray-300 rounded-full hover:bg-gray-400'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Trust Indicators */}
        <motion.div
          initial={{opacity: 0, y: 20}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.6, delay: 0.4}}
          className="mt-12 text-center"
        >
          <div className="flex flex-wrap justify-center items-center gap-8">
            <div className="text-center">
              <p className="text-3xl font-bold text-blue-600">5,000+</p>
              <p className="text-gray-600">Dental Practices</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-blue-600">65%</p>
              <p className="text-gray-600">Reduction in Repairs</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-blue-600">100%</p>
              <p className="text-gray-600">CDC Compliant</p>
            </div>
            <div className="text-center">
              <p className="text-3xl font-bold text-blue-600">4.9/5</p>
              <p className="text-gray-600">Average Rating</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
