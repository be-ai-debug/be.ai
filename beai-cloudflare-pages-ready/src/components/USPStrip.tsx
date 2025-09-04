import { config } from '@/config';
import { BrandImage } from '@/components/BrandImage';
import { useState } from 'react';

export default function USPStrip() {
  return (
    <section id="usps" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-outfit font-bold text-heading">
            {config.usps.title}
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {config.usps.points.map((usp, index) => (
            <FlipCard key={index} usp={usp} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FlipCard({ usp }: { usp: any }) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div 
      className="flip-card group h-64 perspective-1000"
      onMouseEnter={() => setIsFlipped(true)}
      onMouseLeave={() => setIsFlipped(false)}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <div className={`flip-card-inner relative w-full h-full transition-transform duration-700 transform-style-preserve-3d ${isFlipped ? 'rotate-y-180' : ''}`}>
        {/* Front Face */}
        <div className="flip-card-face absolute inset-0 w-full h-full backface-hidden bg-card rounded-2xl p-6 shadow-card border border-border/50">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-12 flex items-center justify-center bg-primary/10 rounded-lg">
              <BrandImage 
                name={usp.icon}
                className="w-8 h-8"
                alt={`${usp.title} icon`}
                decorative={false}
                width={32}
                height={32}
                loading="lazy"
              />
            </div>
            <h3 className="text-xl font-outfit font-semibold text-heading">
              {usp.title}
            </h3>
          </div>
          <p className="text-foreground mb-4">
            {usp.description}
          </p>
          <div className="absolute bottom-4 right-4 text-sm text-muted-foreground group-hover:text-primary transition-colors">
            <span className="hidden md:inline">Hover for details</span>
            <span className="md:hidden">Tap for details</span>
          </div>
        </div>

        {/* Back Face */}
        <div className="flip-card-face absolute inset-0 w-full h-full backface-hidden rotate-y-180 bg-primary text-primary-foreground rounded-2xl p-6 shadow-card">
          <h3 className="text-xl font-outfit font-semibold mb-4">
            {usp.title}
          </h3>
          <ul className="space-y-2 text-sm">
            {usp.details?.map((detail: string, idx: number) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-primary-foreground rounded-full mt-2 flex-shrink-0"></span>
                <span>{detail}</span>
              </li>
            ))}
          </ul>
          <div className="absolute bottom-4 right-4 text-sm opacity-75">
            <span className="hidden md:inline">Move away to flip back</span>
            <span className="md:hidden">Tap to flip back</span>
          </div>
        </div>
      </div>
    </div>
  );
}