import ServiceCard from '@/components/ui/ServiceCard'
import { Service } from '@/lib/types/service'
import Reveal from '@/components/ui/Reveal'

export default function ServicesGrid({ services }: { services: Service[] }) {
  // نأخذ أول ٨ خدمات مميزة
  const featuredServices = services.filter(s => s.featured).slice(0, 8)
  
  return (
    <section className="py-20 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <Reveal>
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            الخدمات الأكثر طلباً
          </h2>
        </Reveal>
        
        <Reveal delay={0.2}>
          <p className="text-gray-600 text-center mb-12 max-w-2xl mx-auto">
            اختر من بين عشرات الخدمات الإبداعية التي صممناها لتلبية احتياجاتك
          </p>
        </Reveal>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredServices.map((service, index) => (
            <Reveal key={service.id} delay={0.1 * index} direction="up">
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}