import React from 'react';
import HeroSection from '@/components/HeroSection';
import CredibilityRail from '@/components/CredibilityRail';
import SelectedWorksSection from '@/components/SelectedWorksSection';
import WebsiteWorksSection from '@/components/WebsiteWorksSection';
import AboutSkillsSection from '@/components/AboutSkillsSection';
import FooterSection from '@/components/FooterSection';

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <CredibilityRail />
      <SelectedWorksSection />
      <WebsiteWorksSection />
      <AboutSkillsSection />
      <FooterSection />
    </main>
  );
}
