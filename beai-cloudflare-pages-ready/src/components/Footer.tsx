import { config } from '@/config';
import { Twitter, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-16 bg-muted">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:grid md:grid-cols-3 items-center space-y-4 md:space-y-0">
          <div className="text-2xl font-outfit font-bold text-heading md:justify-self-start">
            {config.siteName}
          </div>
          <div className="text-center space-y-2 md:justify-self-center">
            <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground mb-2">
              {config.footer.links.map((link, index) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="hover:text-foreground transition-colors focus-ring"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              {config.footer.note}
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 text-sm text-muted-foreground">
              <span>{config.footer.copyright}</span>
              <span className="hidden sm:inline">•</span>
              <span>ICO Registration: [Your ICO Number]</span>
            </div>
          </div>
          <div className="flex justify-center md:justify-end space-x-4">
            <a 
              href={config.footer.social.twitter}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow us on Twitter"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Twitter size={20} />
            </a>
            <a 
              href={config.footer.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow us on Instagram"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Instagram size={20} />
            </a>
            <a 
              href={config.footer.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Follow us on LinkedIn"
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <Linkedin size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}