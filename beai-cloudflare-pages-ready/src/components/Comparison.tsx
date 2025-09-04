import { config } from '@/config';
import { X, Check } from 'lucide-react';

export default function Comparison() {
  return (
    <section id="comparison" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left column - DIY/Generic */}
          <div className="bg-muted rounded-2xl p-8">
            <h3 className="text-2xl font-outfit font-bold text-heading mb-8 text-center">
              {config.comparison.left.title}
            </h3>
            <div className="space-y-4">
              {config.comparison.left.points.map((point, index) => (
                <div key={index} className="flex items-start">
                  <X className="h-5 w-5 text-destructive mr-3 flex-shrink-0 mt-0.5" />
                  <p className="text-foreground">{point}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right column - BE.AI */}
          <div className="bg-primary/5 rounded-2xl p-8 border border-primary/20">
            <h3 className="text-2xl font-outfit font-bold text-heading mb-8 text-center">
              {config.comparison.right.title}
            </h3>
            <div className="space-y-4">
              {config.comparison.right.points.map((point, index) => (
                <div key={index} className="flex items-start">
                  <Check className="h-5 w-5 text-primary mr-3 flex-shrink-0 mt-0.5" />
                  <p className="text-foreground">{point}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}