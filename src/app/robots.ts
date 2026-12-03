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
          '/wp-admin/',
          '/wp-login.php',
          '/wp-content/',
        ],
      },
    ],
    sitemap: 'https://tailorservicios.cl/sitemap.xml',
  };
}
