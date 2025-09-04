import { Button } from '@/components/ui/button';
import { config } from '@/config';
import { safeOpenExternal } from '@/utils/security';

export default function FinalCTA() {
  const openCalendly = () => {
    safeOpenExternal(config.calendlyUrl);
  };

  const openChatModal = () => {
    const demoSection = document.getElementById('demo');
    if (demoSection) {
      demoSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="cta" className="py-20 bg-gradient-primary text-primary-foreground">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-outfit font-bold mb-8">
          {config.finalCTA.headline}
        </h2>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
          <Button 
            size="lg" 
            onClick={openCalendly}
            className="text-lg px-8 py-4 bg-background text-heading hover:bg-background/90 focus-ring"
          >
            {config.finalCTA.primaryCTA}
          </Button>
          <Button 
            size="lg" 
            variant="ghost"
            onClick={openChatModal}
            className="text-lg px-8 py-4 text-primary-foreground hover:bg-background hover:text-heading focus-ring"
          >
            {config.finalCTA.secondaryCTA}
          </Button>
        </div>

        <p className="text-primary-foreground/90">
          {config.finalCTA.reassurance}
        </p>
      </div>
    </section>
  );
}