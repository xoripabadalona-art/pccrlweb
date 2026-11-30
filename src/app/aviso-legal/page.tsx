import React from 'react';
import type { Metadata } from 'next';
import {
  LegalPageView,
  buildLegalMetadata,
} from '@/components/legal/LegalPage';

export function generateMetadata(): Promise<Metadata> {
  return buildLegalMetadata('aviso-legal', Promise.resolve({ locale: 'es' }));
}

export default function RootAvisoLegalPage() {
  return <LegalPageView id="aviso-legal" params={Promise.resolve({ locale: 'es' })} />;
}
