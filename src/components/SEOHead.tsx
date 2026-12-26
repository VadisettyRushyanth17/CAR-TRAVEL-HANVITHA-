import { useEffect } from 'react';
import { siteConfig } from '../config/siteConfig';
import { buildAbsoluteUrl, getCanonicalOrigin } from '../utils/seoSchema';

interface SEOHeadProps {
  title: string;
  description: string;
  path?: string;
  ogImage?: string;
  ogImageAlt?: string;
  noIndex?: boolean;
  structuredData?: Record<string, unknown> | Record<string, unknown>[];
}

export function SEOHead({
  title,
  description,
  path = '/',
  ogImage = siteConfig.ogImagePath,
  ogImageAlt = siteConfig.ogImageAlt,
  noIndex = false,
  structuredData,
}: SEOHeadProps) {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector: string, attrs: Record<string, string>) => {
      let el = document.head.querySelector(selector);
      if (!el) {
        el = document.createElement('meta');
        document.head.appendChild(el);
      }
      Object.entries(attrs).forEach(([k, v]) => el!.setAttribute(k, v));
    };

    const origin = getCanonicalOrigin();
    const canonicalUrl = buildAbsoluteUrl(path, origin);
    const absoluteImageUrl = ogImage.startsWith('http')
      ? ogImage
      : buildAbsoluteUrl(ogImage, origin);

    setMeta('meta[name="description"]', { name: 'description', content: description });
    setMeta('meta[name="robots"]', {
      name: 'robots',
      content: noIndex
        ? 'noindex, follow'
        : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
    });

    // Open Graph tags
    setMeta('meta[property="og:type"]', { property: 'og:type', content: 'website' });
    setMeta('meta[property="og:site_name"]', {
      property: 'og:site_name',
      content: siteConfig.brandName,
    });
    setMeta('meta[property="og:locale"]', { property: 'og:locale', content: 'en_IN' });
    setMeta('meta[property="og:title"]', { property: 'og:title', content: title });
    setMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: description,
    });
    setMeta('meta[property="og:url"]', { property: 'og:url', content: canonicalUrl });
    setMeta('meta[property="og:image"]', { property: 'og:image', content: absoluteImageUrl });
    setMeta('meta[property="og:image:width"]', { property: 'og:image:width', content: '1200' });
    setMeta('meta[property="og:image:height"]', { property: 'og:image:height', content: '630' });
    setMeta('meta[property="og:image:alt"]', { property: 'og:image:alt', content: ogImageAlt });

    // Twitter / X Card tags
    setMeta('meta[name="twitter:card"]', {
      name: 'twitter:card',
      content: 'summary_large_image',
    });
    setMeta('meta[name="twitter:title"]', { name: 'twitter:title', content: title });
    setMeta('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: description,
    });
    setMeta('meta[name="twitter:image"]', { name: 'twitter:image', content: absoluteImageUrl });
    setMeta('meta[name="twitter:image:alt"]', { name: 'twitter:image:alt', content: ogImageAlt });

    // Canonical link
    let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement('link');
      link.rel = 'canonical';
      document.head.appendChild(link);
    }
    link.href = canonicalUrl;

    // Structured Data (JSON-LD)
    const scriptId = 'hanvitha-json-ld';
    const existingScript = document.getElementById(scriptId);
    if (existingScript) existingScript.remove();

    if (structuredData) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      script.text = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }

    return () => {
      const s = document.getElementById(scriptId);
      if (s) s.remove();
    };
  }, [title, description, path, ogImage, ogImageAlt, noIndex, structuredData]);

  return null;
}
