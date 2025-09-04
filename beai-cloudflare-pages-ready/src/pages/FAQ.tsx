import { Helmet } from 'react-helmet-async';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FAQ from '@/components/FAQ';
import { config } from '@/config';

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>Frequently Asked Questions — BE.AI</title>
        <meta name="description" content="Common questions about BE.AI's managed AI-agent services, pricing, setup, and features. Get answers to your questions about AI automation." />
        <link rel="canonical" href={`${import.meta.env.VITE_APP_URL || 'https://beaiassist.com'}/faq`} />
        <meta property="og:title" content="Frequently Asked Questions — BE.AI" />
        <meta property="og:description" content="Common questions about BE.AI's managed AI-agent services, pricing, setup, and features. Get answers to your questions about AI automation." />
        <meta property="og:url" content={`${import.meta.env.VITE_APP_URL || 'https://beaiassist.com'}/faq`} />
        <meta property="og:type" content="website" />
      </Helmet>

      <Header />
      
      <main className="py-20">
        <FAQ />
      </main>

      <Footer />
    </div>
  );
}