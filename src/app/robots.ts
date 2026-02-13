import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/admin/'], // صفحات تمنع الفهرسة
    },
    sitemap: 'https://suq-platform.vercel.app/sitemap.xml', // ⚠️ غيّر الرابط
  }
}