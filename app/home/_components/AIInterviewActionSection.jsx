'use client';

import React, { useRef, useEffect } from 'react';
import { motion, useAnimation, useInView } from 'framer-motion';

const AIInterviewActionSection = () => {
  const textRef = useRef(null);
  const imgRef = useRef(null);

  const textControls = useAnimation();
  const imgControls = useAnimation();

  const textInView = useInView(textRef, { once: true, margin: '-100px' });
  const imgInView = useInView(imgRef, { once: true, margin: '-100px' });

  useEffect(() => {
    if (textInView) {
      textControls.start({ opacity: 1, x: 0 });
    }
    if (imgInView) {
      imgControls.start({ opacity: 1, x: 0 });
    }
  }, [textInView, imgInView, textControls, imgControls]);

  return (
    <section className="bg-purple-50 py-20">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center px-4">
        {/* Text Content */}
        <motion.div
          ref={textRef}
          initial={{ opacity: 0, x: -50 }}
          animate={textControls}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="order-2 md:order-1"
        >
          <h2 className="text-3xl sm:text-4xl font-semibold mb-6 text-gray-800 leading-tight">
            Take a look at our AI Interview Agent in action
          </h2>
          <p className="text-gray-700 text-lg mb-8">
            See how our AI Interview Agent can transform your hiring process. Experience unbiased, efficient, and effective interviews.
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            className="bg-purple-500 hover:bg-pink-500 text-white font-semibold py-3 px-8 rounded-full text-lg transition-colors duration-300 shadow-md cursor-pointer"
          >
            Learn More About AI Interviewer
          </motion.button>
        </motion.div>

        {/* Image Content */}
        <motion.div
          ref={imgRef}
          initial={{ opacity: 0, x: 50 }}
          animate={imgControls}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="order-1 md:order-2"
        >
          <motion.div
            whileHover={{ scale: 1.02 }}
            className="rounded-xl overflow-hidden shadow-xl"
          >
            <img
              src="AiInterview-action-section-image.webp"
              alt="AI Interviewer"
              className="object-cover w-full h-full rounded-xl transition-transform duration-300 ease-in-out"
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default AIInterviewActionSection;
