import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import { config } from '@/config';

export default function FAQ() {
  return (
    <section id="faq" className="py-20 scroll-mt-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-outfit font-bold text-heading mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-foreground">
            Get answers to common questions about BE.AI
          </p>
        </div>
        
        <Accordion type="single" collapsible className="space-y-4">
          {config.faq.map((faq, index) => (
            <AccordionItem 
              key={index} 
              value={`item-${index}`}
              className="bg-card rounded-xl px-6 py-2 shadow-card"
            >
              <AccordionTrigger className="text-left text-heading font-medium hover:no-underline focus-ring">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-foreground pt-2 pb-4">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}