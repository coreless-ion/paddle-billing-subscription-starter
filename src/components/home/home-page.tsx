'use client';

import { useState } from 'react';
import '../../styles/home-page.css';
import { LocalizationBanner } from '@/components/home/header/localization-banner';
import Header from '@/components/home/header/header';
import { HeroSection } from '@/components/home/hero-section/hero-section';
import { HomePageBackground } from '@/components/gradients/home-page-background';
import { Footer } from '@/components/home/footer/footer';
import { TrackingForm } from '@/components/home/tracking/tracking-form';

export function HomePage() {
  const [country, setCountry] = useState('US');

  return (
    <>
      <LocalizationBanner country={country} onCountryChange={setCountry} />
      <div>
        <HomePageBackground />
        <Header user={null} />
        <HeroSection />
        <TrackingForm />
        <Footer />
      </div>
    </>
  );
}
