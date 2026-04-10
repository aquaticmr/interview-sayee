'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Element } from 'react-scroll';

const FAQSection = () => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const faqs = [
    {
      question: 'How does the AI evaluate candidates?',
      answer:
        'Our AI uses natural language processing and machine learning models to assess communication skills, technical accuracy, and behavioral responses.',
    },
    {
      question: 'Is the interview process customizable for different roles?',
      answer:
        'Yes! You can fully customize question sets, evaluation criteria, and difficulty levels for specific job roles.',
    },
    {
      question: 'Does the AI support multiple languages?',
      answer:
        'Yes, we support multiple languages for both questions and answers, making it ideal for global teams.',
    },
    {
      question: 'Can we integrate it with our ATS (Applicant Tracking System)?',
      answer:
        'Definitely. We offer integrations with popular ATS platforms like Greenhouse, Lever, Workable, and more.',
    },
    {
      question: 'What kind of reports or analytics do we get?',
      answer:
        'You get comprehensive performance reports, comparison metrics, and AI-driven hiring recommendations.',
    },
  ];

  const toggleFAQ = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const faqVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1 },
    }),
  };

  return (
    <Element name="faq">
      <div className="relative bg-gradient-to-b from-purple-100 via-pink-50 to-white py-16 overflow-hidden font-sans">
        <div className="absolute inset-0 md:hidden opacity-10 z-0">
          <Image
            src="/FAQ-section-image.avif"
            alt="FAQ Background"
            layout="fill"
            objectFit="cover"
            priority
          />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center">
          <div className="md:w-1/2 mb-8 md:mb-0">
            <h2 className="text-3xl font-extrabold text-gray-800 mb-4">Got Questions?</h2>
            <p className="text-gray-600 mb-6">
              Everything you need to know about using our AI interview platform effectively.
            </p>

            <div className="hidden md:block relative h-64 w-full md:w-4/5 mx-auto">
              <Image
                src="/FAQ-section-image.avif"
                alt="Question Mark"
                layout="fill"
                objectFit="contain"
                priority
              />
            </div>
          </div>

          <div className="md:w-1/2 w-full">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-xl shadow-md mb-4 p-4 cursor-pointer"
                onClick={() => toggleFAQ(index)}
                variants={faqVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                custom={index}
              >
                <div className="flex justify-between items-center">
                  <h3 className="text-lg font-semibold text-gray-800">{faq.question}</h3>
                  <button>
                    {expandedIndex === index ? (
                      <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    ) : (
                      <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                    )}
                  </button>
                </div>
                {expandedIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-2 text-gray-600 overflow-hidden"
                  >
                    {faq.answer}
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </Element>
  );
};

export default FAQSection;