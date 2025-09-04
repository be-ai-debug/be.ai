import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { config } from '@/config';
import { safeOpenExternal } from '@/utils/security';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isHeaderPinned, setIsHeaderPinned] = useState(true);
  const [hasInteracted, setHasInteracted] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  // Disable body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  const handleNav = (href: string) => {
    setIsMobileMenuOpen(false);
    
    if (href.startsWith('/#')) {
      const sectionId = href.substring(2); // Remove "/#"
      if (location.pathname !== '/') {
        navigate(href);
      } else {
        const element = document.getElementById(sectionId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    } else {
      navigate(href);
    }
  };

  const openCalendly = () => {
    safeOpenExternal(config.calendlyUrl);
  };

  const openChatModal = () => {
    // Will be implemented with chat FAB
    const demoSection = document.getElementById('demo');
    if (demoSection) {
      demoSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      
      {/* Hover trigger area */}
      <div 
        className="fixed top-0 w-full h-4 z-50 group"
        onMouseEnter={() => {
          if (hasInteracted) {
            setIsHeaderPinned(true);
          }
        }}
        onMouseLeave={() => {
          setHasInteracted(true);
          setIsHeaderPinned(false);
          setIsMobileMenuOpen(false);
        }}
      >
        <header 
          className={`fixed top-0 w-full z-50 h-20 transition-all duration-500 ${
            isHeaderPinned ? 'translate-y-0' : hasInteracted ? '-translate-y-full group-hover:translate-y-0' : 'translate-y-0'
          } ${
            isScrolled 
              ? 'bg-background/95 backdrop-blur-lg shadow-floating border-b border-border/20' 
              : 'bg-background/90 backdrop-blur-md shadow-floating border-b border-border/10'
          }`}
        >
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between h-20">
            {/* Left side - Logo */}
            <div className="flex items-center gap-3">
              {/* Logo */}
              <Link 
                to="/" 
                className="flex items-center gap-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B7CFF] rounded-lg"
              >
                <img 
                  src="/site-uploads/d94b3fc7-f6b5-46a3-acca-44745057aecf.png"
                  alt="BE.AI Logo"
                  className="w-8 h-8"
                  width={32}
                  height={32}
                />
                <span className="text-2xl font-outfit font-bold bg-gradient-primary bg-clip-text text-transparent">
                  {config.siteName}
                </span>
              </Link>
            </div>

            {/* Right side - CTAs and Hamburger Menu */}
            <div className="flex items-center gap-3">
              {/* Desktop CTAs */}
              <div className="hidden md:flex items-center space-x-3">
                <Button 
                  variant="ghost" 
                  onClick={openChatModal}
                  className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B7CFF]"
                >
                  Talk to our AI
                </Button>
                <Button 
                  onClick={openCalendly}
                  className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B7CFF] shadow-card"
                >
                  Book a Demo
                </Button>
              </div>

              {/* Hamburger menu button */}
              <button
                className="p-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B7CFF] rounded-xl text-foreground hover:text-primary hover:bg-muted/30 transition-all duration-300 shadow-subtle"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-expanded={isMobileMenuOpen}
                aria-label="Toggle navigation menu"
              >
                {isMobileMenuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

        </div>
      </header>
      </div>

      {/* Mobile Navigation Overlay - Fixed position overlay */}
      {isMobileMenuOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-hidden="true"
          />
          
          {/* Menu Panel */}
          <div className="fixed top-20 inset-x-0 z-50">
            <div className="bg-background/95 backdrop-blur-lg shadow-floating border-b border-border/20">
              <nav className="px-4 pt-4 pb-6 space-y-2">
                <button
                  onClick={() => handleNav('/#pricing')}
                  className="block w-full text-left px-4 py-3 text-base font-medium font-outfit opacity-90 hover:opacity-100 underline-offset-4 hover:underline text-foreground hover:text-primary hover:bg-muted/30 rounded-xl transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B7CFF]"
                >
                  Plans
                </button>
                <Link
                  to="/faq"
                  className="block w-full text-left px-4 py-3 text-base font-medium font-outfit opacity-90 hover:opacity-100 underline-offset-4 hover:underline text-foreground hover:text-primary hover:bg-muted/30 rounded-xl transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B7CFF]"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  FAQ
                </Link>
                <Link
                  to="/legal/dpa"
                  className="block w-full text-left px-4 py-3 text-base font-medium font-outfit opacity-90 hover:opacity-100 underline-offset-4 hover:underline text-foreground hover:text-primary hover:bg-muted/30 rounded-xl transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B7CFF]"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  DPA
                </Link>
                <Link
                  to="/legal/privacy"
                  className="block w-full text-left px-4 py-3 text-base font-medium font-outfit opacity-90 hover:opacity-100 underline-offset-4 hover:underline text-foreground hover:text-primary hover:bg-muted/30 rounded-xl transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B7CFF]"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Privacy
                </Link>
                <Link
                  to="/legal/terms"
                  className="block w-full text-left px-4 py-3 text-base font-medium font-outfit opacity-90 hover:opacity-100 underline-offset-4 hover:underline text-foreground hover:text-primary hover:bg-muted/30 rounded-xl transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B7CFF]"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Terms
                </Link>
                <Link
                  to="/legal/cookies"
                  className="block w-full text-left px-4 py-3 text-base font-medium font-outfit opacity-90 hover:opacity-100 underline-offset-4 hover:underline text-foreground hover:text-primary hover:bg-muted/30 rounded-xl transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B7CFF]"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Cookies
                </Link>
              </nav>
            </div>
          </div>
        </>
      )}
    </>
  );
}