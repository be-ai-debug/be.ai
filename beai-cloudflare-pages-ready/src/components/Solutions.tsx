import { config } from '@/config';
import { BrandImage } from '@/components/BrandImage';

export default function Solutions() {
  return (
    <section id="solutions" className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-outfit font-bold text-heading mb-6">
            Solutions by Outcome
          </h2>
          <p className="text-xl text-foreground">
            {config.solutions.leadIn}
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {config.solutions.items.map((solution, index) => (
            <div 
              key={index}
              className="bg-card rounded-2xl p-6 shadow-card hover:shadow-floating transition-all duration-300 relative"
            >
              {/* Solution icon */}
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 flex items-center justify-center bg-primary/10 rounded-lg flex-shrink-0 mt-1">
                  <BrandImage 
                    name={['enquiry-booking', 'missed-call-text', 'reviews', 'no-show-recovery', 're-engage', 'quote-followup'][index]}
                    className="w-8 h-8"
                    alt={`${solution.title} icon`}
                    decorative={false}
                    width={32}
                    height={32}
                    loading="lazy"
                  />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-outfit font-semibold text-heading mb-3">
                    {solution.title}
                  </h3>
                  <p className="text-foreground text-sm">
                    {solution.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-muted-foreground italic">
            {config.solutions.proof}
          </p>
        </div>
      </div>
    </section>
  );
}