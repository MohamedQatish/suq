'use client'

import { motion } from 'framer-motion'
import Button from '@/components/ui/Button'

export default function CTA() {
  return (
    <section className="py-24 bg-gradient-to-br from-primary-900 to-secondary-900 text-white">
      <div className="container mx-auto px-4 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold mb-6"
        >
          جاهز تبدأ مشروعك؟
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-xl text-white/80 mb-8 max-w-2xl mx-auto"
        >
          اختر الخدمة المناسبة، أو تواصل معنا مباشرة عبر واتساب. فريق سوق ينتظر فكرتك.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Button href="/contact" size="lg" variant="secondary">
            تواصل معنا الآن
          </Button>
        </motion.div>
      </div>
    </section>
  )
}