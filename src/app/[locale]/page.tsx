import React from 'react';
import type { Metadata } from 'next';
import { getCopy, isValidLocale, localeUrl, locales, type Locale } from '@/data/copy';
import { LANDING_IDS, findLandingId, getLandingSlug } from '@/data/landings';
import { LandingPageView, buildLandingMetadata } from '@/components/sections/LandingPage';
import { site } from '@/data/site';
import { Navbar } from '@/components/ui/Navbar';
import { ScrollProgressDots } from '@/components/ui/ScrollProgressDots';
import { Process } from '@/components/sections/Process';
import { Pizzetas } from '@/components/sections/Pizzetas';
import { ExplodedPizza } from '@/components/sections/ExplodedPizza';
import { WhyPiccerella } from '@/components/sections/WhyPiccerella';
import { MenuHighlights } from '@/components/sections/MenuHighlights';
import { Story } from '@/components/sections/Story';
import { Reviews } from '@/components/sections/Reviews';
import { Location } from '@/components/sections/Location';
import { Faq } from '@/components/sections/Faq';
import { Footer } from '@/components/sections/Footer';
import { BasketDrawer } from '@/components/basket/BasketDrawer';
import { FloatingWhatsApp } from '@/components/basket/FloatingWhatsApp';
import {
  buildFaqJsonLd,
  buildRestaurantJsonLd,
  buildVideoListJsonLd,
  JsonLd,
} from '@/components/seo/JsonLd';
import { AnalyticsAndConsent } from '@/components/seo/AnalyticsAndConsent';

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://lapiccerella.es').replace(
  /\/$/,
  ''
);

export function generateStaticParams() {
  return [
    ...locales.map((locale) => ({ locale })),
    ...LANDING_IDS.map((id) => ({ locale: getLandingSlug(id, 'es') })),
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  if (findLandingId('es', rawLocale)) {
    return buildLandingMetadata(Promise.resolve({ locale: 'es', landing: rawLocale }));
  }
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : 'es';
  const copy = getCopy(locale);

  return {
    title: copy.seo.homeTitle,
    description: copy.seo.homeDescription,
    alternates: {
      canonical: localeUrl(siteUrl, locale),
      languages: {
        'es-ES': localeUrl(siteUrl, 'es'),
        'ca-ES': localeUrl(siteUrl, 'ca'),
        'x-default': localeUrl(siteUrl, 'es'),
      },
    },
    openGraph: {
      title: copy.seo.homeTitle,
      description: copy.seo.homeDescription,
      url: localeUrl(siteUrl, locale),
      siteName: site.name,
      locale: locale === 'ca' ? 'ca_ES' : 'es_ES',
      type: 'website',
      images: [
        {
          url: `${siteUrl}/images/og-default.jpg`,
          width: 1200,
          height: 630,
          alt: `${site.name} — ${site.legalDescriptor} Badalona`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: copy.seo.homeTitle,
      description: copy.seo.homeDescription,
      images: [`${siteUrl}/images/og-default.jpg`],
    },
  };
}

export default async function LocaleHomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  if (findLandingId('es', rawLocale)) {
    return <LandingPageView params={Promise.resolve({ locale: 'es', landing: rawLocale })} />;
  }
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : 'es';

  const restaurantJsonLd = buildRestaurantJsonLd(locale);
  const faqJsonLd = buildFaqJsonLd(locale);

  return (
    <>
      <JsonLd id="jsonld-restaurant" data={restaurantJsonLd} />
      <JsonLd id="jsonld-faq" data={faqJsonLd} />
      <JsonLd id="jsonld-videos" data={buildVideoListJsonLd(locale)} />

      <Navbar locale={locale} currentPath="home" />
      <ScrollProgressDots />

      <main id="main-content" className="flex-1">
        <ExplodedPizza locale={locale} />
        <Pizzetas locale={locale} />
        <Process locale={locale} />
        <WhyPiccerella locale={locale} />
        <MenuHighlights locale={locale} />
        <Story locale={locale} />
        <Reviews locale={locale} />
        <Location locale={locale} />
        <Faq locale={locale} />
      </main>

      <Footer locale={locale} />
      <BasketDrawer locale={locale} />
      <FloatingWhatsApp locale={locale} />
      <AnalyticsAndConsent locale={locale} />
    </>
  );
}
