import { config } from '@/config';

export default function Integrations() {
  return (
    <section id="integrations" className="py-16 bg-gradient-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-lg text-foreground mb-8 font-medium">
          Works with what you've already got
        </p>
        <div className="flex flex-wrap justify-center items-center gap-3 opacity-70">
          {config.hero.allIntegrations.map((integration) => (
            <div 
              key={integration}
              className="text-xs font-medium text-muted-foreground hover:text-foreground transition-colors px-3 py-1.5 border border-border rounded-lg bg-card"
            >
              {integration}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}