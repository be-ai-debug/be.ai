import { config } from '@/config';
import { BrandImage } from '@/components/BrandImage';

export default function HowItWorks() {
  return (
    <section id="how" className="py-20 bg-gradient-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {config.howItWorks.steps.map((step, index) => (
            <div 
              key={index}
              className="text-center relative"
            >
              {/* Step icon and number */}
              <div className="relative mb-6">
                <div className="w-20 h-20 mx-auto relative">
                  {/* Step illustration background */}
                  <div className="w-16 h-16 mx-auto mb-2 flex items-center justify-center">
                    <BrandImage 
                      name={['kickoff', 'train', 'go-live', 'tune'][index]}
                      className="w-12 h-12"
                      alt={`${step.title} step icon`}
                      decorative={false}
                      width={48}
                      height={48}
                      loading="lazy"
                    />
                  </div>
                  {/* Step number overlay */}
                  <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                    {index + 1}
                  </div>
                </div>
              </div>
              
              {/* Connector line (hidden on last item) */}
              {index < config.howItWorks.steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-1/2 w-full h-0.5 bg-border transform translate-x-8 -z-10" />
              )}
              
              <h3 className="text-xl font-outfit font-semibold text-heading mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-muted-foreground mb-4 font-medium">
                {step.subtitle}
              </p>
              <p className="text-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}