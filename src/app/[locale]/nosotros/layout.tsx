import React from 'react';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const isEn = locale === 'en';
  return {
    title: isEn
      ? 'About Tailor Servicios | +20 Years in HR Consulting'
      : 'Nosotros | +20 Años en Consultoría RRHH en Magallanes y Santiago',
    description: isEn
      ? 'Meet Tailor Servicios: +20 years leading strategic HR consulting, executive headhunting, and people management in Punta Arenas and Santiago, Chile.'
      : 'Conoce a Tailor Servicios: más de 20 años liderando Consultoría en Recursos Humanos, Selección de Personal y Desarrollo Organizacional en Punta Arenas y Santiago.',
    alternates: {
      canonical: isEn ? 'https://tailorservicios.cl/en/nosotros' : 'https://tailorservicios.cl/nosotros',
      languages: {
        'es': 'https://tailorservicios.cl/nosotros',
        'en': 'https://tailorservicios.cl/en/nosotros',
        'x-default': 'https://tailorservicios.cl/nosotros',
      },
    },
  };
}

export default function NosotrosLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
