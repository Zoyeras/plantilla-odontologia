import { useEffect } from 'react';
import { clinicConfig } from '../config/clinicConfig';

function setMeta(
  attribute: 'name' | 'property',
  key: string,
  content: string,
): void {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );

  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute('content', content);
}

export function useSeo(): void {
  useEffect(() => {
    document.title = clinicConfig.seo.title;
    document.documentElement.lang = 'es';

    setMeta('name', 'description', clinicConfig.seo.description);
    setMeta('name', 'theme-color', clinicConfig.theme.primaryDark);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:locale', 'es_CO');
    setMeta('property', 'og:site_name', clinicConfig.clinicName);
    setMeta('property', 'og:title', clinicConfig.seo.title);
    setMeta('property', 'og:description', clinicConfig.seo.description);
    setMeta('name', 'twitter:card', 'summary');
    setMeta('name', 'twitter:title', clinicConfig.seo.title);
    setMeta('name', 'twitter:description', clinicConfig.seo.description);

    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'Dentist',
      name: clinicConfig.clinicName,
      description: clinicConfig.seo.description,
      telephone: clinicConfig.phoneDisplay,
      ...(clinicConfig.email ? { email: clinicConfig.email } : {}),
      address: {
        '@type': 'PostalAddress',
        streetAddress: clinicConfig.address,
        addressLocality: clinicConfig.city,
        addressRegion: clinicConfig.region,
        addressCountry: 'CO',
      },
      areaServed: clinicConfig.zone,
    };

    let script = document.getElementById(
      'clinic-structured-data',
    ) as HTMLScriptElement | null;

    if (!script) {
      script = document.createElement('script');
      script.id = 'clinic-structured-data';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    script.textContent = JSON.stringify(structuredData);
  }, []);
}
