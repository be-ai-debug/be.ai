import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { config } from '@/config';
import { BrandImage } from '@/components/BrandImage';
import legalIconsImage from '@/assets/brand/legal-icons.svg';
import { termsContent } from '@/content/terms';
import { safeOpenExternal, SafeHtml } from '@/utils/security';

export default function Terms() {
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
      "name": termsContent.meta.title,
      "description": termsContent.meta.description,
      "url": `${window.location.origin}/legal/terms`,
      "dateModified": termsContent.meta.lastUpdated,
      "publisher": {
        "@type": "Organization",
        "name": "BE AI ASSIST LTD."
      }
    };

    // Optional breadcrumb structured data
    const breadcrumbData = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": window.location.origin
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Legal",
          "item": `${window.location.origin}/legal`
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Terms of Service",
          "item": `${window.location.origin}/legal/terms`
        }
      ]
    };

    const script1 = document.createElement('script');
    script1.type = 'application/ld+json';
    script1.textContent = JSON.stringify(structuredData);
    document.head.appendChild(script1);

    const script2 = document.createElement('script');
    script2.type = 'application/ld+json';
    script2.textContent = JSON.stringify(breadcrumbData);
    document.head.appendChild(script2);

    return () => {
      if (script1.parentNode) script1.parentNode.removeChild(script1);
      if (script2.parentNode) script2.parentNode.removeChild(script2);
    };
  }, []);

  const formatContent = (content: string) => {
    return content.split('\n\n').map((paragraph, index) => {
      if (paragraph.trim() === '') return null;
      
      // Handle bullet points
      if (paragraph.includes('•')) {
        const lines = paragraph.split('\n');
        const beforeBullets = lines.filter(line => !line.includes('•'));
        const bullets = lines.filter(line => line.includes('•'));
        
        return (
          <div key={index}>
            {beforeBullets.map((line, lineIndex) => (
              <p key={lineIndex} className="mb-2">{formatText(line)}</p>
            ))}
            <ul className="list-disc list-inside space-y-1 ml-4">
              {bullets.map((bullet, bulletIndex) => (
                <li key={bulletIndex} className="text-foreground">
                  {formatText(bullet.replace('• ', ''))}
                </li>
              ))}
            </ul>
          </div>
        );
      }
      
      return (
        <SafeHtml
          key={index}
          tag="p"
          content={paragraph}
          className="mb-4"
        />
      );
    });
  };

  const formatText = (text: string) => {
    // Handle bold text
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={index}>{part.slice(2, -2)}</strong>;
      }
      
      // Handle markdown-style links [text](url)
      const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
      if (linkRegex.test(part)) {
        return part.split(/(\[[^\]]+\]\([^)]+\))/g).map((segment, segmentIndex) => {
          const linkMatch = segment.match(/\[([^\]]+)\]\(([^)]+)\)/);
          if (linkMatch) {
            const [, linkText, linkUrl] = linkMatch;
            return (
              <a 
                key={`${index}-${segmentIndex}`}
                href={linkUrl} 
                className="text-primary hover:underline focus-ring"
              >
                {linkText}
              </a>
            );
          }
          return segment;
        });
      }
      
      return part;
    });
  };

  return (
    <>
      <Helmet>
        <title>{termsContent.meta.title}</title>
        <meta name="description" content={termsContent.meta.description} />
        <link rel="canonical" href={`${window.location.origin}/legal/terms`} />
        
        {/* Open Graph tags */}
        <meta property="og:title" content={termsContent.meta.title} />
        <meta property="og:description" content={termsContent.meta.description} />
        <meta property="og:url" content={`${window.location.origin}/legal/terms`} />
        <meta property="og:type" content="website" />
        
        {/* Twitter Card tags */}
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={termsContent.meta.title} />
        <meta name="twitter:description" content={termsContent.meta.description} />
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
              <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-outfit font-bold text-heading mb-4">
                  {termsContent.hero.title}
                </h1>
                <p className="text-xl text-foreground mb-2">
                  {termsContent.hero.subhead}
                </p>
                <p className="text-sm text-muted-foreground">
                  Last updated: {termsContent.meta.lastUpdated}
                </p>
              </div>
            </div>
          </section>

          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <nav className="bg-card rounded-xl p-6 shadow-card mb-12" aria-label="Table of Contents">
              <h2 className="text-lg font-outfit font-semibold text-heading mb-4">Contents</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {termsContent.tableOfContents.map((item) => (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    className="text-left text-sm text-foreground hover:text-primary transition-colors p-2 rounded hover:bg-muted focus-ring"
                  >
                    {item.title}
                  </a>
                ))}
              </div>
            </nav>

            <article className="space-y-12">
              {Object.entries(termsContent.sections).map(([key, section], index) => {
                const tocItem = termsContent.tableOfContents[index];
                
                return (
                  <section key={key} id={tocItem.id} className="scroll-mt-24">
                    <h2 className="text-2xl font-outfit font-bold text-heading mb-4">
                      {section.title}
                    </h2>
                    <div className="prose prose-gray max-w-none text-foreground">
                      {formatContent(section.content)}
                    </div>
                  </section>
                );
              })}
            </article>

            {/* CTAs */}
            <div className="mt-16 pt-12 border-t border-border text-center">
              <h3 className="text-xl font-outfit font-semibold text-heading mb-6">
                Questions about our terms?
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