export interface BrandImageManifest {
  src: string;
  alt: string;
  placement: 'hero' | 'section' | 'card' | 'badge' | 'header';
  width?: number;
  height?: number;
}

export const brandImages: Record<string, BrandImageManifest> = {
  'hero-spot': {
    src: '/src/assets/brand/hero-spot.svg',
    alt: 'Abstract illustration showing conversation flow connecting to calendar booking',
    placement: 'hero',
    width: 400,
    height: 304
  },
  'usps-icons': {
    src: '/src/assets/brand/usps-icons.svg',
    alt: 'Icons representing BE.AI unique selling points',
    placement: 'section',
    width: 384,
    height: 256
  },
  'howitworks-icons': {
    src: '/src/assets/brand/howitworks-icons.svg',
    alt: 'Step-by-step process icons for how BE.AI works',
    placement: 'section',
    width: 512,
    height: 256
  },
  'solutions-icons': {
    src: '/src/assets/brand/solutions-icons.svg',
    alt: 'Solution feature icons for BE.AI capabilities',
    placement: 'section',
    width: 384,
    height: 256
  },
  'results-icons': {
    src: '/src/assets/brand/results-icons.svg',
    alt: 'KPI and results measurement icons',
    placement: 'badge',
    width: 512,
    height: 256
  },
  'faq-hero': {
    src: '/src/assets/brand/faq-hero.svg',
    alt: 'Friendly illustration representing questions and answers',
    placement: 'header',
    width: 320,
    height: 256
  },
  'legal-icons': {
    src: '/src/assets/brand/legal-icons.svg',
    alt: 'Legal and compliance icons for privacy, terms, and cookies',
    placement: 'header',
    width: 384,
    height: 256
  }
};

// Individual icon specifications for precise placement
export const uspIcons = [
  { name: 'human-like', alt: 'Human-like conversations icon' },
  { name: 'integrations', alt: 'Integrations icon' },
  { name: 'template-first', alt: 'Template-first approach icon' },
  { name: 'managed-optimization', alt: 'Managed optimization icon' },
  { name: 'security-gdpr', alt: 'Security and GDPR compliance icon' },
  { name: 'clear-kpis', alt: 'Clear KPIs and metrics icon' }
];

export const howItWorksIcons = [
  { name: 'kickoff', alt: 'Kickoff and setup icon' },
  { name: 'train', alt: 'Training and learning icon' },
  { name: 'go-live', alt: 'Go live and launch icon' },
  { name: 'tune', alt: 'Tuning and optimization icon' }
];

export const solutionIcons = [
  { name: 'enquiry-booking', alt: 'Enquiry to booking conversion icon' },
  { name: 'missed-call-text', alt: 'Missed call text messaging icon' },
  { name: 'reviews', alt: 'Reviews and feedback icon' },
  { name: 'no-show-recovery', alt: 'No-show recovery icon' },
  { name: 're-engage', alt: 'Re-engagement campaigns icon' },
  { name: 'quote-followup', alt: 'Quote follow-up icon' }
];

export const resultIcons = [
  { name: 'reply-time', alt: 'Reply time KPI icon' },
  { name: 'bookings', alt: 'Bookings KPI icon' },
  { name: 'handoffs', alt: 'Handoffs KPI icon' },
  { name: 'reviews-kpi', alt: 'Reviews KPI icon' }
];

export const legalIcons = [
  { name: 'privacy', alt: 'Privacy policy icon' },
  { name: 'terms', alt: 'Terms of service icon' },
  { name: 'cookies', alt: 'Cookies policy icon' }
];