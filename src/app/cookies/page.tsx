import React from 'react';
import type { Metadata } from 'next';
import {
  LegalPageView,
  buildLegalMetadata,
} from '@/components/legal/LegalPage';

export function generateMetadata(): Promise<Metadata> {
  return buildLegalMetadata('cookies', Promise.resolve({ locale: 'es' }));
}

export default function RootCookiesPage() {
  return <LegalPageView id="cookies" params={Promise.resolve({ locale: 'es' })} />;
}
