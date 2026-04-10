'use client';

import React from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { useEffect } from 'react';
import {
  BriefcaseIcon,
  VideoCameraIcon,
  MicrophoneIcon,
  ChartBarIcon,
  Squares2X2Icon,
  CheckCircleIcon,
} from '@heroicons/react/24/outline';


const FeatureItem = ({ icon, title, description, variants }) => {
  return (
    <motion.div
      className="bg-white/30 backdrop-blur-md border border-white/20 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-[1.03]"
      variants={variants}
    >
      <div className="flex justify-center items-center w-14 h-14 mx-auto rounded-full bg-purple-100 text-purple-600 mb-4 shadow-inner">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-center text-gray-800 mb-2">{title}</h3>
      <p className="text-sm text-center text-gray-600">{description}</p>
    </motion.div>
  );
};

const AIInterviewAgentFeaturesSection = () => {
  const controls = useAnimation();
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  const sectionVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  const features = [
  {
    title: 'Role-Specific Questions',
    description: 'Our AI analyzes your saved job descriptions to generate relevant questions.',
    icon: <BriefcaseIcon className="w-6 h-6" />,
  },
  {
    title: 'Video Recording',
    description: 'Record interviews with video and audio to review your body language and tone.',
    icon: <VideoCameraIcon className="w-6 h-6" />,
  },
  {
    title: 'Live Transcription',
    description: 'Get real-time transcriptions of your interviews to review and identify areas for improvement.',
    icon: <MicrophoneIcon className="w-6 h-6" />,
  },
  {
    title: 'Performance Analytics',
    description: 'Receive detailed metrics on your interview performance, including speaking pace and response length.',
    icon: <ChartBarIcon className="w-6 h-6" />,
  },
  {
    title: 'Multiple Interview Types',
    description: 'Practice different interview formats including screening, technical, and cultural fit conversations.',
    icon: <Squares2X2Icon className="w-6 h-6" />,
  },
  {
    title: 'Instant Feedback',
    description: 'Get immediate, actionable feedback after each screening session with specific recommendations.',
    icon: <CheckCircleIcon className="w-6 h-6" />,
  },
];


  return (
    <motion.section
      ref={ref}
      className="bg-gradient-to-b from-white-100 via-pink-100 to-purple-100 py-24 px-4"
      variants={sectionVariants}
      initial="hidden"
      animate={controls}
    >
      <div className="max-w-6xl mx-auto">
        <motion.h2
          className="text-4xl sm:text-5xl font-extrabold text-center text-gray-800 mb-16"
          variants={itemVariants}
        >
          AI Interview Agent Features
        </motion.h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <FeatureItem
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
              variants={itemVariants}
            />
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default AIInterviewAgentFeaturesSection;