import { getAllServices } from '@/lib/data'
import ServiceCard from '@/components/ui/ServiceCard'
import CategoryFilter from '@/components/ui/CategoryFilter'
import { Service } from '@/lib/types/service'

export default async function ServicesPage({
  searchParams,
}: {
  searchParams?: { category?: string }
}) {
  const services = await getAllServices()
  const selectedCategory = searchParams?.category || 'all'

  const categories = [
    { id: 'all', name: 'الكل' },
    { id: 'design', name: 'التصميم' },
    { id: 'video', name: 'الفيديو' },
    { id: 'development', name: 'البرمجة' },
    { id: 'writing', name: 'الكتابة' },
  ]

  const filteredServices = selectedCategory === 'all'
    ? services
    : services.filter((s: Service) => s.category === selectedCategory)

  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
        جميع الخدمات
      </h1>
      <p className="text-gray-600 text-center mb-8 max-w-3xl mx-auto">
        اختر من بين {services.length} خدمة احترافية
      </p>
      
      <CategoryFilter
        categories={categories}
        selected={selectedCategory}
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-12">
        {filteredServices.map((service: Service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
      
      {filteredServices.length === 0 && (
        <p className="text-center text-gray-500 mt-12">
          لا توجد خدمات في هذه الفئة حالياً.
        </p>
      )}
    </div>
  )
}