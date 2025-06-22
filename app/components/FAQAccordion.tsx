import {useState} from 'react';

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  items: FAQItem[];
  defaultOpen?: number | null;
}

export default function FAQAccordion({
  items,
  defaultOpen = null,
}: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(defaultOpen);

  const toggleItem = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="space-y-2">
      {items.map((item, index) => (
        <div key={index} className="border-0">
          <button
            className={`
              w-full px-5 py-5 rounded-lg text-left transition-all duration-200 ease-in-out
              flex items-center justify-between gap-4
              ${
                openIndex === index
                  ? 'bg-ritewipe-primary text-white'
                  : 'bg-gray-100 text-gray-800 hover:bg-gray-200'
              }
            `}
            onClick={() => toggleItem(index)}
            aria-expanded={openIndex === index}
            aria-controls={`faq-answer-${index}`}
          >
            <span className="font-medium text-base flex-1">
              {item.question}
            </span>
            <span className="text-2xl font-light flex-shrink-0 w-6 text-center">
              {openIndex === index ? '−' : '+'}
            </span>
          </button>

          <div
            id={`faq-answer-${index}`}
            className={`
              overflow-hidden transition-all duration-300 ease-in-out
              ${openIndex === index ? 'max-h-[1000px]' : 'max-h-0'}
            `}
          >
            <div className="px-8 py-8 bg-white">
              <div className="text-gray-700 leading-relaxed whitespace-pre-line">
                {item.answer}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
