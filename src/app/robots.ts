import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/admin/',
          '/es/admin/',
          '/en/admin/',
        ],
      },
    ],
    sitemap: 'https://tailorservicios.cl/sitemap.xml',
  };
}
