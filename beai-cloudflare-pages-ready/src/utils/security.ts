/**
 * Security utilities for safe HTML rendering and external link handling
 */

/**
 * Safely opens external links with security protections
 */
export function safeOpenExternal(url: string, target: string = '_blank'): void {
  const newWindow = window.open(url, target, 'noopener,noreferrer');
  if (newWindow) {
    newWindow.opener = null;
  }
}

/**
 * Basic HTML sanitization - removes script tags and dangerous attributes
 */
export function sanitizeHtml(html: string): string {
  // Create a temporary div to parse HTML
  const temp = document.createElement('div');
  temp.innerHTML = html;
  
  // Remove all script tags
  const scripts = temp.querySelectorAll('script');
  scripts.forEach(script => script.remove());
  
  // Remove dangerous attributes
  const dangerousAttrs = ['onclick', 'onload', 'onerror', 'onmouseover', 'onfocus', 'onblur'];
  const allElements = temp.querySelectorAll('*');
  allElements.forEach(element => {
    dangerousAttrs.forEach(attr => {
      if (element.hasAttribute(attr)) {
        element.removeAttribute(attr);
      }
    });
    
    // Remove javascript: URLs
    const href = element.getAttribute('href');
    if (href && href.toLowerCase().startsWith('javascript:')) {
      element.removeAttribute('href');
    }
    
    const src = element.getAttribute('src');
    if (src && src.toLowerCase().startsWith('javascript:')) {
      element.removeAttribute('src');
    }
  });
  
  return temp.innerHTML;
}

/**
 * Safe component for rendering potentially unsafe HTML content
 */
import React from 'react';

interface SafeHtmlProps {
  content: string;
  className?: string;
  tag?: keyof JSX.IntrinsicElements;
}

export function SafeHtml({ content, className, tag: Tag = 'div' }: SafeHtmlProps) {
  const sanitizedContent = sanitizeHtml(content);
  
  return React.createElement(Tag, {
    className,
    dangerouslySetInnerHTML: { __html: sanitizedContent }
  });
}