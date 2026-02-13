'use client'

import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'
import Image from 'next/image'
import { HiStar } from 'react-icons/hi'

interface Testimonial {
  id: number
  name: string
  role: string
  content: string
  rating: number
  avatar: string
}

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([])
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    fetch('/data/testimonials.json')
      .then(res => res.json())
      .then(data => setTestimonials(data))
  }, [])

  if (testimonials.length === 0) return null

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          ماذا يقول <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">عملاؤنا</span>
        </motion.h2>

        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="relative w-16 h-16 rounded-full overflow-hidden bg-gray-200">
                  {testimonials[current].avatar && (
                    <Image
                      src={testimonials[current].avatar}
                      alt={testimonials[current].name}
                      fill
                      className="object-cover"
                    />
                  )}
                </div>
                <div>
                  <h4 className="text-xl font-bold">{testimonials[current].name}</h4>
                  <p className="text-gray-600">{testimonials[current].role}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <HiStar
                    key={i}
                    className={`text-xl ${
                      i < testimonials[current].rating
                        ? 'text-yellow-400'
                        : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>

              <p className="text-gray-700 text-lg leading-relaxed">
                {testimonials[current].content}
              </p>
            </motion.div>
          </div>

          {/* أزرار التنقل */}
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={() => setCurrent(prev => (prev === 0 ? testimonials.length - 1 : prev - 1))}
              className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-primary-100 transition"
            >
              ←
            </button>
            <button
              onClick={() => setCurrent(prev => (prev + 1) % testimonials.length)}
              className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center hover:bg-primary-100 transition"
            >
              →
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}