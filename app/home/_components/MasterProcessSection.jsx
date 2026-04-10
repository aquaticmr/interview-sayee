'use client';

import React, { useState, useRef, useEffect } from 'react';
import clsx from 'clsx';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer'; // For triggering animations on scroll
import { IoIosArrowForward, IoIosArrowBack } from 'react-icons/io'; // Icons for scrolling

const steps = [
  {
    title: 'Set Up Your Process',
    description:
      'Select from different hiring formats and let our AI customize the process for your target role.',
  },
  {
    title: 'Practice Screening',
    description:
      'Have efficient resume screening with AI at your own pace.',
  },
  {
    title: 'Get Instant Feedback',
    description:
      'Receive detailed performance insights and actionable recommendations after each screening session.',
  },
  {
    title: 'Build Confidence',
    description:
      'Review your screening records, track your improvement, and prepare effectively for real hiring.',
  },
];

const MasterProcessSection = () => {
  const [activeStep, setActiveStep] = useState(0); // Start from 0
  const containerRef = useRef(null);
  const { ref: sectionRef, inView: sectionInView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const handleStepClick = (index) => {
    setActiveStep(index);
    scrollToStep(index);
  };

  const scrollToStep = (index) => {
    if (!containerRef.current) return;
    const stepWidth = containerRef.current.children[0].offsetWidth; // Get width of one step
    const newScrollPosition = stepWidth * index;
    containerRef.current.scrollTo({
      left: newScrollPosition,
      behavior: 'smooth',
    });
  };

  const handleNext = () => {
    setActiveStep((prev) => Math.min(prev + 1, steps.length - 1));
    scrollToStep(activeStep + 1);
  };

  const handlePrev = () => {
    setActiveStep((prev) => Math.max(prev - 1, 0));
    scrollToStep(activeStep - 1);
  };

  const variants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.2 } },
  };


  // Center active step logic
  useEffect(() => {
    if (containerRef.current) {
      const container = containerRef.current;
      const activeElement = container.children[activeStep];

      if (activeElement) {
        const containerWidth = container.offsetWidth;
        const elementWidth = activeElement.offsetWidth;
        const scrollPosition = activeElement.offsetLeft - (containerWidth - elementWidth) / 2;


        container.scrollTo({
          left: scrollPosition,
          behavior: 'smooth',
        });
      }
    }
  }, [activeStep]);


  return (
    <section ref={sectionRef} className="bg-gradient-to-b from-purple-50 to-white py-16 px-4">
      <div className="container mx-auto text-center mb-8">
        <motion.h2
          variants={variants}
          initial="hidden"
          animate={sectionInView ? "visible" : "hidden"}
          className="text-3xl font-semibold text-gray-800 mb-4"
        >
          Our Streamlined Process
        </motion.h2>
        <motion.p
          variants={variants}
          initial="hidden"
          animate={sectionInView ? "visible" : "hidden"}
          className="text-gray-600 max-w-2xl mx-auto"
        >
          Experience a seamless journey with our AI-powered screening process.
          Follow these steps to efficiently find the perfect candidate.
        </motion.p>
      </div>

      <div className="relative">
        <button
          onClick={handlePrev}
          disabled={activeStep === 0}
          className={clsx(
            'absolute left-0 top-1/2 -translate-y-1/2 bg-white bg-opacity-50 hover:bg-opacity-75 text-gray-700 p-2 rounded-full shadow-md transition-colors duration-200',
            { 'opacity-50 cursor-not-allowed': activeStep === 0 }
          )}
          style={{ zIndex: 10 }} // Ensure buttons are above
        >
          <IoIosArrowBack size={24} />
        </button>

        <button
          onClick={handleNext}
          disabled={activeStep === steps.length - 1}
          className={clsx(
            'absolute right-0 top-1/2 -translate-y-1/2 bg-white bg-opacity-50 hover:bg-opacity-75 text-gray-700 p-2 rounded-full shadow-md transition-colors duration-200',
            { 'opacity-50 cursor-not-allowed': activeStep === steps.length - 1 }
          )}
          style={{ zIndex: 10 }} // Ensure buttons are above
        >
          <IoIosArrowForward size={24} />
        </button>

        <div
          ref={containerRef}
          className="overflow-x-scroll scrollbar-hide flex gap-4 py-6 px-4 justify-center" // Removed cursor-grab and manual drag
          style={{ minWidth: '100%', width: '100%' }}
        >
          {steps.map((step, idx) => (
            <motion.div
              key={idx}
              onClick={() => handleStepClick(idx)}
              className={clsx(
                'relative flex flex-col justify-between px-6 py-5 w-72 min-w-[18rem] cursor-pointer group transition-all duration-300 rounded-lg shadow-md hover:shadow-lg',
                'border border-gray-100 bg-white',
                { 'z-10': idx === activeStep }
              )}
              style={{
                clipPath:
                  idx === 0
                    ? 'polygon(0 0, 100% 0, calc(100% - 10px) 50%, 100% 100%, 0 100%)'
                    : idx === steps.length - 1
                      ? 'polygon(10px 0, 100% 0, 100% 100%, 10px 100%, 0 50%)'
                      : 'polygon(10px 0, 100% 0, calc(100% - 10px) 50%, 100% 100%, 10px 100%, 0 50%)',
              }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="flex items-center mb-3">
                <motion.div
                  className={clsx(
                    'h-10 w-10 rounded-full border-2 flex items-center justify-center text-sm font-semibold transition-colors',
                    idx === activeStep
                      ? 'border-indigo-600 text-indigo-600'
                      : 'border-gray-300 text-gray-400'
                  )}
                  transition={{ duration: 0.3 }}
                >
                  {String(idx + 1).padStart(2, '0')}
                </motion.div>
              </div>
              <div>
                <motion.h4
                  className={clsx(
                    'text-sm font-medium mb-1',
                    idx === activeStep ? 'text-indigo-600' : 'text-gray-800'
                  )}
                  transition={{ duration: 0.3 }}
                >
                  {step.title}
                </motion.h4>
                <p className="text-sm text-gray-500">{step.description}</p>
              </div>

              {/* Active underline */}
              {idx === activeStep && (
                <motion.div
                  layoutId="active-underline"
                  className="absolute bottom-0 left-0 right-0 h-1 bg-indigo-600 rounded-t-sm"
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MasterProcessSection;