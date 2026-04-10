// app/page.js
"use client";

import React, { useRef } from 'react';
import HeroSection from './_components/HeroSection';
import KeyBenefitsSection from './_components/KeyBenefitsSection';
import AIInterviewActionSection from './_components/AIInterviewActionSection';
import MasterProcessSection from './_components/MasterProcessSection';
import AIInterviewAgentFeaturesSection from './_components/AIInterviewAgentFeaturesSection';
import PricingSection from './_components/PricingSection';
import FAQSection from './_components/FAQSection';

export default function HomePage() {
  const pricingSectionRef = useRef(null);
  const faqSectionRef = useRef(null);

  return (
    <div className="bg-white text-gray-900">
      <HeroSection />
      <KeyBenefitsSection />
      <AIInterviewActionSection />
      <MasterProcessSection />
      <AIInterviewAgentFeaturesSection />
      <PricingSection sectionRef={pricingSectionRef} />
      <FAQSection sectionRef={faqSectionRef} />
    </div>
  );
}