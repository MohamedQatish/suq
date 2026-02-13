'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { useState } from 'react'
import { HiMenu, HiX } from 'react-icons/hi'
import Button from '@/components/ui/Button'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-md border-b border-white/20">
      <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold">
          <motion.span
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            // ✨ النبض البطيء – كل 3 ثوانٍ
            whileInView={{ 
              opacity: [1, 0.7, 1],
              transition: { 
                duration: 3, 
                repeat: Infinity, 
                ease: 'easeInOut',
                delay: 2 // يبدأ بعد ثانيتين من تحميل الصفحة
              }
            }}
            className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent"
          >
            سوق
          </motion.span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 space-x-reverse">
          <Link href="/services" className="hover:text-primary-600 transition">
            الخدمات
          </Link>
          <Link href="/portfolio" className="hover:text-primary-600 transition">
            أعمالنا
          </Link>
          <Link href="/about" className="hover:text-primary-600 transition">
            عن سوق
          </Link>
          <Link href="/contact" className="hover:text-primary-600 transition">
            اتصل بنا
          </Link>
        </div>

        <Button variant="primary" size="sm" href="/services">
          ابدأ الآن
        </Button>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <HiX /> : <HiMenu />}
        </button>
      </nav>

      {/* Mobile menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-white border-t"
        >
          <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
            <Link 
              href="/services" 
              className="text-gray-700 hover:text-primary-600 transition py-2"
              onClick={() => setIsOpen(false)}
            >
              الخدمات
            </Link>
            <Link 
              href="/portfolio" 
              className="text-gray-700 hover:text-primary-600 transition py-2"
              onClick={() => setIsOpen(false)}
            >
              أعمالنا
            </Link>
            <Link 
              href="/about" 
              className="text-gray-700 hover:text-primary-600 transition py-2"
              onClick={() => setIsOpen(false)}
            >
              عن سوق
            </Link>
            <Link 
              href="/contact" 
              className="text-gray-700 hover:text-primary-600 transition py-2"
              onClick={() => setIsOpen(false)}
            >
              اتصل بنا
            </Link>
          </div>
        </motion.div>
      )}
    </header>
  )
}