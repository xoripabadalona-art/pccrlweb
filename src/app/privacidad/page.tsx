import React from 'react';
import type { Metadata } from 'next';
import {
  LegalPageView,
  buildLegalMetadata,
} from '@/components/legal/LegalPage';

export function generateMetadata(): Promise<Metadata> {
  return buildLegalMetadata('privacidad', Promise.resolve({ locale: 'es' }));
}

export default function RootPrivacidadPage() {
  return <LegalPageView id="privacidad" params={Promise.resolve({ locale: 'es' })} />;
}
