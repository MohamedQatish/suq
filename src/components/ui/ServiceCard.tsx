'use client'

import { motion, useMotionValue, useTransform } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'
import { useRef } from 'react'
import { Service } from '@/lib/types/service'

export default function ServiceCard({ service }: { service: Service }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  
  const rotateX = useTransform(mouseY, [-0.5, 0.5], [8, -8])
  const rotateY = useTransform(mouseX, [-0.5, 0.5], [-8, 8])

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(x)
    mouseY.set(y)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  const price = service.price?.starting ?? 30
  const orderCount = service.orderCount ?? 0
  const packages = service.price?.packages ?? []
  const mainImage = service.images?.main || '/images/placeholder.jpg'

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 1200,
      }}
      whileHover={{ scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300 }}
      className="group relative bg-white rounded-2xl shadow-lg hover:shadow-2xl overflow-hidden"
    >
      <Link href={`/services/${service.slug}`} className="block">
        <div className="relative h-56 w-full overflow-hidden">
          <Image
            src={mainImage}
            alt={service.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileHover={{ opacity: 1, y: 0 }}
            className="absolute top-4 left-4 bg-white/20 backdrop-blur-md rounded-full px-3 py-1 text-white text-xs"
          >
            🏆 {orderCount}+ طلب
          </motion.div>
          
          <div className="absolute bottom-4 right-4 left-4">
            <h3 className="text-xl font-bold text-white mb-1">{service.title}</h3>
            <p className="text-sm text-white/80 line-clamp-2">
              {service.shortDescription}
            </p>
          </div>
        </div>
        
        <div className="p-5">
          <div className="flex justify-between items-center">
            <span className="text-2xl font-bold text-primary-600">
              ${price}+
            </span>
            <motion.div
              whileHover={{ rotate: 180 }}
              transition={{ duration: 0.4 }}
              className="w-8 h-8 bg-primary-100 rounded-full flex items-center justify-center"
            >
              <span className="text-primary-600">←</span>
            </motion.div>
          </div>
          
          <div className="mt-4 flex gap-2 flex-wrap">
            {packages.slice(0, 2).map((pkg, i) => (
              <span
                key={i}
                className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-xs"
              >
                {pkg.name}
              </span>
            ))}
            {packages.length > 2 && (
              <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
                +{packages.length - 2}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  )
}