import { MetadataRoute } from 'next';
import { RASIS } from '@/lib/tamil-data';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://tamilcalendar.vercel.app';
  
  const routes: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/`, lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
    { url: `${baseUrl}/pournami`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/amavasai`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/pradosham`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${baseUrl}/tools/numerology`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.6 },
    { url: `${baseUrl}/tools/porutham`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.6 },
  ];

  // Rasi Palan pages
  for (const rasi of RASIS) {
    routes.push({
      url: `${baseUrl}/rasi-palan/${rasi.name.toLowerCase()}`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.7,
    });
  }

  // Yearly & Monthly Pages for allowed indexing range (2024 to 2028)
  for (let year = 2024; year <= 2028; year++) {
    routes.push({ url: `${baseUrl}/festivals/${year}`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.8 });
    routes.push({ url: `${baseUrl}/holidays/${year}`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.8 });
    routes.push({ url: `${baseUrl}/muhurtham/${year}`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.8 });
    
    // Month pages
    for (let month = 1; month <= 12; month++) {
      routes.push({ url: `${baseUrl}/calendar/${year}/${month}`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 });
    }
  }

  return routes;
}
