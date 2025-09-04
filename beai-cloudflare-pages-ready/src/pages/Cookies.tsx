import { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import { config } from '@/config';
import { BrandImage } from '@/components/BrandImage';
import legalIconsImage from '@/assets/brand/legal-icons.svg';
import { cookiesContent } from '@/content/cookies';
import { safeOpenExternal, SafeHtml } from '@/utils/security';

export default function Cookies() {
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

  // Placeholder functions for cookie preference buttons
  const handleEssentialOnly = () => {
    console.log('Essential only cookies selected');
    // Implementation would set cookie preferences
  };

  const handleAcceptAll = () => {
    console.log('All cookies accepted');
    // Implementation would set cookie preferences
  };

  const handleOpenPreferences = () => {
    console.log('Open preferences modal');
    // Implementation would open detailed preference modal
  };

  useEffect(() => {
    // Add structured data
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": cookiesContent.meta.title,
      "description": cookiesContent.meta.description,
      "url": `${window.location.origin}/legal/cookies`,
      "dateModified": cookiesContent.meta.lastUpdated,
      "publisher": {
        "@type": "Organization",
        "name": "BE.AI"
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
        <title>{cookiesContent.meta.title}</title>
        <meta name="description" content={cookiesContent.meta.description} />
        <link rel="canonical" href={`${window.location.origin}/legal/cookies`} />
        
        {/* Open Graph tags */}
        <meta property="og:title" content={cookiesContent.meta.title} />
        <meta property="og:description" content={cookiesContent.meta.description} />
        <meta property="og:url" content={`${window.location.origin}/legal/cookies`} />
        <meta property="og:type" content="website" />
        
        {/* Twitter Card tags */}
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={cookiesContent.meta.title} />
        <meta name="twitter:description" content={cookiesContent.meta.description} />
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
                    name="cookies"
                    className="w-16 h-16 mb-4" 
                    alt="Cookies policy icon"
                    decorative={false}
                    width={64}
                    height={64}
                  />
                  <h1 className="text-4xl md:text-5xl font-outfit font-bold text-heading">
                    {cookiesContent.hero.title}
                  </h1>
                </div>
                <p className="text-xl text-muted-foreground mb-6 max-w-3xl mx-auto">
                  {cookiesContent.hero.subhead}
                </p>
                <p className="text-sm text-muted-foreground">
                  Last updated: {cookiesContent.meta.lastUpdated}
                </p>
              </div>
            </div>
          </section>

          {/* Preference Controls */}
          <section className="py-8 bg-muted/30 border-b border-border">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-xl font-outfit font-semibold text-heading mb-4 text-center">
                Preference controls
              </h2>
              <div className="flex flex-col sm:flex-row gap-3 justify-center mb-4">
                <Button
                  variant="outline"
                  onClick={handleEssentialOnly}
                  className="focus-ring"
                  aria-label="Allow only essential cookies"
                >
                  {cookiesContent.preferenceButtons.essentialOnly}
                </Button>
                <Button
                  onClick={handleAcceptAll}
                  className="focus-ring"
                  aria-label="Accept all cookies"
                >
                  {cookiesContent.preferenceButtons.acceptAll}
                </Button>
                <Button
                  variant="secondary"
                  onClick={handleOpenPreferences}
                  className="focus-ring"
                  aria-label="Open detailed cookie preferences"
                >
                  {cookiesContent.preferenceButtons.openPreferences}
                </Button>
              </div>
              <p className="text-sm text-muted-foreground text-center">
                {cookiesContent.preferenceButtons.notice}
              </p>
            </div>
          </section>

          {/* Table of Contents */}
          <section className="py-12 border-b border-border">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <h2 className="text-2xl font-outfit font-bold text-heading mb-6">Table of Contents</h2>
              <nav aria-label="Cookie Policy Table of Contents">
                <ol className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {cookiesContent.tableOfContents.map((item, index) => (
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
              {Object.entries(cookiesContent.sections).map(([key, section], index) => {
                const tocItem = cookiesContent.tableOfContents[index];
                
                return (
                  <section key={key} id={tocItem.id} className="scroll-mt-24">
                    <h2 className="text-2xl font-outfit font-bold text-heading mb-6">
                      {index + 1}. {section.title}
                    </h2>
                    <div className="prose prose-gray max-w-none">
                      {formatContent(section.content)}
                      
                      {/* Cookie Table */}
                      {key === 'cookieTable' && 'table' in section && (
                        <div className="mt-6 overflow-x-auto">
                          <table className="w-full border-collapse border border-border rounded-lg">
                            <thead>
                              <tr className="bg-muted/50">
                                <th className="border border-border px-4 py-3 text-left font-semibold text-heading">Name</th>
                                <th className="border border-border px-4 py-3 text-left font-semibold text-heading">Purpose</th>
                                <th className="border border-border px-4 py-3 text-left font-semibold text-heading">Type (1st/3rd)</th>
                                <th className="border border-border px-4 py-3 text-left font-semibold text-heading">Duration</th>
                                <th className="border border-border px-4 py-3 text-left font-semibold text-heading">Provider</th>
                              </tr>
                            </thead>
                            <tbody>
                              {section.table.map((row, rowIndex) => (
                                <tr key={rowIndex} className="hover:bg-muted/30">
                                  <td className="border border-border px-4 py-3 font-mono text-sm">{row.name}</td>
                                  <td className="border border-border px-4 py-3">{row.purpose}</td>
                                  <td className="border border-border px-4 py-3 text-center">{row.type}</td>
                                  <td className="border border-border px-4 py-3">{row.duration}</td>
                                  <td className="border border-border px-4 py-3">{row.provider}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  </section>
                );
              })}
            </article>

            {/* Important Notes */}
            <div className="mt-16 pt-12 border-t border-border">
              <h3 className="text-xl font-outfit font-semibold text-heading mb-6">
                Important notes for implementation
              </h3>
              <ul className="space-y-3 mb-8">
                {cookiesContent.importantNotes.map((note, index) => (
                  <li key={index} className="flex items-start">
                    <span className="inline-block w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                    <span className="text-muted-foreground">{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTAs */}
            <div className="mt-8 pt-8 border-t border-border text-center">
              <h3 className="text-xl font-outfit font-semibold text-heading mb-6">
                Questions about our cookie usage?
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
                  Contact us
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