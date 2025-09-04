import { config } from '@/config';
import { BrandImage } from '@/components/BrandImage';

export default function Results() {
  return (
    <section id="results" className="py-20 bg-gradient-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-outfit font-bold text-heading">
            {config.results.title}
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {config.results.kpis.map((kpi, index) => (
            <div 
              key={index}
              className="bg-card rounded-2xl p-6 shadow-card text-center relative"
            >
              {/* KPI icon badge */}
              <div className="flex justify-center mb-4">
                <div className="w-16 h-16 flex items-center justify-center bg-primary/10 rounded-full">
                  <BrandImage 
                    name={['reply-time', 'bookings', 'handoffs', 'reviews-kpi'][index]}
                    className="w-10 h-10"
                    alt={`${kpi.metric} KPI icon`}
                    decorative={false}
                    width={40}
                    height={40}
                    loading="lazy"
                  />
                </div>
              </div>
              <h3 className="text-lg font-outfit font-semibold text-primary mb-2">
                {kpi.metric}
              </h3>
              <p className="text-foreground text-sm">
                {kpi.result}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}