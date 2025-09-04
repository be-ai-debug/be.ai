import Header from '@/components/Header';
import Hero from '@/components/Hero';
import ProblemSection from '@/components/ProblemSection';
import USPStrip from '@/components/USPStrip';
import HowItWorks from '@/components/HowItWorks';
import Solutions from '@/components/Solutions';
import Results from '@/components/Results';
import ROICalculator from '@/components/ROICalculator';
import Pricing from '@/components/Pricing';
import Integrations from '@/components/Integrations';
import Comparison from '@/components/Comparison';
import FAQ from '@/components/FAQ';

import FinalCTA from '@/components/FinalCTA';
import Footer from '@/components/Footer';
import ChatFAB from '@/components/ChatFAB';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      {/* Skip to content link for accessibility */}
      <a 
        href="#main" 
        className="skip-link"
      >
        Skip to content
      </a>
      
      <Header />
      
      <main id="main" role="main">
        <Hero />
        <ProblemSection />
        <USPStrip />
        <HowItWorks />
        <ROICalculator />
        <Pricing />
        <Integrations />
        <Comparison />
        <FAQ />
        
        
        <FinalCTA />
      </main>
      
      <Footer />
      <ChatFAB />
    </div>
  );
};

export default Index;
