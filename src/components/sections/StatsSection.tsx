'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

const stats = [
  { value: 45, label: 'خدمة احترافية', suffix: '+' },
  { value: 200, label: 'مشروع منجز', suffix: '+' },
  { value: 100, label: 'عملاء سعداء', suffix: '%' },
  { value: 24, label: 'دعم فوري', suffix: '/7' },
]

export default function StatsSection() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 })
  const [counts, setCounts] = useState(stats.map(() => 0))

  useEffect(() => {
    if (!inView) return
    
    stats.forEach((stat, index) => {
      let start = 0
      const end = stat.value
      const duration = 2000
      const stepTime = 20
      const steps = duration / stepTime
      const increment = end / steps
      
      const timer = setInterval(() => {
        start += increment
        if (start >= end) {
          setCounts(prev => {
            const newCounts = [...prev]
            newCounts[index] = end
            return newCounts
          })
          clearInterval(timer)
        } else {
          setCounts(prev => {
            const newCounts = [...prev]
            newCounts[index] = Math.floor(start)
            return newCounts
          })
        }
      }, stepTime)
      
      return () => clearInterval(timer)
    })
  }, [inView])

  return (
    <section ref={ref} className="py-20 bg-gradient-to-b from-white to-primary-50">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                {counts[index]}{stat.suffix}
              </div>
              <div className="text-gray-600 mt-2 text-lg">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}