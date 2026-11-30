import React from 'react';
import { notFound } from 'next/navigation';
import { isValidLocale, locales, type Locale } from '@/data/copy';
import { LANDING_IDS, findLandingId, getLandingSlug } from '@/data/landings';
import { SmoothScrollProvider } from '@/components/ui/SmoothScrollProvider';

export function generateStaticParams() {
  return [
    ...locales.map((locale) => ({ locale })),
    ...LANDING_IDS.map((id) => ({ locale: getLandingSlug(id, 'es') })),
  ];
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isSpanishLanding = Boolean(findLandingId('es', locale));

  if (!isValidLocale(locale) && !isSpanishLanding) {
    notFound();
  }

  const validLocale: Locale = isValidLocale(locale) ? locale : 'es';

  return (
    <SmoothScrollProvider>
      <script
        dangerouslySetInnerHTML={{
          __html: `document.documentElement.lang=${JSON.stringify(validLocale)};`,
        }}
      />
      <div lang={validLocale} className="flex min-h-screen flex-col">
        {children}
      </div>
    </SmoothScrollProvider>
  );
}
