'use client'

import { useState } from 'react'
import { HiOutlineChat } from 'react-icons/hi'
import Button from '@/components/ui/Button'

export default function ContactForm() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  
  const handleWhatsApp = (e: React.FormEvent) => {
    e.preventDefault()
    const text = `الاسم: ${formData.name}\nالبريد: ${formData.email}\nالرسالة: ${formData.message}`
    const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '963999999999'
    const url = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(text)}`
    window.open(url, '_blank')
  }
  
  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100">
      <div className="flex items-center gap-3 mb-6">
        <HiOutlineChat className="text-3xl text-primary-600" />
        <h2 className="text-2xl font-bold">أرسل لنا رسالة</h2>
      </div>
      <form onSubmit={handleWhatsApp} className="space-y-5">
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-700">الاسم</label>
          <input
            type="text"
            required
            value={formData.name}
            onChange={e => setFormData({...formData, name: e.target.value})}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="مثال: ليلى الخطيب"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-700">البريد الإلكتروني</label>
          <input
            type="email"
            required
            value={formData.email}
            onChange={e => setFormData({...formData, email: e.target.value})}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="example@domain.com"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2 text-gray-700">الرسالة</label>
          <textarea
            required
            rows={5}
            value={formData.message}
            onChange={e => setFormData({...formData, message: e.target.value})}
            className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="اكتب استفسارك أو تفاصيل مشروعك هنا..."
          />
        </div>
        <Button type="submit" variant="primary" fullWidth>
          إرسال عبر واتساب
        </Button>
        <p className="text-xs text-gray-500 text-center mt-4">
          بالضغط على إرسال، ستنتقل إلى محادثة واتساب مع فريق سوق مباشرة.
        </p>
      </form>
    </div>
  )
}