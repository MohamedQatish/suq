import { MetadataRoute } from 'next'
import { getAllServices } from '@/lib/utils/services'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://suq-platform.vercel.app' // ⚠️ غيّره لرابطك الحقيقي بعد النشر
  
  // الصفحات الثابتة
  const staticPages = [
    '',
    '/services',
    '/portfolio',
    '/about',
    '/contact',
  ].map(route => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }))

  // صفحات الخدمات الديناميكية
  const services = await getAllServices()
  const servicePages = services.map(service => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }))

  return [...staticPages, ...servicePages]
}