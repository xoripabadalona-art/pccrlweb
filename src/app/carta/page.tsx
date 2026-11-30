import React from 'react';
import type { Metadata } from 'next';
import CartaPage, { generateMetadata as generateLocaleCartaMetadata } from '../[locale]/carta/page';

export function generateMetadata(): Promise<Metadata> {
  return generateLocaleCartaMetadata({ params: Promise.resolve({ locale: 'es' }) });
}

export default function RootCartaPage() {
  return <CartaPage params={Promise.resolve({ locale: 'es' })} />;
}
