'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { HiPencil, HiVideoCamera, HiCode, HiDocumentText } from 'react-icons/hi'

const categories = [
  {
    slug: 'design',
    title: 'التصميم والإبداع',
    icon: HiPencil,
    count: 18,
    color: 'from-blue-500 to-cyan-500',
    description: 'هوية، شعارات، بوسترات، سير ذاتية، دعوات',
  },
  {
    slug: 'video',
    title: 'فيديو وموشن',
    icon: HiVideoCamera,
    count: 12,
    color: 'from-purple-500 to-pink-500',
    description: 'مونتاج، موشن، أنيميشن، فيديوهات تسويقية',
  },
  {
    slug: 'development',
    title: 'تطوير وبرمجة',
    icon: HiCode,
    count: 10,
    color: 'from-green-500 to-emerald-500',
    description: 'مواقع، متاجر، لوحات تحكم، أتمتة',
  },
  {
    slug: 'writing',
    title: 'كتابة ومحتوى',
    icon: HiDocumentText,
    count: 5,
    color: 'from-yellow-500 to-orange-500',
    description: 'مقالات، سيناريوهات، ترجمة، محتوى تسويقي',
  },
]

export default function CategoryCards() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-4">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          اختر <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">عالمك</span> الإبداعي
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, index) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="group"
            >
              <Link href={`/services?category=${cat.slug}`}>
                <div className="relative h-80 rounded-3xl overflow-hidden shadow-xl">
                  {/* خلفية متدرجة متحركة */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-90 group-hover:opacity-100 transition-opacity duration-500`} />
                  
                  {/* نقش نويز (اختياري) */}
                  <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-20 mix-blend-overlay" />
                  
                  <div className="relative z-10 h-full flex flex-col items-center justify-center text-white p-6">
                    <div className="w-20 h-20 bg-white/20 backdrop-blur rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <cat.icon className="text-4xl" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{cat.title}</h3>
                    <p className="text-white/80 text-center mb-4">{cat.description}</p>
                    <span className="px-4 py-2 bg-white/30 backdrop-blur rounded-full text-sm">
                      {cat.count} خدمة
                    </span>
                    
                    {/* أيقونة السهم تظهر عند hover */}
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileHover={{ opacity: 1, y: 0 }}
                      className="absolute bottom-6 left-1/2 transform -translate-x-1/2"
                    >
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-gray-900 shadow-lg">
                        ←
                      </div>
                    </motion.div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}