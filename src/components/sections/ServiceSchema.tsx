import { Service } from '@/lib/types/service'

export default function ServiceSchema({ service }: { service: Service }) {
  // قيم افتراضية آمنة
  const pricePackages = service.price?.packages ?? []
  const mainImage = service.images?.main || ''
  const currency = service.price?.currency || 'USD'

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.fullDescription || service.shortDescription,
    provider: {
      '@type': 'Organization',
      name: 'سوق',
      url: process.env.NEXT_PUBLIC_BASE_URL || 'https://suq-platform.vercel.app',
    },
    offers: pricePackages.map(pkg => ({
      '@type': 'Offer',
      name: pkg.name,
      price: pkg.price,
      priceCurrency: currency,
      description: pkg.features.join('، '),
    })),
    image: mainImage,
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  )
}