'use client';

import '@fontsource/poppins';
import '@fontsource/poppins/200.css';
import '@fontsource/poppins/300.css';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';
import '@fontsource/poppins/800.css';
import '@fontsource/poppins/900.css';
import { Header } from '@/components/Header';
import { HeroSection } from '@/components/HeroSection';
import { Portfolio } from '@/components/Portfolio';
import { Differences } from '@/components/Differences';
import { Process } from '@/components/Process';
import { Developer } from '@/components/Developer';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <HeroSection />
      <Portfolio />
      <Differences />
      <Process />
      <Developer />
      <Contact />
      <Footer />
    </>
  );
}
