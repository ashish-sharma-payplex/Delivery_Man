'use client';

import { useState } from 'react';

const faqs = [
  {
    question: 'How do I register as a Delivery Partner?',
    answer: 'You can register by filling out the registration form on our website and submitting the required documents.'
  },
  {
    question: 'What are the working hours?',
    answer: 'You can choose your own working hours, whether it is 2, 4, or 8 hours per day.'
  },
  {
    question: 'How do I get paid?',
    answer: 'Payments are made weekly directly to your bank account.'
  },
  {
    question: 'Is there any insurance coverage?',
    answer: 'Yes, we provide insurance coverage to protect you and your loved ones.'
  },
  {
    question: 'How can I track my deliveries?',
    answer: 'Our app provides real-time tracking of your deliveries for your convenience.'
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleIndex = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-white dark:bg-swiggy-dark">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl">
        <h2 className="text-3xl font-bold text-swiggy-dark dark:text-white mb-8 text-center">
          Frequently Asked Questions
        </h2>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="border border-swiggy-gray dark:border-swiggy-dark rounded-lg">
              <button
                onClick={() => toggleIndex(index)}
                className="w-full bg-[#ff9f1c6b] flex justify-between items-center px-6 py-4 text-left text-swiggy-dark dark:text-white font-medium focus:outline-none"
                aria-expanded={openIndex === index}
              >
                <span>{faq.question}</span>
                <svg
                  className={`w-5 h-5 transform transition-transform duration-300 ${openIndex === index ? 'rotate-180' : 'rotate-0'}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4 text-swiggy-dark/80 dark:text-white/80">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
