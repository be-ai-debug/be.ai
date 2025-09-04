import { Button } from '@/components/ui/button';
import { config } from '@/config';
import { safeOpenExternal } from '@/utils/security';

export default function Hero() {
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
    <section id="top" className="relative pt-32 pb-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Left side - Text content */}
          <div className="flex-1 text-center lg:text-left max-w-3xl">
            {/* Hero spot illustration - visible on mobile */}
            <div className="lg:hidden mb-8 flex justify-center hide-on-short-vh">
              <img 
                src="/site-uploads/56ab780c-69c3-4383-b653-cad6342e3083.png"
                alt="BE.AI robot mascot"
                className="w-80 h-auto object-contain animate-fade-in"
                loading="eager"
                decoding="async"
              />
            </div>
            
            {/* Main headline */}
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-outfit font-bold bg-gradient-primary bg-clip-text text-transparent mb-2 animate-fade-in leading-normal pb-2">
              {config.hero.headlines.a}
            </h1>
            
            {/* Secondary headline */}
            <p className="text-4xl md:text-5xl lg:text-6xl font-outfit font-bold bg-gradient-primary bg-clip-text text-transparent mb-6 animate-fade-in">
              {config.hero.headlines.b}
            </p>
            
            {/* Subheadline */}
            <p className="text-xl md:text-2xl text-foreground mb-10 leading-relaxed animate-fade-in">
              {config.hero.subhead}
            </p>
            
            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12 animate-fade-in">
              <Button 
                size="lg" 
                onClick={openCalendly}
                className="text-lg px-8 py-4 focus-ring"
              >
                {config.hero.primaryCTA}
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={openChatModal}
                className="text-lg px-8 py-4 focus-ring"
              >
                {config.hero.secondaryCTA}
              </Button>
            </div>

            {/* Trust line */}
            <p className="text-muted-foreground mb-16 animate-fade-in">
              {config.hero.trustLine}
            </p>
          </div>

          {/* Right side - Hero spot illustration (desktop only) */}
          <div className="hidden lg:flex flex-1 justify-end items-center hide-on-short-vh">
            <img 
              src="/site-uploads/56ab780c-69c3-4383-b653-cad6342e3083.png"
              alt="BE.AI robot mascot"
              className="w-[28rem] h-auto object-contain animate-fade-in hover:scale-105 transition-transform duration-500"
              loading="eager"
              decoding="async"
            />
          </div>
        </div>

        {/* Integration logos - full width */}
        <div className="text-center animate-fade-in">
          <p className="text-sm text-muted-foreground mb-6 font-medium">
            Works with
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 opacity-60">
            {config.hero.integrations.map((integration, index) => (
              <div 
                key={integration}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
                style={{ 
                  animationDelay: `${index * 100}ms`,
                  animation: 'fade-in 0.6s ease-out forwards'
                }}
              >
                {integration}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}