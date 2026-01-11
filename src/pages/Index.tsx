import { motion } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import TechnologiesSection from '@/components/sections/TechnologiesSection';
import LanguagesSection from '@/components/sections/LanguagesSection';
import InstitutionsSection from '@/components/sections/InstitutionsSection';
import ContributionsSection from '@/components/sections/ContributionsSection';
import PartnershipsSection from '@/components/sections/PartnershipsSection';
import { Helmet } from 'react-helmet-async';

const Index = () => {
  return (
    <>
      <Helmet>
        <title>Nkanga Pedro | Data Science & AI-Based Decision Making</title>
        <meta name="description" content="Portfolio de Nkanga Pedro - Data Science, Teacher, AI-Based Decision Making, Ph.D Student. Especialista em Ciência de Dados e Inteligência Artificial." />
      </Helmet>
      
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="min-h-screen"
      >
        <Navbar />
        <main>
          <HeroSection />
          <AboutSection />
          <TechnologiesSection />
          <LanguagesSection />
          <InstitutionsSection />
          <ContributionsSection />
          <PartnershipsSection />
        </main>
        <Footer />
      </motion.div>
    </>
  );
};

export default Index;
