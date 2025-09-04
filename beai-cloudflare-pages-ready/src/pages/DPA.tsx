import { Helmet } from 'react-helmet-async';
import { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { config } from '@/config';
import { dpaContent } from '@/content/dpa';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { ChevronDown, Menu } from 'lucide-react';
import { SafeHtml } from '@/utils/security';

export default function DPA() {
  const [isTocOpen, setIsTocOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setIsTocOpen(false); // Close mobile TOC after navigation
    }
  };

  const formatContent = (content: string) => {
    return content.split('\n\n').map((paragraph, index) => {
      if (paragraph.startsWith('**') && paragraph.endsWith('**')) {
        // Handle bold headings
        const text = paragraph.slice(2, -2);
        return (
          <h3 key={index} className="text-lg font-outfit font-semibold text-heading mt-6 mb-3">
            {text}
          </h3>
        );
      }
      
      // Handle bullet points
      if (paragraph.includes('\n- ')) {
        const lines = paragraph.split('\n');
        const beforeList = lines[0];
        const listItems = lines.slice(1).filter(line => line.startsWith('- '));
        
        return (
          <div key={index}>
            {beforeList && <p className="text-foreground mb-3">{beforeList}</p>}
            <ul className="list-disc list-inside space-y-2 text-foreground mb-6">
              {listItems.map((item, i) => (
                <li key={i}>{item.slice(2)}</li>
              ))}
            </ul>
          </div>
        );
      }
      
      // Handle regular paragraphs with links
      let formattedParagraph = paragraph.replace(
        /\[([^\]]+)\]\(([^)]+)\)/g,
        '<a href="$2" class="text-primary hover:underline focus-ring">$1</a>'
      );
      
      return (
        <SafeHtml
          key={index}
          tag="p"
          content={formattedParagraph}
          className="text-foreground mb-4"
        />
      );
    });
  };

  useEffect(() => {
    // Add structured data
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.innerHTML = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "LegalDocument",
      "name": dpaContent.meta.title,
      "description": dpaContent.meta.description,
      "dateModified": dpaContent.meta.lastUpdated,
      "publisher": {
        "@type": "Organization",
        "name": "BE AI ASSIST LTD."
      }
    });
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{dpaContent.meta.title}</title>
        <meta name="description" content={dpaContent.meta.description} />
        <link rel="canonical" href={`${import.meta.env.VITE_APP_URL || 'https://beaiassist.com'}/legal/dpa`} />
        <meta property="og:title" content={dpaContent.meta.title} />
        <meta property="og:description" content={dpaContent.meta.description} />
        <meta property="og:url" content={`${import.meta.env.VITE_APP_URL || 'https://beaiassist.com'}/legal/dpa`} />
        <meta property="og:type" content="website" />
      </Helmet>

      <Header />
      
      <main className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-outfit font-bold text-heading mb-4">
              {dpaContent.hero.title}
            </h1>
            <p className="text-xl text-foreground mb-2">
              {dpaContent.hero.subhead}
            </p>
            <p className="text-sm text-muted-foreground">
              Last updated: {dpaContent.meta.lastUpdated}
            </p>
          </div>

          <div className="lg:grid lg:grid-cols-4 lg:gap-8">
            {/* Desktop TOC - Sticky */}
            <div className="hidden lg:block lg:col-span-1">
              <div className="sticky top-24">
                <nav className="bg-card rounded-xl p-6 shadow-card">
                  <h2 className="text-lg font-outfit font-semibold text-heading mb-4">Contents</h2>
                  <ul className="space-y-2">
                    {dpaContent.tableOfContents.map((item) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          onClick={(e) => {
                            e.preventDefault();
                            scrollToSection(item.id);
                          }}
                          className="text-sm text-foreground hover:text-primary transition-colors focus-ring rounded px-2 py-1 block"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>
              </div>
            </div>

            {/* Mobile TOC - Collapsible */}
            <div className="lg:hidden mb-8">
              <Collapsible open={isTocOpen} onOpenChange={setIsTocOpen}>
                <CollapsibleTrigger asChild>
                  <Button variant="outline" className="w-full justify-between">
                    <span className="flex items-center gap-2">
                      <Menu className="h-4 w-4" />
                      Table of Contents
                    </span>
                    <ChevronDown className={`h-4 w-4 transition-transform ${isTocOpen ? 'rotate-180' : ''}`} />
                  </Button>
                </CollapsibleTrigger>
                <CollapsibleContent className="mt-4">
                  <nav className="bg-card rounded-xl p-6 shadow-card">
                    <ul className="space-y-2">
                      {dpaContent.tableOfContents.map((item) => (
                        <li key={item.id}>
                          <a
                            href={`#${item.id}`}
                            onClick={(e) => {
                              e.preventDefault();
                              scrollToSection(item.id);
                            }}
                            className="text-sm text-foreground hover:text-primary transition-colors focus-ring rounded px-2 py-1 block"
                          >
                            {item.label}
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </CollapsibleContent>
              </Collapsible>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-3">
              <div className="bg-card rounded-xl p-8 shadow-card">
                <div className="prose prose-lg max-w-none">
                  {dpaContent.sections.map((section) => (
                    <section key={section.id} id={section.id} className="mb-12 scroll-mt-24">
                      <h2 className="text-2xl md:text-3xl font-outfit font-bold text-heading mb-6">
                        {section.title}
                      </h2>
                      
                      {section.id === 'processing-details' ? (
                        <div className="mb-6">
                          <p className="text-foreground mb-6">
                            The following table sets out the details of processing activities:
                          </p>
                          <div className="overflow-x-auto">
                            <Table>
                              <TableHeader>
                                <TableRow>
                                  <TableHead className="font-outfit font-semibold">Aspect</TableHead>
                                  <TableHead className="font-outfit font-semibold">Details</TableHead>
                                </TableRow>
                              </TableHeader>
                              <TableBody>
                                <TableRow>
                                  <TableCell className="font-medium">Data Subjects</TableCell>
                                  <TableCell>{dpaContent.processingDetails.dataSubjects}</TableCell>
                                </TableRow>
                                <TableRow>
                                  <TableCell className="font-medium">Categories of Personal Data</TableCell>
                                  <TableCell>{dpaContent.processingDetails.categories}</TableCell>
                                </TableRow>
                                <TableRow>
                                  <TableCell className="font-medium">Purposes of Processing</TableCell>
                                  <TableCell>{dpaContent.processingDetails.purposes}</TableCell>
                                </TableRow>
                                <TableRow>
                                  <TableCell className="font-medium">Nature of Processing</TableCell>
                                  <TableCell>{dpaContent.processingDetails.nature}</TableCell>
                                </TableRow>
                                <TableRow>
                                  <TableCell className="font-medium">Duration</TableCell>
                                  <TableCell>{dpaContent.processingDetails.duration}</TableCell>
                                </TableRow>
                                <TableRow>
                                  <TableCell className="font-medium">Frequency</TableCell>
                                  <TableCell>{dpaContent.processingDetails.frequency}</TableCell>
                                </TableRow>
                                <TableRow>
                                  <TableCell className="font-medium">Retention Period</TableCell>
                                  <TableCell>{dpaContent.processingDetails.retention}</TableCell>
                                </TableRow>
                              </TableBody>
                            </Table>
                          </div>
                        </div>
                      ) : (
                        <div>{formatContent(section.content)}</div>
                      )}
                    </section>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}