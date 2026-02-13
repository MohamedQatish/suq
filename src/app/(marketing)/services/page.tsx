'use client'

import { useState, useEffect } from 'react'
import { getAllServices } from '@/lib/utils/services'
import ServiceCard from '@/components/ui/ServiceCard'
import CategoryFilter from '@/components/ui/CategoryFilter'

export default function ServicesPage() {
  const [services, setServices] = useState<any[]>([])
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getAllServices().then(data => {
      setServices(data)
      setLoading(false)
    })
  }, [])

  const categories = [
    { id: 'all', name: 'الكل' },
    { id: 'design', name: 'التصميم' },
    { id: 'video', name: 'الفيديو' },
    { id: 'development', name: 'البرمجة' },
    { id: 'writing', name: 'الكتابة' },
  ]

  const filteredServices = selectedCategory === 'all'
    ? services
    : services.filter(s => s.category === selectedCategory)

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-primary-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-20">
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">
        جميع الخدمات
      </h1>
      <p className="text-gray-600 text-center mb-8 max-w-3xl mx-auto">
        اختر من بين {services.length} خدمة احترافية، أو صفَّ حسب الفئة التي تهمك
      </p>
      
      <CategoryFilter
        categories={categories}
        selected={selectedCategory}
        onSelect={setSelectedCategory}
      />
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mt-12">
        {filteredServices.map(service => (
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