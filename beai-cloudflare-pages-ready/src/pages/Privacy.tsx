import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { config } from '@/config';
import { BrandImage } from '@/components/BrandImage';
import legalIconsImage from '@/assets/brand/legal-icons.svg';
import { privacyContent } from '@/content/privacy';
import { safeOpenExternal, SafeHtml } from '@/utils/security';

export default function Privacy() {
  const openCalendly = () => {
    safeOpenExternal(config.calendlyUrl);
  };

  const openChatModal = () => {
    const demoSection = document.getElementById('demo');
    if (demoSection) {
      demoSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    // Add structured data
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": privacyContent.meta.title,
      "description": privacyContent.meta.description,
      "url": `${window.location.origin}/legal/privacy`,
      "dateModified": privacyContent.meta.lastUpdated,
      "publisher": {
        "@type": "Organization",
        "name": "BE AI ASSIST LTD."
      }
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(structuredData);
    document.head.appendChild(script);

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
    };
  }, []);

  const formatContent = (content: string) => {
    return content
      .split('\n')
      .map((line, index) => {
        if (line.startsWith('**') && line.endsWith('**')) {
          return (
            <p key={index} className="font-semibold mb-2">
              {line.replace(/\*\*/g, '')}
            </p>
          );
        }
        if (line.startsWith('• ')) {
          return (
            <li key={index} className="mb-1">
              {line.substring(2)}
            </li>
          );
        }
        if (line.includes('[Cookie Policy](/legal/cookies)')) {
          return (
            <p key={index} className="mb-4">
              We use cookies and similar technologies for essential functions, preferences, analytics, and performance. See our{' '}
              <a 
                href="/legal/cookies" 
                className="text-primary hover:underline focus-ring rounded-sm"
              >
                Cookie Policy
              </a>{' '}
              for details and to manage preferences.
            </p>
          );
        }
        if (line.trim() === '') {
          return <br key={index} />;
        }
        return (
          <SafeHtml
            key={index}
            tag="p"
            content={line}
            className="mb-4"
          />
        );
      });
  };

  return (
    <>
      <Helmet>
        <title>{privacyContent.meta.title}</title>
        <meta name="description" content={privacyContent.meta.description} />
        <link rel="canonical" href={`${window.location.origin}/legal/privacy`} />
        
        {/* Open Graph tags */}
        <meta property="og:title" content={privacyContent.meta.title} />
        <meta property="og:description" content={privacyContent.meta.description} />
        <meta property="og:url" content={`${window.location.origin}/legal/privacy`} />
        <meta property="og:type" content="website" />
        
        {/* Twitter Card tags */}
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={privacyContent.meta.title} />
        <meta name="twitter:description" content={privacyContent.meta.description} />
      </Helmet>

      <div className="min-h-screen bg-background">
        <Header />
        
        {/* Skip to content link for accessibility */}
        <a 
          href="#main-content" 
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary text-primary-foreground px-4 py-2 rounded-md z-50"
        >
          Skip to main content
        </a>

        <main id="main-content" className="pt-20">
          {/* Hero Section */}
          <section className="py-16 bg-muted/50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center">
                {/* Header with icon */}
                <div className="flex items-center justify-center gap-4 mb-6">
                  <BrandImage 
                    name="privacy"
                    className="w-16 h-16 mb-4" 
                    alt="Privacy policy icon"
                    decorative={false}
                    width={64}
                    height={64}
                  />
                  <h1 className="text-4xl md:text-5xl font-outfit font-bold text-heading">
                    {privacyContent.hero.title}
                  </h1>
                </div>
                <p className="text-xl text-muted-foreground mb-6 max-w-3xl mx-auto">
                  {privacyContent.hero.subhead}
                </p>
                <p className="text-sm text-muted-foreground">
                  Last updated: {privacyContent.meta.lastUpdated}
                </p>
              </div>
            </div>
          </section>

          {/* Table of Contents */}
          <section className="py-12 border-b border-border">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl font-outfit font-bold text-heading mb-6">Table of Contents</h2>
              <nav aria-label="Privacy Policy Table of Contents">
                <ol className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {privacyContent.tableOfContents.map((item, index) => (
                    <li key={item.id}>
                      <button
                        onClick={() => scrollToSection(item.id)}
                        className="text-left text-primary hover:underline focus-ring rounded-md p-1 -m-1 w-full"
                      >
                        {index + 1}. {item.title}
                      </button>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>
          </section>

          {/* Content Sections */}
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <article className="space-y-16">
              {Object.entries(privacyContent.sections).map(([key, section], index) => {
                const tocItem = privacyContent.tableOfContents[index];
                const isListSection = key === 'howWeUse';
                
                return (
                  <section key={key} id={tocItem.id} className="scroll-mt-24">
                    <h2 className="text-2xl font-outfit font-bold text-heading mb-6">
                      {index + 1}. {section.title}
                    </h2>
                    <div className="prose prose-gray max-w-none">
                      {isListSection ? (
                        <ul className="space-y-2">
                          {formatContent(section.content)}
                        </ul>
                      ) : (
                        formatContent(section.content)
                      )}
                    </div>
                  </section>
                );
              })}
            </article>

            {/* CTAs */}
            <div className="mt-16 pt-12 border-t border-border text-center">
              <h3 className="text-xl font-outfit font-semibold text-heading mb-6">
                Have questions about our privacy practices?
              </h3>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  variant="outline"
                  onClick={openChatModal}
                  className="focus-ring"
                >
                  Talk to our AI
                </Button>
                <Button 
                  onClick={openCalendly}
                  className="focus-ring"
                >
                  Book a 20-min Demo
                </Button>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </>
  );
}