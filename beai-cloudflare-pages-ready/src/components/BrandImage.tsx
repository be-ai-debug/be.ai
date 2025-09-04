import React from 'react';
import { cn } from '@/lib/utils';

// Import all brand images as ES6 modules
import heroSpotImage from '@/assets/brand/hero-spot.svg';
import faqHeroImage from '@/assets/brand/faq-hero.svg';

// Import individual icon sets
import humanLikeIcon from '@/assets/brand/icons/human-like.svg';
import integrationsIcon from '@/assets/brand/icons/integrations.svg';
import templateFirstIcon from '@/assets/brand/icons/template-first.svg';
import managedOptimizationIcon from '@/assets/brand/icons/managed-optimization.svg';
import securityGdprIcon from '@/assets/brand/icons/security-gdpr.svg';
import clearKpisIcon from '@/assets/brand/icons/clear-kpis.svg';

import kickoffIcon from '@/assets/brand/icons/kickoff.svg';
import trainIcon from '@/assets/brand/icons/train.svg';
import goLiveIcon from '@/assets/brand/icons/go-live.svg';
import tuneIcon from '@/assets/brand/icons/tune.svg';

import enquiryBookingIcon from '@/assets/brand/icons/enquiry-booking.svg';
import missedCallTextIcon from '@/assets/brand/icons/missed-call-text.svg';
import reviewsIcon from '@/assets/brand/icons/reviews.svg';
import noShowRecoveryIcon from '@/assets/brand/icons/no-show-recovery.svg';
import reEngageIcon from '@/assets/brand/icons/re-engage.svg';
import quoteFollowupIcon from '@/assets/brand/icons/quote-followup.svg';

import replyTimeIcon from '@/assets/brand/icons/reply-time.svg';
import bookingsIcon from '@/assets/brand/icons/bookings.svg';
import handoffsIcon from '@/assets/brand/icons/handoffs.svg';
import reviewsKpiIcon from '@/assets/brand/icons/reviews-kpi.svg';

import privacyIcon from '@/assets/brand/icons/privacy.svg';
import termsIcon from '@/assets/brand/icons/terms.svg';
import cookiesIcon from '@/assets/brand/icons/cookies.svg';

export interface BrandImageProps {
  name: string;
  className?: string;
  alt?: string;
  decorative?: boolean;
  width?: number;
  height?: number;
  loading?: 'lazy' | 'eager';
}

const imageMap: Record<string, string> = {
  'hero-spot': heroSpotImage,
  'faq-hero': faqHeroImage,
  // USP icons
  'human-like': humanLikeIcon,
  'integrations': integrationsIcon,
  'template-first': templateFirstIcon,
  'managed-optimization': managedOptimizationIcon,
  'security-gdpr': securityGdprIcon,
  'clear-kpis': clearKpisIcon,
  // How it works icons
  'kickoff': kickoffIcon,
  'train': trainIcon,
  'go-live': goLiveIcon,
  'tune': tuneIcon,
  // Solutions icons
  'enquiry-booking': enquiryBookingIcon,
  'missed-call-text': missedCallTextIcon,
  'reviews': reviewsIcon,
  'no-show-recovery': noShowRecoveryIcon,
  're-engage': reEngageIcon,
  'quote-followup': quoteFollowupIcon,
  // Results icons
  'reply-time': replyTimeIcon,
  'bookings': bookingsIcon,
  'handoffs': handoffsIcon,
  'reviews-kpi': reviewsKpiIcon,
  // Legal icons
  'privacy': privacyIcon,
  'terms': termsIcon,
  'cookies': cookiesIcon,
};

export function BrandImage({
  name,
  className,
  alt,
  decorative = false,
  width,
  height,
  loading = 'lazy'
}: BrandImageProps) {
  const src = imageMap[name];
  
  if (!src) {
    console.warn(`BrandImage: No image found for name "${name}"`);
    return null;
  }

  const imgProps = {
    src,
    className: cn('object-contain', className),
    loading,
    ...(width && { width }),
    ...(height && { height }),
    ...(decorative 
      ? { 
          alt: '', 
          'aria-hidden': true as const,
          role: 'presentation' as const
        }
      : { 
          alt: alt || `${name} illustration`,
          role: 'img' as const
        }
    )
  };

  return <img {...imgProps} />;
}

// Individual icon components for better type safety and developer experience
export function HeroSpotImage(props: Omit<BrandImageProps, 'name'>) {
  return <BrandImage name="hero-spot" {...props} />;
}

export function FAQHeroImage(props: Omit<BrandImageProps, 'name'>) {
  return <BrandImage name="faq-hero" {...props} />;
}