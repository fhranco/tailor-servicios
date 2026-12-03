import React from 'react';

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const isEn = locale === 'en';
  return {
    title: isEn
      ? 'HR Services, Recruitment & Headhunting in Chile'
      : 'Servicios de RRHH, Selección y Headhunting en Magallanes y Chile',
    description: isEn
      ? 'Comprehensive HR solutions in Punta Arenas & Santiago: Talent Acquisition, Payroll & Personnel Management, Executive Search, and Organizational Development.'
      : 'Soluciones de Recursos Humanos en Punta Arenas y Santiago: Reclutamiento y Selección, Gestión de Dotaciones, Búsqueda Ejecutiva y Desarrollo Organizacional con +20 años de respaldo.',
    alternates: {
      canonical: isEn ? 'https://tailorservicios.cl/en/servicios' : 'https://tailorservicios.cl/servicios',
      languages: {
        'es': 'https://tailorservicios.cl/servicios',
        'en': 'https://tailorservicios.cl/en/servicios',
        'x-default': 'https://tailorservicios.cl/servicios',
      },
    },
  };
}

export default function ServiciosLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
