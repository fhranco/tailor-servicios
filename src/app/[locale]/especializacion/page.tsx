import HeroSpecialization from "@/components/HeroSpecialization";
import Specialization from "@/components/Specialization";
import MethodologyBlock from "@/components/MethodologyBlock";
import ContactSection from "@/components/ContactSection";

export async function generateMetadata({ params: { locale } }: { params: { locale: string } }) {
  const isEn = locale === 'en';
  return {
    title: isEn
      ? 'Industry Specialization: Energy, Aquaculture & Tourism'
      : 'Especialización en Energía, Acuicultura, Logística y Turismo',
    description: isEn 
      ? 'Specialized talent recruitment and HR consulting for Aquaculture, Energy, Maritime Logistics, Aviation, and Tourism in southern Chile and Magallanes.'
      : 'Reclutamiento especializado y gestión de personas para industrias estratégicas en Magallanes y el sur de Chile: Energía, Acuicultura, Logística y Turismo.',
    alternates: {
      canonical: isEn ? 'https://tailorservicios.cl/en/especializacion' : 'https://tailorservicios.cl/especializacion',
      languages: {
        'es': 'https://tailorservicios.cl/especializacion',
        'en': 'https://tailorservicios.cl/en/especializacion',
        'x-default': 'https://tailorservicios.cl/especializacion',
      },
    },
  };
}

export default function EspecializacionPage() {
  return (
    <main style={{ backgroundColor: 'var(--color-gray-light)', minHeight: '100vh', overflowX: 'hidden' }}>
      
      <HeroSpecialization />
      
      <Specialization />

      <MethodologyBlock />

      <ContactSection />
    </main>
  );
}
