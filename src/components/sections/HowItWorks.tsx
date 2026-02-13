'use client'

import { motion } from 'framer-motion'
import { HiOutlineChatAlt, HiOutlinePencil, HiOutlineSparkles } from 'react-icons/hi'

const steps = [
  {
    icon: HiOutlineChatAlt,
    title: '1. اختر الخدمة',
    description: 'تصفح خدماتنا المتنوعة، أو دعنا نساعدك في اختيار الأنسب لمشروعك.',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: HiOutlinePencil,
    title: '2. اشرح فكرتك',
    description: 'عبئ النموذج السريع مع كل التفاصيل، وأرفق أي مراجع تريد.',
    color: 'from-purple-500 to-pink-500',
  },
  {
    icon: HiOutlineSparkles,
    title: '3. استلم عملك',
    description: 'نبدأ العمل فوراً، وتتواصل معك عبر واتساب حتى تسليم المشروع.',
    color: 'from-green-500 to-emerald-500',
  },
]

export default function HowItWorks() {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-4">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          كيف نعمل؟ <span className="text-primary-600">٣ خطوات</span> لفكرتك
        </motion.h2>
        
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative text-center group"
            >
              <div className={`w-24 h-24 mx-auto bg-gradient-to-br ${step.color} rounded-3xl flex items-center justify-center text-white text-4xl mb-6 group-hover:scale-110 transition-transform shadow-lg`}>
                <step.icon />
              </div>
              <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
              
              {/* خط ربط (يظهر على الشاشات الكبيرة) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 left-[60%] w-full h-0.5 bg-gradient-to-r from-gray-200 to-transparent" />
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}