'use client'

import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import Button from '@/components/ui/Button'
import dynamic from 'next/dynamic'

// تحميل الخلفية فقط عند الحاجة (Lazy Loading)
const ParticleBackground = dynamic(
  () => import('@/components/3d/ParticleBackground'),
  { ssr: false }
)

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary-950 via-primary-900 to-secondary-900">
      {/* خلفية نجمية */}
      <div className="absolute inset-0 opacity-30">
        <ParticleBackground />
      </div>
      
      {/* طبقة نويز لإحساس السينما */}
      <div className="absolute inset-0 bg-[url('/images/noise.png')] opacity-20 mix-blend-overlay" />
      
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        >
          <h1 className="text-7xl md:text-9xl font-bold mb-6">
            <span className="bg-gradient-to-r from-primary-200 via-white to-secondary-200 bg-clip-text text-transparent">
              سوق
            </span>
          </h1>
        </motion.div>
        
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-2xl md:text-4xl font-light mb-12 h-24 text-white/90"
        >
          <TypeAnimation
            sequence={[
              'هوية بصرية تروي قصتك',
              2000,
              'محتوى يخطف الأنفاس',
              2000,
              'حلول رقمية مبتكرة',
              2000,
              'تصاميم تطبع في الذاكرة',
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
            cursor={true}
          />
        </motion.div>
        
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Button href="/services" size="lg" variant="primary">
            استكشف الخدمات
          </Button>
          <Button href="/portfolio" size="lg" variant="secondary">
            شاهد أعمالنا
          </Button>
        </motion.div>

        {/* مؤشر التمرير – تفاعلي */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60"
        >
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-white rounded-full mt-2" />
          </div>
        </motion.div>
      </div>
    </section>
  )
}