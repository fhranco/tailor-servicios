import { MetadataRoute } from 'next';
import { blogArticlesEs } from '@/data/blogPosts';

const BASE_URL = 'https://tailorservicios.cl';

// Rutas públicas indexables verificadas
const baseRoutes = [
  '',
  '/nosotros',
  '/servicios',
  '/especializacion',
  '/empresas',
  '/candidatos',
  '/postulantes',
  '/contacto',
  '/blog',
  '/privacidad',
  '/terminos',
  '/cookies',
];

export default function sitemap(): MetadataRoute.Sitemap {
  // Fecha real de la última actualización mayor verificada
  const LAST_MODIFIED_RELEASE = '2026-12-02';
  const blogLastModMap = new Map(
    blogArticlesEs.map((article) => [`/blog/${article.slug}`, article.isoDate || LAST_MODIFIED_RELEASE])
  );
  const routes = [...baseRoutes, ...blogArticlesEs.map((article) => `/blog/${article.slug}`)];
  const entries: MetadataRoute.Sitemap = [];

  routes.forEach((route) => {
    const lastMod = blogLastModMap.get(route) || LAST_MODIFIED_RELEASE;

    // Versión en Español (por defecto, as-needed)
    entries.push({
      url: `${BASE_URL}${route}`,
      lastModified: lastMod,
      changeFrequency: route === '' ? 'weekly' : 'monthly',
      priority: route === '' ? 1.0 : route === '/servicios' || route === '/candidatos' ? 0.9 : 0.7,
      alternates: {
        languages: {
          es: `${BASE_URL}${route}`,
          en: `${BASE_URL}/en${route}`,
        },
      },
    });

    // Versión en Inglés
    entries.push({
      url: `${BASE_URL}/en${route}`,
      lastModified: lastMod,
      changeFrequency: route === '' ? 'weekly' : 'monthly',
      priority: route === '' ? 0.9 : route === '/servicios' || route === '/candidatos' ? 0.8 : 0.6,
      alternates: {
        languages: {
          es: `${BASE_URL}${route}`,
          en: `${BASE_URL}/en${route}`,
        },
      },
    });
  });

  return entries;
}
