import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { Check } from 'lucide-react';
import { config } from '@/config';
import { safeOpenExternal } from '@/utils/security';

export default function Pricing() {
  const openCalendly = () => {
    safeOpenExternal(config.calendlyUrl);
  };

  const getMetricTooltip = (metric: string) => {
    if (metric.includes('Workflows:')) {
      if (metric.includes('Custom')) return 'Unlimited custom workflows tailored to your business needs';
      if (metric.includes('3')) return '3 pre-built workflow templates + 1 custom workflow';
      if (metric.includes('2')) return '2 pre-built workflow templates optimized for small businesses';
      if (metric.includes('1')) return '1 pre-built workflow template to get you started quickly';
    }
    if (metric.includes('Channels:')) {
      if (metric.includes('Omnichannel')) return 'Phone, SMS, email, chat, social media, and more';
      if (metric.includes('1–2')) return 'Choose up to 2 communication channels (phone, SMS, or email)';
    }
    if (metric.includes('Support:')) {
      if (metric.includes('SLA')) return '24/7 priority support with guaranteed response times';
      if (metric.includes('Slack')) return 'Direct Slack channel access + priority email support';
      if (metric.includes('Priority')) return 'Priority email support with faster response times';
      if (metric.includes('Email')) return 'Standard email support during business hours';
    }
    return 'Learn more about this feature';
  };

  const handlePlanClick = (plan: any) => {
    if (plan.cta?.type === 'email') {
      const email = plan.cta.email || config.contactEmail;
      const subject = encodeURIComponent(plan.cta.subject || '');
      const body = plan.cta.body || '';
      window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
    } else if (plan.cta?.type === 'link') {
      safeOpenExternal(plan.cta.href);
    } else {
      openCalendly();
    }
  };

  return (
    <TooltipProvider>
      <section id="pricing" className="py-20 scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-outfit font-bold text-heading mb-6">
            {config.pricing.title}
          </h2>
          <p className="text-xl text-foreground">
            {config.pricing.leadIn}
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {config.pricing.plans.map((plan, index) => (
            <div 
              key={index}
              className="bg-card rounded-2xl p-6 shadow-card hover:shadow-floating transition-all duration-300 flex flex-col h-full relative"
            >
              {plan.badge && (
                <Badge 
                  variant={index === 1 ? "default" : "secondary"}
                  className="absolute -top-2 left-6 z-10"
                >
                  {plan.badge}
                </Badge>
              )}
              
              <div className="flex-1">
                <h3 className="text-xl font-outfit font-bold text-heading mb-2">
                  {plan.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {plan.subtitle}
                </p>

                {plan.metrics && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {plan.metrics.map((metric, metricIndex) => (
                      <Tooltip key={metricIndex}>
                        <TooltipTrigger asChild>
                          <button 
                            className="text-xs bg-muted text-muted-foreground px-2 py-1 rounded-full hover:bg-muted/80 transition-colors cursor-help focus-ring"
                            aria-label={`${metric} - Click for more details`}
                          >
                            {metric}
                          </button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p className="max-w-xs">{getMetricTooltip(metric)}</p>
                        </TooltipContent>
                      </Tooltip>
                    ))}
                  </div>
                )}

                {plan.valueBullets && (
                  <div className="mb-4">
                    <p className="text-xs text-muted-foreground mb-2 font-medium">Key outcomes:</p>
                    <ul className="space-y-1">
                      {plan.valueBullets.map((bullet, bulletIndex) => (
                        <li 
                          key={bulletIndex}
                          className="text-xs text-foreground flex items-start"
                        >
                          <Check className="w-3 h-3 text-primary mr-2 flex-shrink-0 mt-0.5" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mb-4">
                  <p className="text-xs text-muted-foreground mb-2 font-medium">Includes:</p>
                  <ul className="space-y-2">
                    {plan.features.map((feature, featureIndex) => (
                      <li 
                        key={featureIndex}
                        className="text-sm text-foreground flex items-start"
                      >
                        <Check className="w-4 h-4 text-primary mr-2 flex-shrink-0 mt-0.5" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                {plan.extendedFeatures && plan.extendedFeatures.length > 0 && (
                  <Accordion type="single" collapsible className="mb-4">
                    <AccordionItem value="extended-features" className="border-none">
                      <AccordionTrigger className="text-xs text-muted-foreground hover:no-underline py-2 px-0">
                        Everything included
                      </AccordionTrigger>
                      <AccordionContent className="pb-2">
                        <ul className="space-y-1">
                          {plan.extendedFeatures.map((feature, featureIndex) => (
                            <li 
                              key={featureIndex}
                              className="text-xs text-foreground flex items-start"
                            >
                              <Check className="w-3 h-3 text-primary mr-2 flex-shrink-0 mt-0.5" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                )}
              </div>
              
              <Button 
                onClick={() => handlePlanClick(plan)}
                className="w-full mt-6 focus-ring"
                variant={index === 1 ? "default" : "outline"}
                aria-label={`${plan.name} — ${plan.cta?.label || 'Choose plan → Book demo'}`}
                data-plan={plan.name}
                data-cta-type={plan.cta?.type || 'calendly'}
              >
                {plan.cta?.label || 'Choose plan → Book demo'}
              </Button>
            </div>
          ))}
        </div>

        <div className="text-center space-y-4">
          <p className="text-sm text-muted-foreground">
            {config.pricing.footnote}
          </p>
          <p className="text-foreground font-medium">
            {config.pricing.reassurance}
          </p>
        </div>
        </div>
      </section>
    </TooltipProvider>
  );
}