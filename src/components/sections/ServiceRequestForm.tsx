'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Service } from '@/lib/types/service'
import Button from '@/components/ui/Button'

const formSchema = z.object({
  name: z.string().min(2, 'الاسم يجب أن يكون حرفين على الأقل'),
  phone: z.string().min(9, 'رقم الهاتف غير صحيح'),
  details: z.string().min(10, 'يرجى كتابة تفاصيل أكثر عن طلبك'),
  package: z.string().optional(),
})

type FormData = z.infer<typeof formSchema>

export default function ServiceRequestForm({ service }: { service: Service }) {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(formSchema)
  })
  
  // ✅ قيم افتراضية آمنة
  const packages = service.price?.packages ?? []
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+963999999999'
  
  const onSubmit = (data: FormData) => {
    // إنشاء نص الرسالة
    let message = `خدمة: ${service.title}\n`
    message += `الاسم: ${data.name}\n`
    message += `الهاتف: ${data.phone}\n`
    if (data.package) message += `الباقة: ${data.package}\n`
    message += `التفاصيل: ${data.details}\n`
    message += `رابط الخدمة: ${window.location.href}`
    
    const url = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`
    window.open(url, '_blank')
  }
  
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="block text-sm font-medium mb-1">الاسم</label>
        <input
          {...register('name')}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
          placeholder="مثال: أحمد محمود"
        />
        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
      </div>
      
      <div>
        <label className="block text-sm font-medium mb-1">رقم الهاتف</label>
        <input
          {...register('phone')}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
          placeholder="مثال: 0933123456"
        />
        {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
      </div>
      
      {/* ✅ التحقق من وجود packages قبل العرض */}
      {packages.length > 0 && (
        <div>
          <label className="block text-sm font-medium mb-1">اختر الباقة</label>
          <select {...register('package')} className="w-full px-4 py-2 border rounded-lg">
            <option value="">اختر باقة (اختياري)</option>
            {packages.map((pkg, index) => (
              <option key={index} value={pkg.name}>
                {pkg.name} - ${pkg.price}
              </option>
            ))}
          </select>
        </div>
      )}
      
      <div>
        <label className="block text-sm font-medium mb-1">تفاصيل الطلب</label>
        <textarea
          {...register('details')}
          rows={4}
          className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500"
          placeholder="اكتب متطلباتك، أفكارك، أي مراجع تريد مشاركتها..."
        />
        {errors.details && <p className="text-red-500 text-sm mt-1">{errors.details.message}</p>}
      </div>
      
      <Button type="submit" fullWidth>
        أرسل الطلب عبر واتساب
      </Button>
    </form>
  )
}