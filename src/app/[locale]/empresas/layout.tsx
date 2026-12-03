import React from 'react';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const isEn = locale === 'en';
  return {
    title: isEn
      ? 'Corporate HR Solutions & Executive Headhunting'
      : 'Soluciones RRHH para Empresas en Punta Arenas y Santiago',
    description: isEn
      ? 'Reduce hiring risks with strategic HR consulting, workforce planning, and executive headhunting tailored for companies in Magallanes, Santiago, and across Chile.'
      : 'Impulsa tu equipo con atracción de talento estratégico, consultoría de dotaciones y selección ejecutiva a medida para empresas en Magallanes, Santiago y todo Chile.',
    alternates: {
      canonical: isEn ? 'https://tailorservicios.cl/en/empresas' : 'https://tailorservicios.cl/empresas',
      languages: {
        'es': 'https://tailorservicios.cl/empresas',
        'en': 'https://tailorservicios.cl/en/empresas',
        'x-default': 'https://tailorservicios.cl/empresas',
      },
    },
  };
}

export default function EmpresasLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
