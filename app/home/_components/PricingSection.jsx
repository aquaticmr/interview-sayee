"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Element } from 'react-scroll';

const PricingCard = () => {
  const [isYearly, setIsYearly] = useState(false);
  const [selectedCard, setSelectedCard] = useState(1); // Default to middle card (index 1)

  useEffect(() => {
    // Set default selected card on mount
    setSelectedCard(1);
  }, []);

  const togglePricing = () => {
    setIsYearly(!isYearly);
  };

  const freePlan = {
    title: 'Free',
    monthlyPrice: 0,
    yearlyPrice: 0,
    priceSuffix: 'user/month',
    description: 'For individuals',
    features: [
      'Access to core features',
      'Up to users included',
      '10GB cloud storage',
      'Standard email support',
    ],
    badge: 'Startup',
    isPopular: false,
  };

  const premiumPlan = {
    title: 'Premium',
    monthlyPrice: 45,
    yearlyPrice: 450,
    priceSuffix: 'user/month',
    description: 'Best for small teams',
    features: [
      'Everything in free',
      'Up to 50 users',
      '100GB cloud storage',
      'Priority support with chat',
      'Access to advanced integrations',
    ],
    badge: 'Commercial',
    isPopular: false,
  };

  const platinumPlan = {
    title: 'Platinum',
    monthlyPrice: 75,
    yearlyPrice: 750,
    priceSuffix: 'user/month',
    description: 'Designed for companies',
    features: [
      'Everything in premium',
      'Unlimited users',
      'Customizable storage options',
      'Dedicated account manager',
    ],
    badge: 'Enterprise',
    isPopular: false,
  };

  const planCards = [freePlan, premiumPlan, platinumPlan];

  const getPrice = (plan) => {
    return isYearly ? plan.yearlyPrice : plan.monthlyPrice;
  };

  const handleCardClick = (index) => {
    setSelectedCard(index);
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <Element name="pricing">
    <div className="flex flex-col items-center justify-center min-h-screen bg-purple-100">
      <div className="flex items-center mb-8 space-x-4">
        <span className={`font-semibold text-gray-700 ${!isYearly ? 'text-blue-500' : ''}`}>Monthly</span>
        <label className="inline-flex relative items-center cursor-pointer">
          <input
            type="checkbox"
            value=""
            className="sr-only peer"
            checked={isYearly}
            onChange={togglePricing}
          />
          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
        </label>
        <span className={`font-semibold text-gray-700 ${isYearly ? 'text-blue-500' : ''}`}>Yearly</span>
        {isYearly && <span className="text-green-500 font-semibold">20% Off</span>}
      </div>

      <div className="flex flex-col md:flex-row space-y-8 md:space-x-8 md:space-y-0 overflow-x-hidden overflow-y-hidden py-4">
        {planCards.map((plan, index) => {
          const isSelected = selectedCard === index;
          return (
            <motion.div
              key={index}
              className={`rounded-xl shadow-md overflow-hidden transition-transform transform hover:scale-105 cursor-pointer ${
                isSelected ? 'border-2 border-purple-500' : ''
              } ${isSelected ? 'ring-2 ring-blue-500' : ''}`}
              style={{ width: '300px', backgroundColor: 'white', minWidth: '300px' }}
              onClick={() => handleCardClick(index)}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
            >
              {isSelected && (
                <div className="bg-gradient-to-r from-pink-500 to-purple-500 text-white text-center py-2 font-semibold">
                  Most Popular
                </div>
              )}

              <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-2xl font-semibold text-gray-800">{plan.title}</h3>
                  {plan.badge && (
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-purple-100 text-purple-700 uppercase">
                      {plan.badge}
                    </span>
                  )}
                </div>
                <div className="text-4xl font-bold text-gray-900 mb-2">
                  ${getPrice(plan)} <span className="text-base text-gray-600">/{plan.priceSuffix}</span>
                </div>
                <p className="text-gray-700 mb-4">{plan.description}</p>

                <ul className="mb-4">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center mb-2 text-gray-600">
                      <svg
                        className="w-4 h-4 mr-2 text-green-500"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                <button
                  className={`w-full py-3 rounded-md font-semibold text-white transition-colors duration-200 ${
                    isSelected
                      ? 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Get Started
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
    </Element>
  );
};

export default PricingCard;