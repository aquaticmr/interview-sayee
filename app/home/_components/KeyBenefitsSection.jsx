'use client';

import { useEffect, useRef } from 'react';
import { Inter } from 'next/font/google';
import {
  BeakerIcon,
  ChatBubbleLeftRightIcon,
  Cog6ToothIcon,
} from '@heroicons/react/24/solid';
import { motion, useAnimation, useInView } from 'framer-motion';

const inter = Inter({ subsets: ['latin'] });

const IconFeatureCard = ({ title, description, icon, index }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const controls = useAnimation();

  useEffect(() => {
    if (inView) {
      controls.start({ opacity: 1, y: 0 });
    }
  }, [inView, controls]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={controls}
      transition={{
        duration: 0.6,
        delay: index * 0.15,
        ease: 'easeOut',
      }}
      whileHover={{ scale: 1.03 }}
      className="relative rounded-3xl bg-gradient-to-br from-pink-500 via-purple-500 to-pink-500 p-[2px] pt-[6px]"
    >
      <div className="rounded-[calc(1.5rem-2px)] bg-white h-full w-full p-6 md:p-8 text-center flex flex-col items-center shadow-md transition-all duration-300">
        <div className="h-16 w-16 mb-4 flex items-center justify-center">
          {icon}
        </div>
        <h3 className={`text-xl font-semibold mb-2 ${inter.className}`}>{title}</h3>
        <p className={`text-gray-600 ${inter.className}`}>{description}</p>
      </div>
    </motion.div>
  );
};

const KeyFeatureSection = () => {
  const features = [
    {
      title: "AI-Powered Questioning",
      description:
        "Simulate realistic interview scenarios with AI-generated questions tailored to the role.",
      icon: <ChatBubbleLeftRightIcon className="h-8 w-8 text-purple-600" />,
    },
    {
      title: "Instant Performance Feedback",
      description:
        "Receive immediate analysis of your responses, highlighting strengths and areas for improvement.",
      icon: <BeakerIcon className="h-8 w-8 text-purple-600" />,
    },
    {
      title: "Customizable Interview Settings",
      description:
        "Adjust difficulty, industry, and job role to personalize your interview practice.",
      icon: <Cog6ToothIcon className="h-8 w-8 text-purple-600" />,
    },
  ];

  return (
    <div className="bg-gradient-to-t from-purple-50 via-pink-50 to-white py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className={`text-3xl font-extrabold text-gray-900 text-center mb-8 ${inter.className}`}>
          Practice Smarter, Interview Better
        </h2>
        <p className={`text-lg text-gray-700 text-center mb-8 ${inter.className}`}>
          Sharpen your interview skills and build confidence with our AI-powered platform. Get personalized feedback and ace your next interview.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <IconFeatureCard key={index} index={index} {...feature} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default KeyFeatureSection;
