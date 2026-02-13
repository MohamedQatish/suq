import { Metadata } from 'next'
import Image from 'next/image'
import { notFound } from 'next/navigation'
import { getServiceBySlug, getAllServices } from '@/lib/utils/services'
import ServiceRequestForm from '@/components/sections/ServiceRequestForm'
import ServiceSchema from '@/components/sections/ServiceSchema'

interface Props {
  params: { slug: string }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = await getServiceBySlug(params.slug)
  
  if (!service) {
    return {
      title: 'الخدمة غير موجودة',
      description: 'الصفحة التي تبحث عنها غير متوفرة',
    }
  }

  return {
    title: `${service.title} | سوق`,
    description: service.shortDescription,
    openGraph: {
      title: service.title,
      description: service.shortDescription,
      images: service.images?.main ? [service.images.main] : [],
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: service.title,
      description: service.shortDescription,
      images: service.images?.main ? [service.images.main] : [],
    },
  }
}

export async function generateStaticParams() {
  const services = await getAllServices()
  return services.map(service => ({ slug: service.slug }))
}

export default async function ServiceDetailPage({ params }: Props) {
  const service = await getServiceBySlug(params.slug)
  
  if (!service) notFound()

  // قيم افتراضية آمنة
  const mainImage = service.images?.main || 'https://placehold.co/1200x600/0ea5e9/white?text=سوق'
  const galleryImages = service.images?.gallery?.length ? service.images.gallery : []
  const price = service.price?.starting ?? 0
  const packages = service.price?.packages ?? []
  const currency = service.price?.currency || 'USD'

  return (
    <>
      <ServiceSchema service={service} />
      
      {/* غلاف الخدمة */}
      <section className="relative h-[60vh] min-h-[500px]">
        <Image
          src={mainImage}
          alt={service.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 text-white p-8 md:p-16">
          <div className="container mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">{service.title}</h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-3xl">
              {service.shortDescription}
            </p>
            <div className="mt-6 flex items-center gap-4">
              <span className="text-3xl font-bold text-white">
                {price}+ {currency}
              </span>
              <span className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full">
                {service.orderCount ?? 0} طلب مكتمل
              </span>
            </div>
          </div>
        </div>
      </section>
      
      {/* محتوى الخدمة */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* العمود الرئيسي: الوصف، الباقات، المعرض */}
          <div className="lg:col-span-2">
            <div className="prose prose-lg max-w-none">
              <h2>وصف الخدمة</h2>
              <p>{service.fullDescription || service.shortDescription}</p>
            </div>
            
            {/* باقات الأسعار */}
            {packages.length > 0 && (
              <div className="mt-12">
                <h2 className="text-2xl font-bold mb-6">اختر باقتك</h2>
                <div className="grid md:grid-cols-3 gap-6">
                  {packages.map((pkg, index) => (
                    <div key={index} className="border rounded-2xl p-6 hover:shadow-xl transition">
                      <h3 className="text-xl font-bold mb-2">{pkg.name}</h3>
                      <p className="text-3xl font-bold text-primary-600 mb-4">
                        {pkg.price} {currency}
                      </p>
                      <ul className="space-y-2">
                        {pkg.features.map((feature, i) => (
                          <li key={i} className="flex items-start">
                            <span className="text-green-500 ml-2">✓</span>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            {/* معرض الصور */}
            {galleryImages.length > 0 && (
              <div className="mt-12">
                <h2 className="text-2xl font-bold mb-6">أعمال سابقة</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {galleryImages.map((img, i) => (
                    <div key={i} className="relative h-40 rounded-lg overflow-hidden">
                      <Image 
                        src={img} 
                        alt={`مثال ${i+1}`} 
                        fill 
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
          
          {/* العمود الجانبي: نموذج الطلب */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-gray-50 rounded-2xl p-6 shadow-lg">
              <h3 className="text-xl font-bold mb-4">اطلب الخدمة الآن</h3>
              <ServiceRequestForm service={service} />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}