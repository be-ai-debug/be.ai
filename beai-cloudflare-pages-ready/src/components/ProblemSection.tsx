import { config } from '@/config';

export default function ProblemSection() {
  return (
    <section id="problem" className="py-20 bg-gradient-subtle">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-outfit font-bold text-heading mb-12">
          {config.problem.title}
        </h2>
        
        <div className="space-y-6 mb-12">
          {config.problem.painPoints.map((point, index) => (
            <div 
              key={index}
              className="flex items-center justify-center text-lg text-foreground"
            >
              <span className="text-destructive mr-3">•</span>
              {point}
            </div>
          ))}
        </div>

        <div className="bg-card rounded-2xl p-8 shadow-card max-w-2xl mx-auto">
          <h3 className="text-2xl font-outfit font-semibold text-heading mb-4">
            {config.problem.bridge}
          </h3>
          <p className="text-lg text-foreground leading-relaxed">
            {config.problem.solution}
          </p>
        </div>
      </div>
    </section>
  );
}